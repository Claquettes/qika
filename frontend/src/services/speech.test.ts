import { speakChinese } from './speech'

const synth = {
  speaking: false,
  pending: false,
  speak: jest.fn(),
  cancel: jest.fn(),
  resume: jest.fn(),
  getVoices: jest.fn<{ lang: string }[], []>(),
}
const spoken = () => synth.speak.mock.lastCall![0] as SpeechSynthesisUtterance

describe('speakChinese', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    jest.resetAllMocks()
    Object.assign(synth, { speaking: false, pending: false })
    synth.getVoices.mockReturnValue([])
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: synth })
  })
  afterEach(() => {
    jest.useRealTimers()
    Reflect.deleteProperty(window, 'speechSynthesis')
  })

  it('@nr speaks inside the tap, without cancel(), when nothing is playing', () => {
    speakChinese('老师')
    expect(synth.cancel).not.toHaveBeenCalled()
    expect(spoken().text).toBe('老师')
    expect(spoken().lang).toBe('zh-CN')
  })

  it('@nr leaves phones the time to stop before speaking again, and keeps the last request', () => {
    synth.speaking = true
    speakChinese('老师')
    speakChinese('学生')
    expect(synth.speak).not.toHaveBeenCalled()
    jest.runAllTimers()
    expect(synth.speak).toHaveBeenCalledTimes(1)
    expect(spoken().text).toBe('学生')
  })

  it('@nr picks a Mandarin voice, whatever the phone calls it', () => {
    synth.getVoices.mockReturnValue([{ lang: 'fr_FR' }, { lang: 'zh_HK' }, { lang: 'zh_CN' }])
    speakChinese('老师')
    expect(spoken().voice).toEqual({ lang: 'zh_CN' })
  })

  it('@nr asks iPhones to ignore the silent mode', () => {
    const audioSession = { type: 'auto' }
    Object.defineProperty(navigator, 'audioSession', { configurable: true, value: audioSession })
    speakChinese('老师')
    expect(audioSession.type).toBe('playback')
    Reflect.deleteProperty(navigator, 'audioSession')
  })

  it('says why nothing is heard', () => {
    const onProblem = jest.fn()
    synth.getVoices.mockReturnValue([{ lang: 'fr-FR' }])
    speakChinese('老师', onProblem)
    expect(onProblem).toHaveBeenLastCalledWith('no-voice')
    expect(synth.speak).not.toHaveBeenCalled()

    synth.getVoices.mockReturnValue([])
    speakChinese('老师', onProblem)
    const fail = (error: string) =>
      spoken().onerror!({ error } as unknown as SpeechSynthesisErrorEvent)
    fail('interrupted')
    expect(onProblem).toHaveBeenCalledTimes(1)
    fail('synthesis-failed')
    expect(onProblem).toHaveBeenLastCalledWith('failed')
  })
})
