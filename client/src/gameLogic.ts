import { Winner, XorO } from './types'

export const checkWinner = (board: (XorO | undefined)[][]): Winner => {
  const size = board.length
  for (let r = 0; r < size; r++) {
    if (board[r][0] && board[r].every(cell => cell === board[r][0])) return board[r][0]
  }
  for (let c = 0; c < size; c++) {
    if (board[0][c] && board.every(row => row[c] === board[0][c])) return board[0][c]
  }
  if (board[0][0] && board.every((row, i) => row[i] === board[0][0])) return board[0][0]
  if (board[0][size - 1] && board.every((row, i) => row[size - 1 - i] === board[0][size - 1])) return board[0][size - 1]
  if (board.flat().every(cell => cell !== undefined)) return 'Draw'
  return undefined
}
