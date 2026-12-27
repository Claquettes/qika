// POST a text, get it read aloud as a WAV file. Only the API reaches this container.
import { createServer } from 'node:http'
import { pathToFileURL } from 'node:url'
import { createSpeaker } from './speaker.js'

const MAX_BYTES = 1024

export function createVoiceServer(speak) {
  return createServer((req, res) => {
    const answer = (status, body) => {
      if (status === 200 && body) res.setHeader('Content-Type', 'audio/wav')
      res.writeHead(status).end(body)
    }
    if (req.method === 'GET' && req.url === '/health') return answer(200)
    if (req.method !== 'POST' || req.url !== '/') return answer(404)

    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size <= MAX_BYTES) chunks.push(chunk)
    })
    req.on('end', async () => {
      const text = Buffer.concat(chunks).toString('utf8').trim()
      if (size > MAX_BYTES) return answer(413)
      if (!text) return answer(400)
      try {
        answer(200, await speak(text))
      } catch (error) {
        // The text belongs to the user: it stays out of the logs.
        console.error('speech failed:', error.message)
        answer(503)
      }
    })
  })
}

async function start() {
  const { default: sherpa } = await import('sherpa-onnx-node')
  const dir = process.env.MODEL_DIR ?? '/model'
  const tts = new sherpa.OfflineTts({
    model: {
      kokoro: {
        model: `${dir}/model.int8.onnx`,
        voices: `${dir}/voices.bin`,
        tokens: `${dir}/tokens.txt`,
        lexicon: `${dir}/lexicon-us-en.txt,${dir}/lexicon-zh.txt`,
      },
      numThreads: 2,
      provider: 'cpu',
    },
    maxNumSentences: 1,
  })
  const sid = Number(process.env.VOICE_ID ?? 57)
  const speak = createSpeaker((text) =>
    tts.generateAsync({
      // The final stop gives single words a natural ending.
      text: /[。？！]$/.test(text) ? text : `${text}。`,
      sid,
      speed: 0.85,
      enableExternalBuffer: false,
    }),
  )
  const server = createVoiceServer(speak).listen(8080, () => console.log('voice ready'))
  process.on('SIGTERM', () => server.close(() => process.exit(0)))
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await start()
