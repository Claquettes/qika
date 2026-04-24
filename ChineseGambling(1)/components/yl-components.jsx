/* ==========================================================
   YL · Reusable Components
   Icons, Coins, Chips, Buttons, Cards, Ornaments
   ========================================================== */

/* ---------- SVG ICONS ---------- */
const YLIcons = {
  Home: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M3 9l7-6 7 6v8a1 1 0 01-1 1h-4v-5H8v5H4a1 1 0 01-1-1V9z"/></svg>,
  Book: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M3 4a1 1 0 011-1h5v14H4a1 1 0 01-1-1V4zM17 4a1 1 0 00-1-1h-5v14h5a1 1 0 001-1V4z"/></svg>,
  Cards: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><rect x="3" y="5" width="10" height="13" rx="1"/><path d="M7 5V3a1 1 0 011-1h8a1 1 0 011 1v11l-4 1"/></svg>,
  Chart: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M3 17h14M6 13v-3M10 13V7M14 13v-5"/></svg>,
  Tag: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M3 3h7l7 7-7 7-7-7V3z"/><circle cx="7" cy="7" r="1" fill="currentColor"/></svg>,
  Plus: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M10 4v12M4 10h12"/></svg>,
  Search: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}><circle cx="9" cy="9" r="5"/><path d="M13 13l4 4"/></svg>,
  Flame: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="currentColor" {...p}><path d="M10 2c1 3 4 4 4 8a4 4 0 01-8 0c0-1 .5-2 1-3 .5 1 1 1.5 2 1.5 0-2-1-3 1-6.5z"/></svg>,
  Arrow: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M4 10h12M11 5l5 5-5 5"/></svg>,
  Speaker: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" {...p}><path d="M3 7v6h3l4 3V4L6 7H3z"/><path d="M13 7c1 1 1 5 0 6M15 5c2 2 2 8 0 10"/></svg>,
  Check: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 10l4 4 8-9"/></svg>,
  X: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M5 5l10 10M15 5L5 15"/></svg>,
  Dice: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><rect x="3" y="3" width="14" height="14" rx="2"/><circle cx="7" cy="7" r="1" fill="currentColor"/><circle cx="13" cy="13" r="1" fill="currentColor"/><circle cx="10" cy="10" r="1" fill="currentColor"/></svg>,
  Chevron: (p) => <svg width={p.s||12} height={p.s||12} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}><path d="M4 3l3 3-3 3"/></svg>,
  Sparkle: (p) => <svg width={p.s||14} height={p.s||14} viewBox="0 0 14 14" fill="currentColor" {...p}><path d="M7 1l1 4 4 1-4 1-1 4-1-4-4-1 4-1 1-4z"/></svg>,
  Eye: (p) => <svg width={p.s||16} height={p.s||16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><path d="M1 10s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6z"/><circle cx="10" cy="10" r="2.5"/></svg>,
  Lantern: (p) => <svg width={p.s||16} height={p.s||20} viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth="1.2" {...p}><path d="M8 1v2M8 17v2"/><ellipse cx="8" cy="10" rx="6" ry="7" fill="currentColor" fillOpacity="0.15"/><path d="M2 10h12M4 6h8M4 14h8"/></svg>,
};

