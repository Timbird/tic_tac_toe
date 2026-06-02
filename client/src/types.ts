export type XorO = 'X' | 'O'

export type Winner = XorO | 'Draw' | undefined

export interface SizeStats { board_size: number; x_wins: number; o_wins: number; draws: number }