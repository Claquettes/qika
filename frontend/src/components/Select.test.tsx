import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { Select } from './Select'

const options = [
  { value: '', label: 'Toutes' },
  { value: 'e', label: 'École' },
  { value: 'f', label: 'Famille' },
]
const onChange = jest.fn()

function Example() {
  const [value, setValue] = useState('')
  return (
    <Select
      label="Catégorie"
      value={value}
      options={options}
      onChange={(v) => {
        onChange(v)
        setValue(v)
      }}
    />
  )
}

describe('Select', () => {
  beforeEach(() => {
    onChange.mockReset()
    render(<Example />)
  })
  const button = () => screen.getByRole('combobox', { name: 'Catégorie' })
  const press = (key: string) => fireEvent.keyDown(button(), { key })

  it('chooses an option with the mouse', () => {
    fireEvent.click(button())
    expect(button()).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(screen.getByRole('option', { name: 'Famille' }))
    expect(onChange).toHaveBeenCalledWith('f')
    expect(button()).toHaveTextContent('Famille')
    expect(button()).toHaveAttribute('aria-expanded', 'false')
  })

  it('works with the keyboard, accents aside', () => {
    press('ArrowDown')
    press('ArrowDown')
    press('Enter')
    expect(onChange).toHaveBeenLastCalledWith('e')
    press('f')
    press('Enter')
    expect(onChange).toHaveBeenLastCalledWith('f')
  })

  it('closes without changing anything on Escape or a click outside', () => {
    press('Enter')
    press('End')
    press('Escape')
    expect(button()).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(button())
    fireEvent.click(document.querySelector('.select-layer')!)
    expect(button()).toHaveAttribute('aria-expanded', 'false')
    expect(onChange).not.toHaveBeenCalled()
  })
})
