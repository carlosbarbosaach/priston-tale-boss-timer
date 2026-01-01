'use client'

import { Boss } from '../data/bosses'
import { useEffect, useState } from 'react'
import { getNextBossTime } from '../utils/getNextBossTime'
import { getNowInMinutes } from '../utils/time'

type Props = {
  boss: Boss
}

export default function BossCard({ boss }: Props) {
  const [diff, setDiff] = useState<number>(0)

  useEffect(() => {
    const update = () => {
      const now = getNowInMinutes()
      const next = getNextBossTime(boss.times)
      setDiff(next.minutes - now)
    }

    update()
    const interval = setInterval(update, 30000)
    return () => clearInterval(interval)
  }, [boss.times])

  const isLive = diff === 0
  const isSoon = diff > 0 && diff <= 10

  return (
    <div
      className={`
        bg-zinc-900 border rounded-xl p-5 transition
        ${isLive ? 'border-red-500 animate-pulse' : ''}
        ${isSoon ? 'border-yellow-400' : ''}
        ${!isLive && !isSoon ? 'border-zinc-800' : ''}
      `}
    >
      <h3 className="text-lg font-bold text-yellow-400">
        {boss.name}
      </h3>

      <p className="text-sm text-zinc-400">{boss.map}</p>

      <div className="flex gap-2 flex-wrap mt-3">
        {boss.times.map(time => (
          <span
            key={time}
            className="text-sm px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700"
          >
            {time}
          </span>
        ))}
      </div>

      <div className="mt-4 text-sm font-semibold">
        {isLive && (
          <span className="text-red-500">🔴 Ao vivo agora!</span>
        )}

        {!isLive && isSoon && (
          <span className="text-yellow-400">
            🟡 Faltam {diff} min
          </span>
        )}

        {!isLive && !isSoon && (
          <span className="text-zinc-400">
            Próximo em {diff} min
          </span>
        )}
      </div>
    </div>
  )
}
