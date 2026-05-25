import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useEffect, useMemo, useRef, useState } from 'react'
import { YLButton } from '../ui/YLButton'
import { api } from '../../services/api'

const ROWS = 6
const MULTS = [5, 2, 0.5, 0, 0.5, 2, 5]
const QUICK_BETS = [5, 10, 25, 50]
const VB = { w: 220, h: 260 }

type Result = {
  path: string[]
  slot: number
  multiplier: number
  dollarsWon: number
  chipsBalance: number
  dollarsBalance: number
}

function colAfterPrefix(path: string[], len: number) {
  let c = 0
  for (let i = 0; i < len && i < path.length; i++) {
    if (path[i] === 'R') c++
  }
  return c
}

function pegXY(row: number, col: number): { x: number; y: number } {
  const pegs = row + 2
  const x = VB.w / 2 + (col - (pegs - 1) / 2) * 22
  const y = 26 + row * 30
  return { x, y }
}

function slotLandingXY(slot: number): { x: number; y: number } {
  const n = MULTS.length
  const slotW = (VB.w - 24) / n
  const x = 12 + slot * slotW + slotW / 2
  const y = VB.h - 22
  return { x, y }
}

function multColor(m: number): string {
  if (m >= 5) return '#f0c674'
  if (m >= 2) return '#d4a24c'
  if (m > 0) return '#8a7953'
  return '#4a1417'
}

