import { Router, Request, Response } from 'express'
import { getDb, persist } from '../db'

const router = Router()

interface Move {
  symbol: 'X' | 'O'
  row: number
  col: number
  moveNumber: number
}

interface SaveGameBody {
  boardSize: number
  winner: 'X' | 'O' | 'Draw'
  moves: Move[]
}

router.post('/', async (req: Request<{}, {}, SaveGameBody>, res: Response) => {
  try {
    const { boardSize, winner, moves } = req.body
    if (!['X', 'O', 'Draw'].includes(winner)) return res.status(400).json({ error: 'Invalid winner' })
    if (!Number.isInteger(boardSize) || boardSize < 3 || boardSize > 15) return res.status(400).json({ error: 'Invalid board size' })
    if (!Array.isArray(moves)) return res.status(400).json({ error: 'Invalid moves' })
    const db = await getDb()

    db.run('INSERT INTO games (board_size, winner) VALUES (?, ?)', [boardSize, winner])
    const gameId = db.exec('SELECT last_insert_rowid()')[0].values[0][0] as number

    for (const move of moves) {
      db.run(
        'INSERT INTO moves (game_id, symbol, row, col, move_number) VALUES (?, ?, ?, ?, ?)',
        [gameId, move.symbol, move.row, move.col, move.moveNumber]
      )
    }

    persist(db)
    res.status(201).json({ id: gameId })
  } catch {
    res.status(500).json({ error: 'Failed to save game' })
  }
})

export default router
