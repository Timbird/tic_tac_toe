import React, { useState } from 'react'
import { Winner, XorO } from './types'

const makeBoard = (size: number): (XorO | undefined)[][] =>
  Array.from({ length: size }, () => Array(size).fill(undefined))

const checkWinner = (board: (XorO | undefined)[][], size: number): Winner => {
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

export const Main = () => {
  const [size, setSize] = useState(3)
  const [board, setBoard] = useState<(XorO | undefined)[][]>(makeBoard(3))
  const [player, setPlayer] = useState<XorO>('X')
  const [winner, setWinner] = useState<Winner>(undefined)

  const reset = (newSize = size) => {
    setBoard(makeBoard(newSize))
    setPlayer('X')
    setWinner(undefined)
  }

  const handleSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSize = Number(e.target.value)
    setSize(newSize)
    reset(newSize)
  }

  const handleClick = (row: number, col: number) => {
    if (winner || board[row][col]) return
    const newBoard = board.map(r => [...r])
    newBoard[row][col] = player
    const result = checkWinner(newBoard, size)
    setBoard(newBoard)
    setWinner(result)
    if (!result) setPlayer(player === 'X' ? 'O' : 'X')
  }

  const cellSize = Math.max(20, 44 - size * 2)

  return <div className='flex flex-col mt-10 items-center gap-10'>
    <div className='font-bold text-2xl'>Tic Tac Toe</div>
    <div className='flex items-center gap-3'>
      <label className='font-semibold'>Board size: {size}×{size}</label>
      <input
        type='range'
        min={3}
        max={15}
        value={size}
        onChange={handleSizeChange}
        className='w-40'
      />
    </div>
    <div className='text-lg'>
      {winner ? (winner === 'Draw' ? "It's a draw!" : `Player ${winner} wins!`) : `Player ${player}'s turn`}
    </div>
    <div className='flex flex-col gap-1'>
      {board.map((row, ri) => <div key={ri} className='flex gap-1'>
        {row.map((cell, ci) => <div
          key={ci}
          onClick={() => handleClick(ri, ci)}
          style={{ width: cellSize, height: cellSize, fontSize: Math.max(10, cellSize * 0.6) }}
          className='border-2 border-gray-900 cursor-pointer items-center justify-center font-bold flex'
        >
          {cell}
        </div>)}
      </div>)}
    </div>
    <button onClick={() => reset()} className='px-4 py-2 bg-gray-900 text-white font-bold rounded'>Reset</button>
  </div>
}
