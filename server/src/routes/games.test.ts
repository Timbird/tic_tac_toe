import request from 'supertest'
import express from 'express'
import gamesRouter from './games'

jest.mock('../db', () => ({
  getDb: jest.fn().mockResolvedValue({
    run: jest.fn(),
    exec: jest.fn().mockReturnValue([{ values: [[1]] }]),
  }),
  persist: jest.fn(),
}))

const app = express()
app.use(express.json())
app.use('/', gamesRouter)

const validBody = {
  boardSize: 3,
  winner: 'X',
  moves: [{ symbol: 'X', row: 0, col: 0, moveNumber: 1 }],
}

describe('POST /games', () => {
  it('saves a valid game and returns 201', async () => {
    const res = await request(app).post('/').send(validBody)
    expect(res.status).toBe(201)
    expect(res.body).toEqual({ id: 1 })
  })

  it('rejects an invalid winner', async () => {
    const res = await request(app).post('/').send({ ...validBody, winner: 'Z' })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Invalid winner')
  })

  it('rejects a board size below 3', async () => {
    const res = await request(app).post('/').send({ ...validBody, boardSize: 2 })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Invalid board size')
  })

  it('rejects a board size above 15', async () => {
    const res = await request(app).post('/').send({ ...validBody, boardSize: 16 })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Invalid board size')
  })

  it('rejects a non-integer board size', async () => {
    const res = await request(app).post('/').send({ ...validBody, boardSize: 3.5 })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Invalid board size')
  })

  it('rejects moves that are not an array', async () => {
    const res = await request(app).post('/').send({ ...validBody, moves: 'invalid' })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Invalid moves')
  })
})