/* ---------- Chinese Coin (方孔钱) ---------- */
function YLCoin({ size = 40, character = '福', faded = false }) {
  return (
    <div style={{
      width: size, height: size, position: 'relative', display: 'inline-block',
      filter: faded ? 'saturate(0.3) brightness(0.7)' : 'none',
    }}>
      <svg width={size} height={size} viewBox="0 0 40 40">
        <defs>
          <radialGradient id={`coin-g-${size}`} cx="50%" cy="35%">
            <stop offset="0%" stopColor="#f0c674"/>
            <stop offset="60%" stopColor="#d4a24c"/>
            <stop offset="100%" stopColor="#8a6a33"/>
          </radialGradient>
        </defs>
        <circle cx="20" cy="20" r="19" fill={`url(#coin-g-${size})`} stroke="#5a4420" strokeWidth="0.6"/>
        <circle cx="20" cy="20" r="16" fill="none" stroke="#7a5a28" strokeWidth="0.4" opacity="0.6"/>
        <rect x="15.5" y="15.5" width="9" height="9" fill="#1a0a0b" stroke="#5a4420" strokeWidth="0.5"/>
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.28, fontFamily: "'Noto Serif SC', serif", fontWeight: 700,
        color: '#3a2410', pointerEvents: 'none',
      }}>
        <span style={{ position: 'absolute', top: size * 0.06, left: '50%', transform: 'translateX(-50%)' }}>{character[0]}</span>
        {character[1] && <span style={{ position: 'absolute', bottom: size * 0.06, left: '50%', transform: 'translateX(-50%)' }}>{character[1]}</span>}
      </div>
    </div>
  );
}

/* ---------- Jade disc (bi 璧) — used as dollar currency ---------- */
function YLJade({ size = 40 }) {
  const id = `jade-${Math.random().toString(36).slice(2, 7)}`;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <defs>
        <radialGradient id={id} cx="40%" cy="35%">
          <stop offset="0%" stopColor="#a8d9c2"/>
          <stop offset="50%" stopColor="#4a9d7c"/>
          <stop offset="100%" stopColor="#2a5a47"/>
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill={`url(#${id})`} stroke="#1a3a2c" strokeWidth="0.5"/>
      <circle cx="20" cy="20" r="6" fill="#0b0706" stroke="#1a3a2c" strokeWidth="0.4"/>
      <circle cx="14" cy="13" r="3" fill="#fff" opacity="0.18"/>
    </svg>
  );
}

/* ---------- Poker chip (Chinese-styled) ---------- */
function YLChip({ value = 100, size = 56, color = 'red' }) {
  const colors = {
    red:    { main: '#a82a26', edge: '#6a1a18', accent: '#f0c674' },
    gold:   { main: '#d4a24c', edge: '#8a6a33', accent: '#2a0a0c' },
    jade:   { main: '#4a9d7c', edge: '#2a5a47', accent: '#f0c674' },
    black:  { main: '#1a0f10', edge: '#0b0706', accent: '#d4a24c' },
    blue:   { main: '#2a5a8c', edge: '#1a3a5c', accent: '#f0c674' },
  }[color] || { main: '#a82a26', edge: '#6a1a18', accent: '#f0c674' };

  const stripeId = `stripe-${Math.random().toString(36).slice(2, 7)}`;
  return (
    <div style={{ width: size, height: size, position: 'relative', display: 'inline-block' }}>
      <svg width={size} height={size} viewBox="0 0 60 60">
        <defs>
          <pattern id={stripeId} patternUnits="userSpaceOnUse" width="60" height="60" patternTransform="rotate(0)">
            <rect width="60" height="60" fill={colors.main}/>
            <g fill={colors.accent}>
              <rect x="27" y="0" width="6" height="7"/>
              <rect x="27" y="53" width="6" height="7"/>
              <rect x="0" y="27" width="7" height="6"/>
              <rect x="53" y="27" width="7" height="6"/>
              <rect x="10" y="6" width="6" height="7" transform="rotate(45 13 9.5)"/>
              <rect x="44" y="6" width="6" height="7" transform="rotate(-45 47 9.5)"/>
              <rect x="10" y="47" width="6" height="7" transform="rotate(-45 13 50.5)"/>
              <rect x="44" y="47" width="6" height="7" transform="rotate(45 47 50.5)"/>
            </g>
          </pattern>
        </defs>
        <circle cx="30" cy="30" r="29" fill={colors.edge}/>
        <circle cx="30" cy="30" r="27" fill={`url(#${stripeId})`}/>
        <circle cx="30" cy="30" r="20" fill={colors.edge}/>
        <circle cx="30" cy="30" r="18" fill={colors.main}/>
        <circle cx="30" cy="30" r="18" fill="none" stroke={colors.accent} strokeWidth="0.6" opacity="0.8"/>
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: colors.accent, fontFamily: "'Cormorant Garamond', serif", fontWeight: 600,
        fontSize: size * 0.3, textShadow: '0 1px 2px rgba(0,0,0,0.5)', pointerEvents: 'none',
      }}>{value}</div>
    </div>
  );
}

