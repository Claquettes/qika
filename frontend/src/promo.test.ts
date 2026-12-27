/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fireEvent, screen } from '@testing-library/react'

const promo = (file: string) => readFileSync(join(process.cwd(), 'promo', file), 'utf8')

const pointer = (type: string, clientX: number) => {
  const event = new MouseEvent(type, { bubbles: true, clientX, button: 0 })
  Object.assign(event, { pointerId: 1, isPrimary: true })
  fireEvent(screen.getByRole('button'), event)
}

describe('promo deck', () => {
  beforeEach(() => {
    document.body.innerHTML = /<body>([\s\S]*)<\/body>/.exec(promo('index.html'))![1]
    screen.getByRole('button').setPointerCapture = () => {}
    new Function(promo('promo.js'))()
  })

  const top = () => screen.getByRole('button').getAttribute('aria-label')

  it('loops through seven cards on click', () => {
    expect(top()).toMatch(/^professeur, 老师/)
    fireEvent.click(screen.getByRole('button'))
    expect(top()).toMatch(/^ami, 朋友/)
    for (let i = 0; i < 6; i += 1) fireEvent.click(screen.getByRole('button'))
    expect(top()).toMatch(/^professeur/)
  })

  it('moves one card per swipe, and none when the gesture is cancelled', () => {
    pointer('pointerdown', 300)
    pointer('pointermove', 180)
    pointer('pointerup', 180)
    fireEvent.click(screen.getByRole('button'))
    expect(top()).toMatch(/^ami/)

    pointer('pointerdown', 300)
    pointer('pointermove', 180)
    pointer('pointercancel', 180)
    expect(top()).toMatch(/^ami/)
  })

  it('links to the source code', () => {
    for (const name of ['GitHub', 'open source']) {
      expect(screen.getByRole('link', { name })).toHaveAttribute(
        'href',
        'https://github.com/Claquettes/qika',
      )
    }
  })

  it('@nr has no inline script or style, which the CSP would block', () => {
    const html = promo('index.html')
    expect(html).not.toMatch(/<script(?![^>]*\ssrc=)|<style|\sstyle=|\son\w+=/)
  })
})
