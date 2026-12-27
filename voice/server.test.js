import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createVoiceServer } from './server.js'

const said = []
const server = createVoiceServer(async (text) => {
  if (text === '坏') throw new Error('engine')
  said.push(text)
  return Buffer.from('RIFF')
})
let url
before(async () => {
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
  url = `http://127.0.0.1:${server.address().port}`
})
after(() => server.close())
const post = (body, path = '/') => fetch(url + path, { method: 'POST', body })

test('reads a text', async () => {
  const res = await post('你好。')
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('content-type'), 'audio/wav')
  assert.equal(await res.text(), 'RIFF')
  assert.deepEqual(said, ['你好。'])
})

test('tells when it is ready', async () => {
  assert.equal((await fetch(`${url}/health`)).status, 200)
})

test('@nr refuses oversized, empty and misplaced requests without speaking', async () => {
  said.length = 0
  assert.equal((await post('茶'.repeat(400))).status, 413)
  assert.equal((await post(' ')).status, 400)
  assert.equal((await post('茶', '/model')).status, 404)
  assert.equal((await fetch(url)).status, 404)
  assert.deepEqual(said, [])
})

test('@nr survives a failure of the engine', async () => {
  const res = await post('坏')
  assert.equal(res.status, 503)
  assert.equal(await res.text(), '')
  assert.equal((await post('茶')).status, 200)
})