/* ---------- Balance pill (coins + jade) ---------- */
function YLBalance({ chips, dollars, size = 'md' }) {
  const small = size === 'sm';
  return (
    <div style={{ display: 'flex', gap: small ? 6 : 10, alignItems: 'center' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: small ? '4px 10px 4px 4px' : '6px 14px 6px 6px',
        background: 'linear-gradient(180deg, #2b1214, #1a0a0b)',
        border: '1px solid rgba(212,162,76,0.3)', borderRadius: 999,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
      }}>
        <YLCoin size={small ? 22 : 28} character="财" />
        <span className="yl-mono" style={{ color: '#f0c674', fontSize: small ? 12 : 14, fontWeight: 600 }}>
          {chips.toLocaleString()}
        </span>
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: small ? '4px 10px 4px 4px' : '6px 14px 6px 6px',
        background: 'linear-gradient(180deg, #1a2b24, #0f1a16)',
        border: '1px solid rgba(74,157,124,0.35)', borderRadius: 999,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)',
      }}>
        <YLJade size={small ? 22 : 28} />
        <span className="yl-mono" style={{ color: '#6dbf9a', fontSize: small ? 12 : 14, fontWeight: 600 }}>
          ${dollars.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

/* ---------- Button ---------- */
function YLButton({ kind = 'gold', children, icon, size = 'md', onClick, style, disabled }) {
  const sizes = {
    sm: { pad: '6px 12px', fs: 12 },
    md: { pad: '10px 18px', fs: 13 },
    lg: { pad: '14px 26px', fs: 14 },
  }[size];

  const kinds = {
    gold: {
      background: 'linear-gradient(180deg, #f0c674 0%, #d4a24c 50%, #a87b2d 100%)',
      color: '#1a0a0b',
      border: '1px solid #8a6a33',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.4), 0 2px 6px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,162,76,0.4)',
    },
    red: {
      background: 'linear-gradient(180deg, #c8332c 0%, #8a1e1a 100%)',
      color: '#f4ead3',
      border: '1px solid #4a1417',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15), 0 2px 6px rgba(0,0,0,0.4)',
    },
    ghost: {
      background: 'rgba(212,162,76,0.05)',
      color: '#d4a24c',
      border: '1px solid rgba(212,162,76,0.3)',
      boxShadow: 'none',
    },
    ink: {
      background: 'linear-gradient(180deg, #2b1214, #1a0a0b)',
      color: '#f4ead3',
      border: '1px solid rgba(212,162,76,0.25)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)',
    },
  }[kind];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="yl-caps"
      style={{
        padding: sizes.pad,
        fontSize: sizes.fs,
        borderRadius: 4,
        cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'inline-flex', alignItems: 'center', gap: 8,
        opacity: disabled ? 0.5 : 1,
        fontWeight: 600,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        transition: 'transform 100ms var(--ease-out), filter 120ms',
        ...kinds,
        ...style,
      }}
      onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(1px)'}
      onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(0)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      {icon}
      {children}
    </button>
  );
}

/* ---------- Seal / Stamp (红印章) ---------- */
function YLSeal({ text = '福', size = 48, rotate = -6 }) {
  return (
    <div style={{
      width: size, height: size,
      background: '#c8332c',
      color: '#f4ead3',
      fontFamily: "'Noto Serif SC', serif",
      fontWeight: 900,
      fontSize: size * 0.55,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transform: `rotate(${rotate}deg)`,
      border: `${Math.max(1, size*0.05)}px solid #c8332c`,
      boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
      fontFeatureSettings: '"tnum"',
      letterSpacing: '-0.05em',
      textShadow: '0 0 2px rgba(255,255,255,0.1)',
      filter: 'drop-shadow(0 0 0.5px rgba(0,0,0,0.2))',
      clipPath: 'polygon(0 2%, 3% 0, 97% 1%, 100% 4%, 99% 98%, 96% 100%, 2% 99%, 0 96%)',
    }}>{text}</div>
  );
}

