import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import type { ReviewMode, ReviewRating } from '../types/review'
import { PronunciationButton } from '../components/PronunciationButton'
import {
  YLBalance,
  YLButton,
  YLProgress,
  YLSeal,
  YLTopbar,
  YLKoi,
  YlIcons,
} from '../components/ui'
import { api } from '../services/api'

type Card = {
  id: string
  simplified: string
  pinyinTone: string
  meaning: string
}

const modeLabel: Record<ReviewMode, string> = {
  FRENCH_TO_CHINESE: 'FR → 中',
  CHINESE_TO_FRENCH: '中 → FR',
  ENGLISH_TO_CHINESE: 'EN → 中',
  CHINESE_TO_ENGLISH: '中 → EN',
  AUDIO_TO_MEANING: 'Audio → sens',
}

const ratings: { rating: ReviewRating; label: string; zh: string; c: string; next: string }[] = [
  { rating: 'AGAIN', label: 'Encore', zh: '红', c: '#c8332c', next: '< 1m' },
  { rating: 'HARD', label: 'Difficile', zh: '橙', c: '#d97a2a', next: '6m' },
  { rating: 'GOOD', label: 'Bien', zh: '绿', c: '#4a9d7c', next: '10m' },
  { rating: 'EASY', label: 'Facile', zh: '青', c: '#4a8db8', next: '3j' },
]

