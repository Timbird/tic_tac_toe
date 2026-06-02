import express from 'express'
import cors from 'cors'
import gamesRouter from './routes/games'
import statsRouter from './routes/stats'

const app = express()
const PORT = 3001

app.use(cors()) // Allow CORS for all origins for demo
app.use(express.json())

app.use('/api/games', gamesRouter)
app.use('/api/stats', statsRouter)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