/* ---------- Ornate Frame (gold lattice corners) ---------- */
function YLFrame({ children, style, pad = 24 }) {
  return (
    <div style={{
      position: 'relative',
      padding: pad,
      background: 'linear-gradient(180deg, rgba(43,18,20,0.8), rgba(26,10,11,0.95))',
      border: '1px solid rgba(212,162,76,0.22)',
      borderRadius: 2,
      ...style,
    }}>
      <div className="yl-corner tl"/>
      <div className="yl-corner tr"/>
      <div className="yl-corner bl"/>
      <div className="yl-corner br"/>
      {children}
    </div>
  );
}

/* ---------- Lantern (decorative) ---------- */
function YLLantern({ size = 48, label, glow = true }) {
  return (
    <div style={{ width: size, textAlign: 'center', display: 'inline-block' }}>
      <div style={{ width: 2, height: size*0.15, background: '#5a4420', margin: '0 auto' }}/>
      <div style={{
        width: size, height: size*0.9,
        borderRadius: '50% / 40%',
        background: 'radial-gradient(ellipse at 40% 35%, #ff6a4a 0%, #c8332c 50%, #6b1a1e 100%)',
        border: '1.5px solid #5a0a0e',
        position: 'relative',
        boxShadow: glow ? '0 0 24px rgba(200,51,44,0.5), inset 0 -6px 12px rgba(0,0,0,0.5)' : 'inset 0 -6px 12px rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#f0c674', fontFamily: "'Noto Serif SC', serif", fontSize: size*0.35, fontWeight: 700,
      }}>
        {label || '福'}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: '#5a4420' }}/>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: '#5a4420' }}/>
      </div>
      <div style={{ width: 10, height: size*0.25, margin: '0 auto',
        background: 'linear-gradient(180deg, #d4a24c, transparent)',
        clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)',
      }}/>
    </div>
  );
}

/* ---------- Dragon silhouette (decorative watermark) ---------- */
function YLDragon({ width = 400, opacity = 0.08, color = '#d4a24c' }) {
  return (
    <svg width={width} height={width*0.4} viewBox="0 0 400 160" style={{ opacity }}>
      <g fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round">
        <path d="M20 90 Q 40 70, 70 85 T 130 80 Q 150 60, 180 75 T 240 70 Q 270 55, 310 70 T 380 65"/>
        <path d="M370 60 L 385 50 L 395 58 M 385 50 L 380 40 M 395 58 L 390 70"/>
        <circle cx="380" cy="55" r="1.5" fill={color}/>
        <path d="M30 92 Q 60 100, 90 92 M 90 88 Q 120 95, 150 88 M 150 85 Q 180 92, 210 85 M 210 82 Q 240 88, 270 82 M 270 78 Q 300 84, 330 78"/>
        <path d="M50 85 L 48 78 M 110 82 L 108 75 M 170 78 L 168 71 M 230 73 L 228 66"/>
      </g>
    </svg>
  );
}

/* ---------- Koi silhouette ---------- */
function YLKoi({ width = 120, opacity = 0.12, color = '#d4a24c' }) {
  return (
    <svg width={width} height={width*0.55} viewBox="0 0 120 66" style={{ opacity }}>
      <g fill={color}>
        <path d="M10 33 Q 30 12, 70 18 Q 90 22, 100 33 Q 90 44, 70 48 Q 30 54, 10 33 Z"/>
        <path d="M100 33 L 115 20 L 112 33 L 115 46 Z"/>
        <circle cx="40" cy="28" r="2" fill="#1a0a0b"/>
      </g>
      <g fill="none" stroke="#1a0a0b" strokeWidth="0.8" opacity="0.4">
        <path d="M55 20 Q 60 33, 55 46"/>
        <path d="M70 22 Q 76 33, 70 44"/>
      </g>
    </svg>
  );
}

