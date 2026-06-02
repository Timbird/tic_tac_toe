import { checkWinner } from './gameLogic'
import { XorO } from './types'

const X: XorO = 'X'
const O: XorO = 'O'
const _ = undefined

describe('checkWinner', () => {
  it('detects a row win', () => {
    const board = [
      [X, X, X],
      [O, O, _],
      [_, _, _],
    ]
    expect(checkWinner(board)).toBe('X')
  })

  it('detects a column win', () => {
    const board = [
      [O, X, _],
      [O, X, _],
      [O, _, X],
    ]
    expect(checkWinner(board)).toBe('O')
  })

  it('detects a diagonal win (top-left to bottom-right)', () => {
    const board = [
      [X, O, O],
      [O, X, _],
      [_, _, X],
    ]
    expect(checkWinner(board)).toBe('X')
  })

  it('detects an anti-diagonal win (top-right to bottom-left)', () => {
    const board = [
      [X, X, O],
      [X, O, _],
      [O, _, _],
    ]
    expect(checkWinner(board)).toBe('O')
  })

  it('detects a draw', () => {
    const board = [
      [X, O, X],
      [X, X, O],
      [O, X, O],
    ]
    expect(checkWinner(board)).toBe('Draw')
  })

  it('returns undefined when the game is still in progress', () => {
    const board = [
      [X, O, _],
      [_, X, _],
      [_, _, _],
    ]
    expect(checkWinner(board)).toBeUndefined()
  })

  it('works on a larger board', () => {
    const row: (XorO | undefined)[] = [X, X, X, X, X]
    const board = [
      row,
      [O, O, O, O, _],
      [_, _, _, _, _],
      [_, _, _, _, _],
      [_, _, _, _, _],
    ]
    expect(checkWinner(board)).toBe('X')
  })
})