export function ReviewPage() {
  const queryClient = useQueryClient()
  const [mode, setMode] = useState<ReviewMode>('FRENCH_TO_CHINESE')
  const [index, setIndex] = useState(0)
  const [reveal, setReveal] = useState(false)

  const walletQ = useQuery({
    queryKey: ['casino-wallet'],
    queryFn: async () => (await api.get<{ chipsBalance: number; dollarsBalance: number }>('/casino/wallet')).data,
  })

  const sessionQ = useQuery({
    queryKey: ['review-session', mode],
    queryFn: async () => (await api.get<Card[]>('/review/session', { params: { mode } })).data,
  })

  const cards = sessionQ.data ?? []
  const current = cards[index]

  useEffect(() => {
    setIndex(0)
    setReveal(false)
  }, [mode])

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.code === 'Space' && !reveal && current) {
        e.preventDefault()
        setReveal(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [reveal, current])

  const chips = walletQ.data?.chipsBalance ?? 0
  const dollars = walletQ.data?.dollarsBalance ?? 0

  const front =
    mode === 'FRENCH_TO_CHINESE' || mode === 'ENGLISH_TO_CHINESE' ? current?.meaning : current?.simplified

  const submit = async (rating: ReviewRating) => {
    if (!current) return
    await api.post('/review/submit', { wordId: current.id, mode, rating })
    setReveal(false)
    queryClient.invalidateQueries({ queryKey: ['casino-wallet'] })
    queryClient.invalidateQueries({ queryKey: ['stats-dashboard'] })
    if (index + 1 < cards.length) {
      setIndex((i) => i + 1)
    } else {
      await sessionQ.refetch()
      setIndex(0)
    }
  }

  if (sessionQ.isLoading) {
    return (
      <div className="yl-root yl-bg-velvet" style={{ flex: 1, padding: 28, color: '#8a7953' }}>
        Chargement de la session…
      </div>
    )
  }

  if (!current) {
    return (
      <div className="yl-root yl-bg-velvet" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <YLTopbar title="Révision" zh="复习" subtitle="Aucune carte due pour ce mode" />
        <div style={{ padding: 40, color: '#bfae84' }}>
          <p>Reviens plus tard ou change de sens d&apos;étude.</p>
          <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {(Object.keys(modeLabel) as ReviewMode[]).map((m) => (
              <YLButton key={m} kind={mode === m ? 'gold' : 'ghost'} size="sm" onClick={() => setMode(m)}>
                {modeLabel[m]}
              </YLButton>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const progress = cards.length ? (index + (reveal ? 0.5 : 0)) / cards.length : 0

  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <YLTopbar
        title="Révision"
        zh="复习"
        subtitle={`Session · ${index + 1} / ${cards.length} cartes`}
        right={
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <YLBalance chips={chips} dollars={dollars} size="sm" />
            <div style={{ width: 1, height: 16, background: 'rgba(212,162,76,0.2)' }} />
            <div className="yl-caps" style={{ color: '#8a7953' }}>
              {modeLabel[mode]}
            </div>
          </div>
        }
      />

      <div style={{ padding: '10px 28px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flex: 1 }}>
          <YLProgress value={progress} />
        </div>
        <div className="yl-mono" style={{ color: '#8a7953', fontSize: 11 }}>
          {index + 1}/{cards.length}
        </div>
      </div>

      <div style={{ padding: '8px 28px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {(Object.keys(modeLabel) as ReviewMode[]).map((m) => (
          <YLButton key={m} kind={mode === m ? 'gold' : 'ghost'} size="sm" onClick={() => setMode(m)}>
            {modeLabel[m]}
          </YLButton>
        ))}
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 28,
          position: 'relative',
          minHeight: 0,
        }}
      >
        <div style={{ position: 'absolute', top: 40, right: 60, pointerEvents: 'none' }}>
          <YLKoi width={100} opacity={0.1} />
        </div>
        <div style={{ position: 'absolute', bottom: 40, left: 60, pointerEvents: 'none', transform: 'scaleX(-1)' }}>
          <YLKoi width={80} opacity={0.08} />
        </div>

        <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 18 }}>
          {mode === 'FRENCH_TO_CHINESE' || mode === 'ENGLISH_TO_CHINESE'
            ? 'Traduis en chinois'
            : mode === 'AUDIO_TO_MEANING'
              ? 'Écoute puis devine le sens'
              : 'Traduis en français'}
        </div>

        <div
          style={{
            width: 'min(460px, 92vw)',
            minHeight: 260,
            background: 'linear-gradient(180deg, #efe6d2 0%, #d4c396 100%)',
            borderRadius: 4,
            position: 'relative',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px #8a6a33, 0 0 0 6px #1a0a0b, 0 0 0 7px #d4a24c',
            padding: '40px 32px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div className="yl-corner tl" style={{ borderColor: '#5a4420', opacity: 0.8 }} />
          <div className="yl-corner tr" style={{ borderColor: '#5a4420', opacity: 0.8 }} />
          <div className="yl-corner bl" style={{ borderColor: '#5a4420', opacity: 0.8 }} />
          <div className="yl-corner br" style={{ borderColor: '#5a4420', opacity: 0.8 }} />

          <div className="yl-caps" style={{ color: '#8a6a33', marginBottom: 14 }}>
            {mode === 'CHINESE_TO_FRENCH' || mode === 'CHINESE_TO_ENGLISH' || mode === 'AUDIO_TO_MEANING' ? 'Question' : 'À traduire'}
          </div>
          <div
            className="yl-display"
            style={{ fontSize: 'clamp(28px, 6vw, 48px)', color: '#1a0f0a', fontWeight: 500, lineHeight: 1.1, textAlign: 'center' }}
          >
            {front}
          </div>
          {mode === 'AUDIO_TO_MEANING' && current ? (
            <div style={{ marginTop: 14 }}>
              <PronunciationButton text={current.simplified} />
            </div>
          ) : null}

          {reveal ? (
            <div style={{ marginTop: 18, textAlign: 'center', color: '#1a0f0a' }}>
              <div className="yl-zh" style={{ fontSize: 36, color: '#4a1417' }}>
                {current.simplified}
              </div>
              <div style={{ fontSize: 13, color: '#5a4420', marginTop: 4 }}>{current.pinyinTone}</div>
              <div style={{ fontSize: 15, marginTop: 8 }}>{current.meaning}</div>
            </div>
          ) : null}

          <div style={{ position: 'absolute', bottom: -18, right: -18 }}>
            <YLSeal text="复" size={42} rotate={-8} />
          </div>
        </div>

        {!reveal ? (
          <button
            type="button"
            style={{
              marginTop: 22,
              background: 'transparent',
              border: '1px solid rgba(212,162,76,0.35)',
              color: '#d4a24c',
              padding: '10px 22px',
              borderRadius: 999,
              cursor: 'pointer',
              fontFamily: 'inherit',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
            className="yl-caps"
            onClick={() => setReveal(true)}
          >
            <YlIcons.Eye s={12} /> Révéler la réponse <span className="yl-mono" style={{ opacity: 0.6 }}>[Espace]</span>
          </button>
        ) : null}
      </div>

      <div
        style={{
          padding: '20px 28px 24px',
          borderTop: '1px solid rgba(212,162,76,0.18)',
          background: 'rgba(11,7,6,0.5)',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {ratings.map((r) => (
            <button
              key={r.rating}
              type="button"
              aria-label={r.label}
              disabled={!reveal}
              onClick={() => submit(r.rating)}
              style={{
                padding: '12px 14px',
                background: `linear-gradient(180deg, ${r.c}, ${r.c}cc)`,
                border: '1px solid rgba(0,0,0,0.3)',
                borderRadius: 2,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 6px rgba(0,0,0,0.35)',
                color: '#fff',
                textAlign: 'left',
                cursor: reveal ? 'pointer' : 'not-allowed',
                fontFamily: 'inherit',
                opacity: reveal ? 1 : 0.45,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="yl-caps" style={{ fontSize: 10 }}>
                  {r.label}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 4 }}>
                <div className="yl-zh" style={{ fontSize: 22 }}>
                  {r.zh}
                </div>
                <div className="yl-mono" style={{ fontSize: 10, opacity: 0.8 }}>
                  {r.next}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
