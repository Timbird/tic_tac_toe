import React from 'react'
import { SizeStats } from './types'

const STAT_LABELS: Record<keyof Omit<SizeStats, 'board_size'>, string> = { x_wins: 'X wins', o_wins: 'O wins', draws: 'Draws' }

export const StatsTable = ({ stats }: { stats: SizeStats[] }) => {
  if (!stats.length) return null
  return (
    <div className='border border-gray-300 rounded p-4'>
      <div className='font-bold text-center mb-2'>Stats</div>
      <table className='border-collapse text-sm'>
        <thead>
          <tr>
            <th className='pr-4 text-left font-semibold'></th>
            {stats.map(s => (
              <th key={s.board_size} className='px-3 text-center font-semibold'>{s.board_size}×{s.board_size}</th>
            ))}
            <th className='px-3 text-center font-semibold border-l'>Total</th>
          </tr>
        </thead>
        <tbody>
          {(['x_wins', 'o_wins', 'draws'] as const).map((key, i) => (
            <tr key={key} className={i === 2 ? 'border-t' : ''}>
              <td className='pr-4 py-0.5'>{STAT_LABELS[key]}</td>
              {stats.map(s => (
                <td key={s.board_size} className='px-3 text-center font-bold'>{s[key]}</td>
              ))}
              <td className='px-3 text-center font-bold border-l'>{stats.reduce((sum, s) => sum + s[key], 0)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