export function PlinkoGame() {
  const qc = useQueryClient()
  const [betChips, setBetChips] = useState(10)
  const [result, setResult] = useState<Result | null>(null)
  const [ball, setBall] = useState({ x: VB.w / 2, y: 8 })
  const [phase, setPhase] = useState<'idle' | 'dropping' | 'done'>('idle')
  const pendingResult = useRef<Result | null>(null)
  const animTimers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(
    () => () => {
      animTimers.current.forEach(clearTimeout)
    },
    [],
  )

  const pegs = useMemo(() => {
    const rows: { x: number; y: number }[][] = []
    for (let r = 0; r < ROWS; r++) {
      const row: { x: number; y: number }[] = []
      for (let c = 0; c < r + 2; c++) {
        row.push(pegXY(r, c))
      }
      rows.push(row)
    }
    return rows
  }, [])

  const startAnimation = (data: Result) => {
    animTimers.current.forEach(clearTimeout)
    animTimers.current = []
    pendingResult.current = data
    setResult(null)
    setPhase('dropping')

    const path = data.path
    setBall({ x: VB.w / 2, y: 8 })

    path.forEach((_, step) => {
      const t = setTimeout(() => {
        const row = step
        const col = colAfterPrefix(path, step + 1)
        const p = pegXY(row, col)
        setBall({ x: p.x, y: p.y })
      }, (step + 1) * 420)
      animTimers.current.push(t)
    })

    const landT = setTimeout(() => {
      const p = slotLandingXY(data.slot)
      setBall({ x: p.x, y: p.y })
    }, (path.length + 0.85) * 420)
    animTimers.current.push(landT)

    const finalT = setTimeout(() => {
      setResult(pendingResult.current)
      setPhase('done')
      animTimers.current = []
    }, (path.length + 1.35) * 420)
    animTimers.current.push(finalT)
  }

  const mut = useMutation({
    mutationFn: async () => {
      const { data } = await api.post('/casino/play', {
        game: 'PLINKO',
        betChips,
      })
      return data as Result
    },
    onSuccess: (data) => {
      void qc.invalidateQueries({ queryKey: ['casino-wallet'] })
      startAnimation(data)
    },
  })

  const busy = mut.isPending || phase === 'dropping'
  const won = result && result.multiplier > 0

  const ballPct = { w: (18 / VB.w) * 100, h: (18 / VB.h) * 100 }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div
        style={{
          background: 'linear-gradient(180deg, rgba(11,7,6,0.8), rgba(26,10,11,0.95))',
          border: '1px solid rgba(212,162,76,0.2)',
          borderRadius: 4,
          padding: '16px 12px',
        }}
      >
        <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 10, textAlign: 'center' }}>
          Plateau Plinko <span className="yl-zh" style={{ fontSize: 12 }}>弹珠盘</span>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 360,
            margin: '0 auto',
            aspectRatio: `${VB.w} / ${VB.h}`,
          }}
        >
          <svg
            viewBox={`0 0 ${VB.w} ${VB.h}`}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              display: 'block',
              overflow: 'visible',
            }}
            aria-hidden
          >
            {pegs.map((row, ri) =>
              row.map((p, pi) => (
                <circle
                  key={`${ri}-${pi}`}
                  cx={p.x}
                  cy={p.y}
                  r={4.5}
                  fill="rgba(212,162,76,0.45)"
                  stroke="rgba(212,162,76,0.35)"
                  strokeWidth={0.6}
                />
              )),
            )}

            {MULTS.map((m, i) => {
              const slotW = (VB.w - 24) / MULTS.length
              const x = 12 + i * slotW
              const isLanding = result && result.slot === i
              return (
                <rect
                  key={i}
                  x={x}
                  y={VB.h - 32}
                  width={slotW - 3}
                  height={26}
                  rx={2}
                  fill={
                    isLanding
                      ? m >= 2
                        ? 'rgba(212,162,76,0.35)'
                        : m > 0
                          ? 'rgba(138,105,51,0.25)'
                          : 'rgba(74,20,23,0.35)'
                      : 'rgba(11,7,6,0.55)'
                  }
                  stroke={isLanding ? 'rgba(240,198,116,0.7)' : 'rgba(212,162,76,0.2)'}
                  strokeWidth={isLanding ? 1.2 : 0.5}
                />
              )
            })}

            {MULTS.map((m, i) => {
              const slotW = (VB.w - 24) / MULTS.length
              const x = 12 + i * slotW + slotW / 2 - 1.5
              return (
                <text
                  key={`t-${i}`}
                  x={x}
                  y={VB.h - 14}
                  textAnchor="middle"
                  fill={multColor(m)}
                  fontSize={9}
                  fontFamily="var(--f-mono), monospace"
                  fontWeight={700}
                >
                  {m}×
                </text>
              )
            })}
          </svg>

          <div
            aria-hidden
            style={{
              position: 'absolute',
              width: `${ballPct.w}%`,
              height: `${ballPct.h}%`,
              left: `${(ball.x / VB.w) * 100}%`,
              top: `${(ball.y / VB.h) * 100}%`,
              transform: 'translate(-50%, -50%)',
              transition:
                'left 0.38s cubic-bezier(0.25, 0.8, 0.25, 1), top 0.38s cubic-bezier(0.25, 0.8, 0.25, 1), width 0.2s, height 0.2s',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 32% 28%, #fff8e0, #f0c674 42%, #8a6a33)',
              border: '1px solid #5a4420',
              boxShadow:
                '0 2px 5px rgba(0,0,0,0.55), 0 0 12px rgba(240,198,116,0.55)',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          />
        </div>
      </div>

      {result && (
        <div
          style={{
            padding: '12px 16px',
            textAlign: 'center',
            background: won ? 'rgba(74,157,124,0.15)' : 'rgba(200,51,44,0.12)',
            border: `1px solid ${won ? 'rgba(74,157,124,0.4)' : 'rgba(200,51,44,0.3)'}`,
            borderRadius: 2,
            animation: 'yl-fadeup 300ms var(--ease-out)',
          }}
        >
          <div className="yl-caps" style={{ color: won ? '#6dbf9a' : '#c8332c', marginBottom: 4 }}>
            {won ? `×${result.multiplier} — +$${result.dollarsWon.toFixed(2)}` : 'Perdu'}
          </div>
          <div style={{ color: '#8a7953', fontSize: 11 }}>
            {result.chipsBalance} jetons · ${Number(result.dollarsBalance).toFixed(2)}
          </div>
        </div>
      )}

      <div>
        <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>
          Mise · Jetons
        </div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 8, flexWrap: 'wrap' }}>
          {QUICK_BETS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setBetChips(v)}
              style={{
                padding: '6px 12px',
                borderRadius: 2,
                cursor: 'pointer',
                background: betChips === v ? 'rgba(212,162,76,0.2)' : 'rgba(11,7,6,0.6)',
                border: betChips === v ? '1px solid rgba(212,162,76,0.6)' : '1px solid rgba(212,162,76,0.2)',
                color: '#f0c674',
                fontFamily: 'var(--f-mono)',
                fontSize: 12,
              }}
            >
              {v}
            </button>
          ))}
        </div>
        <input
          type="number"
          min={1}
          value={betChips}
          onChange={(e) => setBetChips(Number(e.target.value))}
          style={{
            width: '100%',
            padding: '8px 12px',
            background: 'rgba(11,7,6,0.8)',
            border: '1px solid rgba(212,162,76,0.3)',
            color: '#f0c674',
            fontFamily: 'var(--f-mono)',
            borderRadius: 2,
            outline: 'none',
          }}
        />
      </div>

      <YLButton
        kind="gold"
        size="lg"
        type="button"
        disabled={busy}
        onClick={() => {
          setPhase('idle')
          mut.mutate()
        }}
        style={{ justifyContent: 'center' }}
      >
        {mut.isPending ? 'Lancement…' : phase === 'dropping' ? 'Bille en chute…' : 'Lâcher la bille'}
      </YLButton>
    </div>
  )
}