/* ---------- Pinyin / tone helper ---------- */
function YLPinyin({ text, tone }) {
  const toneColors = {
    1: '#4a8db8',  // high — blue
    2: '#4a9d7c',  // rising — green
    3: '#d4a24c',  // dip — gold
    4: '#c8332c',  // falling — red
    0: '#8a7953',  // neutral
  };
  return (
    <span style={{ color: toneColors[tone] || 'inherit', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic' }}>
      {text}
    </span>
  );
}

/* ---------- Tabs (pill nav) ---------- */
function YLTabs({ items, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 4, padding: 4, background: 'rgba(11,7,6,0.6)', borderRadius: 999, border: '1px solid rgba(212,162,76,0.2)', width: 'fit-content' }}>
      {items.map((it) => (
        <button key={it} onClick={() => onChange && onChange(it)}
          className="yl-caps"
          style={{
            padding: '8px 16px', borderRadius: 999, border: 'none', cursor: 'pointer',
            background: active === it ? 'linear-gradient(180deg, #d4a24c, #a87b2d)' : 'transparent',
            color: active === it ? '#1a0a0b' : '#bfae84',
            fontWeight: 600, letterSpacing: '0.18em', fontSize: 10,
            boxShadow: active === it ? 'inset 0 1px 0 rgba(255,255,255,0.3)' : 'none',
            transition: 'all 120ms',
          }}>{it}</button>
      ))}
    </div>
  );
}

/* ---------- Progress bar (gold on lacquer) ---------- */
function YLProgress({ value = 0.5, height = 6, showGlow = false }) {
  return (
    <div style={{
      width: '100%', height, background: 'rgba(11,7,6,0.8)',
      borderRadius: 999, overflow: 'hidden',
      border: '1px solid rgba(212,162,76,0.2)',
      boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.6)',
    }}>
      <div style={{
        width: `${Math.min(100, value*100)}%`, height: '100%',
        background: 'linear-gradient(90deg, #a87b2d, #d4a24c 50%, #f0c674)',
        borderRadius: 999,
        boxShadow: showGlow ? '0 0 8px rgba(240,198,116,0.7)' : 'none',
        transition: 'width 600ms var(--ease-emph)',
      }}/>
    </div>
  );
}

/* ---------- Stat tile ---------- */
function YLStat({ label, value, suffix, accent = 'gold', icon }) {
  const accents = {
    gold: '#f0c674',
    jade: '#6dbf9a',
    red:  '#c8332c',
    fg:   '#f4ead3',
  };
  return (
    <div style={{
      padding: '14px 16px',
      background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))',
      border: '1px solid rgba(212,162,76,0.18)',
      borderRadius: 2,
      position: 'relative',
    }}>
      <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
        {icon}{label}
      </div>
      <div className="yl-display yl-mono" style={{ fontSize: 28, color: accents[accent], lineHeight: 1, fontWeight: 500 }}>
        {value}
        {suffix && <span style={{ fontSize: 13, color: '#8a7953', marginLeft: 4 }}>{suffix}</span>}
      </div>
    </div>
  );
}

