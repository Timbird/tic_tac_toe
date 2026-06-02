
# Tic-Tac-Toe
The below problems are to allow us a glimpse into your problem solving ability, style and current skill set. Vibe coding is allowed but we are looking for good taste, brevity and clarity in your code. 

## Problems
### Problem 1
We have started a basic game of Tic-Tac-Toe as outlined [here](https://en.wikipedia.org/wiki/Tic-tac-toe) but we don't have anyone good enough to code to finish it! 
- Please implement a complete basic game of Tic-Tac-Toe
- Please use React and TypeScript throughout, if you know TailwindCSS please expand on what is already provided, otherwise it is fine to use raw styling 
- Both players will play out of the same application, it is sufficient to just switch the current player each time a move is played
- Once a game is completed, I should be able to start another game 

### Problem 2
We are bored with the basic game now, can you make it so the board can be scaled to any size? 
- Add some kind of input which allows me to change the board size
- The board size should be a number between 3 and 15 

### Problem 3
We want to store game results in a database.
- Create a simple backend server
- Use any SQL database to store the results, please structure it in a relational manner and in a way for it to be expanded for future use cases 
- Display simple stats back to the user including number of win and losses for each player

## Quickstart
Make sure you have **node** installed, then run the server and client in separate terminals.

**Server** (port 3001)
```bash
cd server
npm i
npm run dev
```

**Client** (port 8080)
```bash
cd client
npm i
npm start
```

---

## Solution

### Design

**Client** (`client/src/`)
- `main.tsx` — top-level component managing all game state and orchestrating the UI
- `Board.tsx` — renders the grid; scales cell size dynamically between 3×3 and 15×15
- `StatsTable.tsx` — displays win/draw counts with board sizes as columns and a totals column
- `gameLogic.ts` — pure `checkWinner` function covering rows, columns, both diagonals, and draws
- `types.ts` — shared types (`XorO`, `Winner`, `SizeStats`)

**Server** (`server/src/`)
- Express on port 3001 with two routes: `POST /api/games` and `GET /api/stats`
- sql.js (SQLite) with two tables: `games` (board_size, winner) and `moves` (game_id, symbol, row, col, move_number), structured relationally for future expansion
- Input validation on POST — winner, board size, and moves are checked before touching the database

### Running the tests

**Client** (game logic unit tests)
```bash
cd client
npm test
```

**Server** (route validation unit tests)
```bash
cd server
npm test
```
