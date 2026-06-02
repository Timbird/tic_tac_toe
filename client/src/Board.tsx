import React from 'react'
import { XorO } from './types'

interface Props {
  board: (XorO | undefined)[][]
  size: number
  gameOver: boolean
  onCellClick: (row: number, col: number) => void
}

export const Board = ({ board, size, gameOver, onCellClick }: Props) => {
  const cellSize = Math.max(20, 44 - size * 2)
  return (
    <div className='flex flex-col gap-1'>
      {board.map((row, ri) => (
        <div key={ri} className='flex gap-1'>
          {row.map((cell, ci) => (
            <div
              key={ci}
              onClick={() => onCellClick(ri, ci)}
              style={{ width: cellSize, height: cellSize, fontSize: Math.max(10, cellSize * 0.6) }}
              className={`border-2 border-gray-900 items-center justify-center font-bold flex ${cell || gameOver ? 'cursor-default' : 'cursor-pointer'}`}
            >
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
