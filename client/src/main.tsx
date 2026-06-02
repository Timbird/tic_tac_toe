import React, { useEffect, useState } from 'react'
import { Winner, XorO, SizeStats } from './types'
import { checkWinner } from './gameLogic'
import { Board } from './Board'
import { StatsTable } from './StatsTable'

const API = 'http://localhost:3001/api' //  hardcoded for simplicity, ideally should be in env vars

interface Move { symbol: XorO; row: number; col: number; moveNumber: number }

const makeBoard = (size: number): (XorO | undefined)[][] =>
  Array.from({ length: size }, () => Array(size).fill(undefined))

const fetchStats = () => fetch(`${API}/stats`).then(r => r.json()) as Promise<SizeStats[]>

export const Main = () => {
  const [size, setSize] = useState(3)
  const [board, setBoard] = useState<(XorO | undefined)[][]>(makeBoard(size))
  const [player, setPlayer] = useState<XorO>('X')
  const [winner, setWinner] = useState<Winner>(undefined)
  const [moves, setMoves] = useState<Move[]>([])
  const [stats, setStats] = useState<SizeStats[]>([])

  useEffect(() => { fetchStats().then(setStats).catch(() => {}) }, [])

  const reset = (newSize = size) => {
    setBoard(makeBoard(newSize))
    setPlayer('X')
    setWinner(undefined)
    setMoves([])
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
    const newMoves = [...moves, { symbol: player, row, col, moveNumber: moves.length + 1 }]
    const result = checkWinner(newBoard)
    setBoard(newBoard)
    setMoves(newMoves)
    if (result) {
      setWinner(result)
      fetch(`${API}/games`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ boardSize: size, winner: result, moves: newMoves }),
      })
        .then(() => fetchStats().then(setStats))
        .catch(() => {})
    } else {
      setPlayer(player === 'X' ? 'O' : 'X')
    }
  }

  return <div className='flex flex-col mt-10 items-center gap-8'>
    <div className='font-bold text-2xl'>Tic Tac Toe</div>

    <div className='flex items-center gap-3'>
      <label className='font-semibold'>Board size: {size}×{size}</label>
      <input type='range' min={3} max={15} value={size} onChange={handleSizeChange} className='w-40' />
    </div>

    <div className='text-lg font-medium'>
      {winner ? (winner === 'Draw' ? "It's a draw!" : `Player ${winner} wins!`) : `Player ${player}'s turn`}
    </div>

    <Board board={board} size={size} gameOver={!!winner} onCellClick={handleClick} />

    <button onClick={() => reset()} className='px-4 py-2 bg-gray-900 text-white font-bold rounded'>Reset</button>

    <StatsTable stats={stats} />
  </div>
}
