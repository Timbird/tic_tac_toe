import { Router, Request, Response } from 'express'
import { getDb } from '../db'

const router = Router()

router.get('/', async (_req: Request, res: Response) => {
  try {
    const db = await getDb()
    const result = db.exec(`
      SELECT
        board_size,
        SUM(CASE WHEN winner = 'X'    THEN 1 ELSE 0 END) AS x_wins,
        SUM(CASE WHEN winner = 'O'    THEN 1 ELSE 0 END) AS o_wins,
        SUM(CASE WHEN winner = 'Draw' THEN 1 ELSE 0 END) AS draws
      FROM games
      GROUP BY board_size
      ORDER BY board_size
    `)
    if (!result.length) return res.json([])
    const { columns, values } = result[0]
    res.json(values.map(row => Object.fromEntries(columns.map((col, i) => [col, row[i] ?? 0]))))
  } catch {
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
})

export default router
