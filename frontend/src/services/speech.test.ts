const getMock = jest.fn()
jest.mock('./api', () => ({ api: { get: (...args: unknown[]) => getMock(...args) } }))

import { renderHook, act } from '@testing-library/react'
import { cancelSpeech, prepareSpeech, speakChinese, useSpeechLoading } from './speech'

const settle = async () => {
  for (let i = 0; i < 10; i += 1) await Promise.resolve()
}

const synth = {
  speaking: false,
  pending: false,
  speak: jest.fn(),
  cancel: jest.fn(),
  resume: jest.fn(),
  getVoices: jest.fn<{ lang: string }[], []>(),
}
const spoken = () => synth.speak.mock.lastCall![0] as SpeechSynthesisUtterance

const played: string[] = []
beforeAll(() => {
  let made = 0
  URL.createObjectURL = () => `blob:${(made += 1)}`
  URL.revokeObjectURL = () => {}
  HTMLMediaElement.prototype.play = function (this: HTMLAudioElement) {
    played.push(this.src)
    return Promise.resolve()
  }
})

describe('sound of the server', () => {
  beforeEach(() => {
    played.length = 0
    getMock.mockReset().mockResolvedValue({ data: new Blob(['x']) })
  })

  it('@nr plays a prepared text inside the tap, without waiting', async () => {
    prepareSpeech('准备')
    await settle()
    speakChinese('准备')
    // Read right after the call, nothing awaited: this is what iPhones require.
    expect(played).toHaveLength(1)
    expect(getMock).toHaveBeenCalledTimes(1)
    expect(getMock).toHaveBeenCalledWith('/speech', { params: { text: '准备' }, responseType: 'blob' })
  })

  it('@nr starts the player inside the tap when the sound is still on its way', async () => {
    speakChinese('路上')
    expect(played).toHaveLength(1)
    await settle()
    expect(played).toHaveLength(2)
    expect(played[1]).not.toBe(played[0])
  })

  it('only plays the last text asked for', async () => {
    let answer: (value: unknown) => void = () => {}
    getMock.mockReturnValueOnce(new Promise((ok) => (answer = ok)))
    speakChinese('慢')
    speakChinese('快')
    await settle()
    const before = played.length
    answer({ data: new Blob(['x']) })
    await settle()
    expect(played).toHaveLength(before)
  })

  it('tells which text is still loading', async () => {
    const { result } = renderHook(() => useSpeechLoading('attente'))
    expect(result.current).toBe(false)
    act(() => speakChinese('attente'))
    expect(result.current).toBe(true)
    await act(settle)
    expect(result.current).toBe(false)
  })

  it('stays silent when the card has changed in the meantime', async () => {
    speakChinese('partie')
    cancelSpeech()
    await settle()
    expect(played).toHaveLength(1)
  })

  it('@nr plays with the next tap what the phone refused outside a tap', async () => {
    prepareSpeech('refus')
    await settle()
    const refusal = jest
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockRejectedValueOnce(new DOMException('', 'NotAllowedError'))
    const onProblem = jest.fn()
    speakChinese('refus', onProblem)
    await settle()
    expect(played).toHaveLength(0)
    document.body.click()
    expect(played).toHaveLength(1)
    document.body.click()
    expect(played).toHaveLength(1)
    expect(onProblem).not.toHaveBeenCalled()
    refusal.mockRestore()
  })

  it('forgets a refused sound when the card changes', async () => {
    prepareSpeech('passé')
    await settle()
    const refusal = jest
      .spyOn(HTMLMediaElement.prototype, 'play')
      .mockRejectedValueOnce(new DOMException('', 'NotAllowedError'))
    speakChinese('passé')
    await settle()
    cancelSpeech()
    document.body.click()
    expect(played).toHaveLength(0)
    refusal.mockRestore()
  })

  it('asks again after a failure', async () => {
    getMock.mockRejectedValueOnce(new Error('503'))
    prepareSpeech('再')
    await settle()
    prepareSpeech('再')
    expect(getMock).toHaveBeenCalledTimes(2)
  })
})

describe('voice of the device, when the server has none', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    jest.resetAllMocks()
    getMock.mockRejectedValue(new Error('503'))
    Object.assign(synth, { speaking: false, pending: false })
    synth.getVoices.mockReturnValue([])
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: synth })
  })
  afterEach(() => {
    jest.useRealTimers()
    Reflect.deleteProperty(window, 'speechSynthesis')
  })

  it('speaks without cancel() when nothing is playing', async () => {
    speakChinese('老师')
    await settle()
    expect(synth.cancel).not.toHaveBeenCalled()
    expect(spoken().text).toBe('老师')
    expect(spoken().lang).toBe('zh-CN')
  })

  it('@nr leaves phones the time to stop before speaking again, and keeps the last request', async () => {
    synth.speaking = true
    speakChinese('老师')
    speakChinese('学生')
    await settle()
    expect(synth.speak).not.toHaveBeenCalled()
    jest.runAllTimers()
    expect(synth.speak).toHaveBeenCalledTimes(1)
    expect(spoken().text).toBe('学生')
  })

  it('@nr picks a Mandarin voice, whatever the phone calls it', async () => {
    synth.getVoices.mockReturnValue([{ lang: 'fr_FR' }, { lang: 'zh_HK' }, { lang: 'zh_CN' }])
    speakChinese('老师')
    await settle()
    expect(spoken().voice).toEqual({ lang: 'zh_CN' })
  })

  it('@nr asks iPhones to ignore the silent mode', async () => {
    const audioSession = { type: 'auto' }
    Object.defineProperty(navigator, 'audioSession', { configurable: true, value: audioSession })
    speakChinese('老师')
    await settle()
    expect(audioSession.type).toBe('playback')
    Reflect.deleteProperty(navigator, 'audioSession')
  })

  it('says why nothing is heard', async () => {
    const onProblem = jest.fn()
    synth.getVoices.mockReturnValue([{ lang: 'fr-FR' }])
    speakChinese('老师', onProblem)
    await settle()
    expect(onProblem).toHaveBeenLastCalledWith('no-voice')
    expect(synth.speak).not.toHaveBeenCalled()

    synth.getVoices.mockReturnValue([])
    speakChinese('老师', onProblem)
    await settle()
    const fail = (error: string) =>
      spoken().onerror!({ error } as unknown as SpeechSynthesisErrorEvent)
    fail('interrupted')
    expect(onProblem).toHaveBeenCalledTimes(1)
    fail('synthesis-failed')
    expect(onProblem).toHaveBeenLastCalledWith('failed')
  })
})