/* ---------- App Shell (sidebar nav) ---------- */
function YLSidebar({ active = 'welcome', chips = 1240, dollars = 580 }) {
  const items = [
    { id: 'welcome',    label: 'Accueil',      zh: '首页',   icon: YLIcons.Home },
    { id: 'review',     label: 'Réviser',      zh: '复习',   icon: YLIcons.Book },
    { id: 'dashboard',  label: 'Tableau',      zh: '仪表',   icon: YLIcons.Chart },
    { id: 'dictionary', label: 'Dictionnaire', zh: '词典',   icon: YLIcons.Search },
    { id: 'categories', label: 'Catégories',   zh: '分类',   icon: YLIcons.Tag },
    { id: 'divider' },
    { id: 'casino',     label: 'Casino',       zh: '赌场',   icon: YLIcons.Cards },
    { id: 'stats',      label: 'Statistiques', zh: '统计',   icon: YLIcons.Chart },
  ];
  return (
    <div style={{
      width: 220, height: '100%', flexShrink: 0,
      background: 'linear-gradient(180deg, #120607 0%, #0b0706 100%)',
      borderRight: '1px solid rgba(212,162,76,0.18)',
      display: 'flex', flexDirection: 'column',
      padding: '20px 14px',
    }}>
      <div style={{ padding: '4px 10px 22px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <YLSeal text="玉" size={32} rotate={-4}/>
        <div>
          <div className="yl-display" style={{ color: '#f0c674', fontSize: 19, lineHeight: 1, fontWeight: 600, letterSpacing: '0.02em' }}>YùLóng</div>
          <div className="yl-caps" style={{ color: '#8a7953', fontSize: 9, marginTop: 3 }}>玉龙 · Révise & Parie</div>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map((it, i) => it.id === 'divider' ? (
          <div key={i} style={{ margin: '12px 4px 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,162,76,0.25), transparent)' }}/>
            <span className="yl-zh" style={{ color: '#5c4e33', fontSize: 11 }}>赌</span>
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(212,162,76,0.25), transparent)' }}/>
          </div>
        ) : (
          <button key={it.id}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', background: active === it.id ? 'linear-gradient(90deg, rgba(212,162,76,0.14), transparent)' : 'transparent',
              border: 'none', borderLeft: active === it.id ? '2px solid #d4a24c' : '2px solid transparent',
              color: active === it.id ? '#f0c674' : '#bfae84',
              cursor: 'pointer', fontFamily: 'inherit',
              textAlign: 'left',
              transition: 'all 120ms',
            }}>
            <it.icon s={15}/>
            <span style={{ flex: 1, fontSize: 13, fontWeight: active === it.id ? 500 : 400 }}>{it.label}</span>
            <span className="yl-zh" style={{ fontSize: 10, color: '#5c4e33' }}>{it.zh}</span>
          </button>
        ))}
      </div>

      <div style={{ padding: '14px 10px 4px', borderTop: '1px solid rgba(212,162,76,0.15)' }}>
        <div className="yl-caps" style={{ color: '#5c4e33', marginBottom: 10, fontSize: 9 }}>Portefeuille</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <YLCoin size={22} character="财"/>
            <span className="yl-caps" style={{ fontSize: 9, color: '#8a7953' }}>Chips</span>
          </div>
          <span className="yl-mono" style={{ color: '#f0c674', fontSize: 13 }}>{chips.toLocaleString()}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <YLJade size={22}/>
            <span className="yl-caps" style={{ fontSize: 9, color: '#8a7953' }}>Dollars</span>
          </div>
          <span className="yl-mono" style={{ color: '#6dbf9a', fontSize: 13 }}>${dollars.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Top bar inside app ---------- */
function YLTopbar({ title, zh, subtitle, right }) {
  return (
    <div style={{
      padding: '18px 28px',
      borderBottom: '1px solid rgba(212,162,76,0.18)',
      display: 'flex', alignItems: 'center', gap: 16,
      background: 'rgba(11,7,6,0.4)', backdropFilter: 'blur(8px)',
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <h1 className="yl-display" style={{ fontSize: 24, color: '#f4ead3', margin: 0, fontWeight: 500, letterSpacing: '-0.01em' }}>{title}</h1>
          {zh && <span className="yl-zh" style={{ fontSize: 15, color: '#8a7953' }}>{zh}</span>}
        </div>
        {subtitle && <div style={{ color: '#8a7953', fontSize: 12, marginTop: 2 }}>{subtitle}</div>}
      </div>
      {right}
    </div>
  );
}

Object.assign(window, {
  YLIcons, YLCoin, YLJade, YLChip, YLBalance,
  YLButton, YLSeal, YLFrame, YLLantern, YLDragon, YLKoi, YLPinyin,
  YLTabs, YLProgress, YLStat, YLSidebar, YLTopbar,
});
