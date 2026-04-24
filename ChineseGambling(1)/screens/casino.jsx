/* Casino screens: Hub, Roulette, Blackjack, Plinko, Slots */

function CasinoHubScreen() {
  const games = [
    { n: 'Roulette', zh: '轮盘', ch: '轮', desc: '36 numéros · 0/00', min: 10, col: '#c8332c' },
    { n: 'Blackjack', zh: '廿一点', ch: '廿', desc: 'Bat le croupier à 21', min: 25, col: '#4a9d7c' },
    { n: 'Plinko', zh: '弹珠', ch: '珠', desc: 'Laisse tomber · 16 lignes', min: 5, col: '#4a8db8' },
    { n: 'Machines', zh: '老虎机', ch: '机', desc: '5 rouleaux · 20 lignes', min: 1, col: '#d4a24c' },
  ];
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="casino" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'auto', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 60, right: -40, pointerEvents: 'none' }}><YLDragon width={400} opacity={0.06}/></div>
        <YLTopbar title="Casino Impérial" zh="御赌场" subtitle="Portefeuille · convertir chips en dollars"
          right={<div style={{ display: 'flex', gap: 8 }}>
            <YLButton kind="ghost" size="sm">Convertir</YLButton>
            <YLButton kind="gold" size="sm">Historique</YLButton>
          </div>}/>

        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* wallet hero */}
          <YLFrame pad={22} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
            <div>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Jetons</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
                <YLCoin size={52} character="财"/>
                <div className="yl-display yl-mono" style={{ fontSize: 42, color: '#f0c674', lineHeight: 1, fontWeight: 500 }}>1,240</div>
              </div>
              <div className="yl-mono" style={{ color: '#6dbf9a', fontSize: 11, marginTop: 6 }}>+180 aujourd'hui · via révision</div>
            </div>
            <div style={{ borderLeft: '1px solid rgba(212,162,76,0.2)', paddingLeft: 24 }}>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Dollars</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 10 }}>
                <YLJade size={52}/>
                <div className="yl-display yl-mono" style={{ fontSize: 42, color: '#6dbf9a', lineHeight: 1, fontWeight: 500 }}>$580</div>
              </div>
              <div className="yl-mono" style={{ color: '#c8332c', fontSize: 11, marginTop: 6 }}>-$45 aujourd'hui · blackjack</div>
            </div>
            <div style={{ borderLeft: '1px solid rgba(212,162,76,0.2)', paddingLeft: 24 }}>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Taux de change</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
                <span className="yl-mono" style={{ color: '#d4a24c', fontSize: 18 }}>100</span>
                <YLCoin size={22} character="财"/>
                <span style={{ color: '#8a7953' }}>=</span>
                <span className="yl-mono" style={{ color: '#6dbf9a', fontSize: 18 }}>$10</span>
                <YLJade size={22}/>
              </div>
              <button className="yl-caps" style={{ background: 'none', border: 'none', color: '#d4a24c', padding: 0, marginTop: 10, cursor: 'pointer', fontFamily: 'inherit' }}>→ Convertir maintenant</button>
            </div>
          </YLFrame>

          {/* games grid */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
              <div>
                <div className="yl-caps" style={{ color: '#8a7953' }}>Choisis ton jeu</div>
                <h3 className="yl-display" style={{ fontSize: 22, color: '#f4ead3', margin: '4px 0 0', fontWeight: 500 }}>Table des jeux <span className="yl-zh" style={{ fontSize: 15, color: '#8a7953', marginLeft: 8 }}>游戏厅</span></h3>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
              {games.map((g, i) => (
                <div key={i} style={{
                  padding: 18, height: 200,
                  background: `linear-gradient(180deg, rgba(43,18,20,0.8), rgba(26,10,11,0.95))`,
                  border: '1px solid rgba(212,162,76,0.25)',
                  borderRadius: 2, position: 'relative', overflow: 'hidden', cursor: 'pointer',
                }}>
                  <div className="yl-zh" style={{ position: 'absolute', top: 16, right: 16, fontSize: 80, color: `${g.col}22`, lineHeight: 1 }}>{g.ch}</div>
                  <div style={{ position: 'absolute', top: 12, left: 12 }}><YLSeal text={g.ch} size={30} rotate={-6}/></div>
                  <div style={{ position: 'absolute', bottom: 18, left: 18, right: 18 }}>
                    <div className="yl-zh" style={{ color: '#8a7953', fontSize: 11 }}>{g.zh}</div>
                    <h4 className="yl-display" style={{ fontSize: 24, color: '#f0c674', margin: '2px 0 6px', fontWeight: 500 }}>{g.n}</h4>
                    <div style={{ color: '#bfae84', fontSize: 11 }}>{g.desc}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, paddingTop: 10, borderTop: '1px solid rgba(212,162,76,0.15)' }}>
                      <div className="yl-caps" style={{ color: '#8a7953' }}>Min · <span className="yl-mono" style={{ color: '#f0c674' }}>${g.min}</span></div>
                      <YLIcons.Arrow s={12} style={{ color: '#d4a24c' }}/>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* transactions */}
          <div style={{ padding: 20, background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))', border: '1px solid rgba(212,162,76,0.18)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
              <h3 className="yl-display" style={{ fontSize: 18, color: '#f4ead3', margin: 0, fontWeight: 500 }}>Activité récente <span className="yl-zh" style={{ color: '#8a7953', fontSize: 13, marginLeft: 6 }}>记录</span></h3>
              <button className="yl-caps" style={{ background: 'none', border: 'none', color: '#d4a24c', cursor: 'pointer', fontFamily: 'inherit' }}>Tout voir →</button>
            </div>
            {[
              { g: 'Blackjack', zh: '廿一点', t: 'Perte', v: -25, bal: 580, ago: 'il y a 5m', win: false },
              { g: 'Roulette', zh: '轮盘', t: 'Gain · n°8', v: 140, bal: 605, ago: 'il y a 12m', win: true },
              { g: 'Révision', zh: '复习', t: 'Jetons gagnés', v: 180, bal: 465, ago: 'il y a 1h', win: true, chip: true },
              { g: 'Plinko', zh: '弹珠', t: 'Perte', v: -10, bal: 465, ago: 'il y a 2h', win: false },
              { g: 'Machines', zh: '老虎机', t: 'Gain · 3 lanternes', v: 75, bal: 475, ago: 'il y a 3h', win: true },
            ].map((tx, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '32px 1fr auto auto', gap: 14, padding: '12px 0', borderBottom: i < 4 ? '1px solid rgba(212,162,76,0.08)' : 'none', alignItems: 'center' }}>
                {tx.chip ? <YLCoin size={24} character="财"/> : <YLJade size={24}/>}
                <div>
                  <div style={{ color: '#f4ead3', fontSize: 13 }}>{tx.g} <span className="yl-zh" style={{ color: '#8a7953', fontSize: 11, marginLeft: 6 }}>{tx.zh}</span></div>
                  <div style={{ color: '#8a7953', fontSize: 11 }}>{tx.t} · {tx.ago}</div>
                </div>
                <div className="yl-mono" style={{ color: tx.win ? '#6dbf9a' : '#c8332c', fontSize: 14, fontWeight: 600 }}>
                  {tx.win ? '+' : ''}{tx.v}{tx.chip ? '' : '$'}
                </div>
                <div className="yl-mono" style={{ color: '#5c4e33', fontSize: 11 }}>solde ${tx.bal}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------- ROULETTE -------------- */
function RouletteScreen() {
  // Roulette numbers
  const reds = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="casino" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <YLTopbar title="Roulette" zh="轮盘"
          right={<YLBalance chips={1240} dollars={580} size="sm"/>}/>

        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 320px', gap: 0, minHeight: 0 }}>
          {/* Wheel + table */}
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18, overflow: 'auto' }}>
            {/* wheel */}
            <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
              <div style={{ position: 'relative', width: 260, height: 260 }}>
                <svg width="260" height="260" viewBox="0 0 260 260" style={{ animation: 'yl-spin-slow 30s linear infinite' }}>
                  <defs>
                    <radialGradient id="rwg" cx="50%" cy="50%">
                      <stop offset="0%" stopColor="#1a0a0b"/>
                      <stop offset="85%" stopColor="#2b1214"/>
                      <stop offset="100%" stopColor="#d4a24c"/>
                    </radialGradient>
                  </defs>
                  <circle cx="130" cy="130" r="128" fill="#0b0706" stroke="#d4a24c" strokeWidth="2"/>
                  {Array.from({length: 37}).map((_, i) => {
                    const a = (i / 37) * Math.PI * 2 - Math.PI/2;
                    const a2 = ((i+1) / 37) * Math.PI * 2 - Math.PI/2;
                    const x1 = 130 + Math.cos(a)*120, y1 = 130 + Math.sin(a)*120;
                    const x2 = 130 + Math.cos(a2)*120, y2 = 130 + Math.sin(a2)*120;
                    const fill = i === 0 ? '#4a9d7c' : reds.includes(i) ? '#c8332c' : '#1a0a0b';
                    return <path key={i} d={`M130,130 L${x1},${y1} A120,120 0 0,1 ${x2},${y2} Z`} fill={fill} stroke="#d4a24c" strokeWidth="0.4"/>;
                  })}
                  {Array.from({length: 37}).map((_, i) => {
                    const a = ((i + 0.5) / 37) * Math.PI * 2 - Math.PI/2;
                    const tx = 130 + Math.cos(a)*105, ty = 130 + Math.sin(a)*105;
                    return <text key={i} x={tx} y={ty} textAnchor="middle" fontSize="9" fill="#f4ead3" fontFamily="'JetBrains Mono'" dy="3">{i}</text>;
                  })}
                  <circle cx="130" cy="130" r="52" fill="url(#rwg)" stroke="#d4a24c" strokeWidth="1"/>
                  <text x="130" y="138" textAnchor="middle" fontSize="32" fill="#d4a24c" fontFamily="'Noto Serif SC', serif">福</text>
                </svg>
                <div style={{ position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '10px solid transparent', borderRight: '10px solid transparent', borderTop: '16px solid #d4a24c' }}/>
                {/* ball */}
                <div style={{ position: 'absolute', top: 18, left: '50%', transform: 'translateX(-50%)', width: 10, height: 10, borderRadius: '50%', background: '#f4ead3', boxShadow: '0 0 8px rgba(240,198,116,0.6)' }}/>
              </div>
            </div>

            {/* last numbers */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
              <span className="yl-caps" style={{ color: '#8a7953' }}>Derniers :</span>
              {[{n:8,c:'#1a0a0b'},{n:17,c:'#1a0a0b'},{n:3,c:'#c8332c'},{n:0,c:'#4a9d7c'},{n:25,c:'#c8332c'},{n:11,c:'#1a0a0b'}].map((h,i) => (
                <div key={i} style={{ width: 26, height: 26, borderRadius: '50%', background: h.c, border: '1px solid #d4a24c', color: '#f4ead3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontFamily: "'JetBrains Mono'" }}>{h.n}</div>
              ))}
            </div>

            {/* betting table */}
            <div style={{ background: '#2a5a47', border: '2px solid #d4a24c', padding: 10, borderRadius: 2 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '40px repeat(12, 1fr) 40px', gap: 2 }}>
                <div style={{ background: '#4a9d7c', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'JetBrains Mono'", fontSize: 14, gridRow: 'span 3' }}>0</div>
                {Array.from({length: 36}).map((_, i) => {
                  const n = i + 1;
                  const row = (i % 3 === 0) ? 2 : (i % 3 === 1) ? 1 : 0;
                  const col = Math.floor(i / 3);
                  return (
                    <div key={n} style={{
                      gridColumn: col + 2, gridRow: 3 - row,
                      background: reds.includes(n) ? '#c8332c' : '#1a0a0b',
                      color: '#f4ead3', border: '1px solid rgba(212,162,76,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'JetBrains Mono'", fontSize: 12, padding: '6px 0', position: 'relative',
                    }}>{n}
                      {n === 17 && <div style={{ position: 'absolute', top: -6, right: -6 }}><YLChip value={25} color="red" size={22}/></div>}
                    </div>
                  );
                })}
                <div style={{ gridColumn: 14, gridRow: 1, background: '#2a5a47', color: '#f4ead3', border: '1px solid #d4a24c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }} className="yl-caps">2:1</div>
                <div style={{ gridColumn: 14, gridRow: 2, background: '#2a5a47', color: '#f4ead3', border: '1px solid #d4a24c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }} className="yl-caps">2:1</div>
                <div style={{ gridColumn: 14, gridRow: 3, background: '#2a5a47', color: '#f4ead3', border: '1px solid #d4a24c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }} className="yl-caps">2:1</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '40px repeat(6, 1fr) 40px', gap: 2, marginTop: 4 }}>
                <div/>
                <div style={{ padding: '8px 0', background: '#2a5a47', border: '1px solid #d4a24c', textAlign: 'center', color: '#f4ead3', fontSize: 11 }} className="yl-caps">1-18</div>
                <div style={{ padding: '8px 0', background: '#2a5a47', border: '1px solid #d4a24c', textAlign: 'center', color: '#f4ead3', fontSize: 11 }} className="yl-caps">Pair</div>
                <div style={{ padding: '8px 0', background: '#c8332c', border: '1px solid #d4a24c', textAlign: 'center', color: '#f4ead3', fontSize: 11 }} className="yl-caps">Rouge</div>
                <div style={{ padding: '8px 0', background: '#1a0a0b', border: '1px solid #d4a24c', textAlign: 'center', color: '#f4ead3', fontSize: 11 }} className="yl-caps">Noir</div>
                <div style={{ padding: '8px 0', background: '#2a5a47', border: '1px solid #d4a24c', textAlign: 'center', color: '#f4ead3', fontSize: 11 }} className="yl-caps">Impair</div>
                <div style={{ padding: '8px 0', background: '#2a5a47', border: '1px solid #d4a24c', textAlign: 'center', color: '#f4ead3', fontSize: 11 }} className="yl-caps">19-36</div>
              </div>
            </div>
          </div>

          {/* bet panel */}
          <div style={{ borderLeft: '1px solid rgba(212,162,76,0.2)', padding: 20, background: 'rgba(11,7,6,0.6)', display: 'flex', flexDirection: 'column' }}>
            <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 14 }}>Ta mise</div>
            <div style={{ padding: 14, background: 'rgba(43,18,20,0.8)', border: '1px solid rgba(212,162,76,0.3)', marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                <span className="yl-caps" style={{ color: '#8a7953' }}>Numéro 17</span>
                <span className="yl-mono" style={{ color: '#6dbf9a' }}>35:1</span>
              </div>
              <div className="yl-display yl-mono" style={{ fontSize: 32, color: '#f0c674', fontWeight: 500, lineHeight: 1 }}>$25</div>
              <div className="yl-mono" style={{ color: '#6dbf9a', fontSize: 11, marginTop: 4 }}>Gain potentiel : $875</div>
            </div>

            <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 10 }}>Jetons</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, marginBottom: 18 }}>
              <YLChip value={5} color="red" size={42}/>
              <YLChip value={25} color="gold" size={42}/>
              <YLChip value={100} color="jade" size={42}/>
              <YLChip value={500} color="blue" size={42}/>
              <YLChip value={1000} color="black" size={42}/>
            </div>

            <div style={{ flex: 1 }}/>

            <YLButton kind="red" size="lg" style={{ justifyContent: 'center', marginBottom: 8 }}>
              Tourner · 旋转
            </YLButton>
            <YLButton kind="ghost" size="sm" style={{ justifyContent: 'center' }}>Effacer mises</YLButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------- BLACKJACK -------------- */
function BlackjackScreen() {
  const Card = ({ suit, rank, flipped, color }) => (
    <div style={{
      width: 78, height: 110, borderRadius: 6,
      background: flipped ? 'linear-gradient(135deg, #4a1417, #1a0a0b)' : 'linear-gradient(180deg, #efe6d2, #d4c396)',
      border: '1px solid #8a6a33',
      boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      padding: 6, position: 'relative',
      color: color === 'red' ? '#c8332c' : '#1a0a0b',
    }}>
      {flipped ? (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <YLSeal text="龙" size={38} rotate={0}/>
        </div>
      ) : <>
        <div style={{ fontSize: 14, fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, lineHeight: 1 }}>
          {rank}<div style={{ fontSize: 12 }}>{suit}</div>
        </div>
        <div style={{ textAlign: 'center', fontSize: 30, fontFamily: "'Noto Serif SC', serif" }}>{['K','Q','J'].includes(rank) ? {K:'王',Q:'后',J:'士'}[rank] : rank}</div>
        <div style={{ alignSelf: 'flex-end', fontSize: 14, fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, lineHeight: 1, transform: 'rotate(180deg)' }}>
          {rank}<div style={{ fontSize: 12 }}>{suit}</div>
        </div>
      </>}
    </div>
  );
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="casino" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <YLTopbar title="Blackjack" zh="廿一点"
          right={<YLBalance chips={1240} dollars={580} size="sm"/>}/>

        <div style={{ flex: 1, background: 'radial-gradient(ellipse at center, #2a5a47 0%, #1a3a2c 60%, #0b0706 100%)', padding: '28px 40px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
          {/* table felt border */}
          <div style={{ position: 'absolute', inset: 20, border: '2px solid rgba(212,162,76,0.3)', borderRadius: 16, pointerEvents: 'none' }}/>

          {/* dealer */}
          <div style={{ textAlign: 'center', flex: 1, paddingTop: 20 }}>
            <div className="yl-caps" style={{ color: '#d4a24c', marginBottom: 10 }}>Croupier · <span className="yl-zh">庄家</span></div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 6 }}>
              <Card suit="♠" rank="K" color="black"/>
              <Card flipped/>
            </div>
            <div style={{ display: 'inline-block', padding: '4px 12px', background: 'rgba(11,7,6,0.7)', border: '1px solid rgba(212,162,76,0.3)', color: '#f0c674', fontFamily: "'JetBrains Mono'", fontSize: 14 }}>10 + ?</div>
          </div>

          {/* center arc text */}
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div className="yl-display" style={{ color: '#d4a24c', fontSize: 16, fontStyle: 'italic' }}>Blackjack paye 3 pour 2 · 黑杰克 · Croupier tire à 16, reste à 17</div>
          </div>

          {/* player */}
          <div style={{ textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 8 }}>
              <Card suit="♥" rank="A" color="red"/>
              <Card suit="♠" rank="10" color="black"/>
            </div>
            <div style={{ display: 'inline-block', margin: '0 auto', padding: '6px 16px', background: '#d4a24c', color: '#1a0a0b', fontFamily: "'JetBrains Mono'", fontSize: 16, fontWeight: 700, borderRadius: 2, boxShadow: '0 0 20px rgba(240,198,116,0.4)' }}>
              BLACKJACK · 21
            </div>
            <div className="yl-caps" style={{ color: '#d4a24c', marginTop: 10 }}>Toi · <span className="yl-zh">你</span></div>
          </div>

          {/* chip stack & actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '20px 10px 0' }}>
            <div>
              <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>Mise</div>
              <div style={{ display: 'flex', gap: 4 }}>
                <YLChip value={100} color="jade" size={48}/>
                <YLChip value={25} color="gold" size={48}/>
              </div>
              <div className="yl-mono" style={{ color: '#f0c674', fontSize: 18, marginTop: 6 }}>$125</div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <YLButton kind="red" size="lg">Tirer · 要</YLButton>
              <YLButton kind="gold" size="lg">Rester · 停</YLButton>
              <YLButton kind="ink" size="lg">Doubler · ×2</YLButton>
              <YLButton kind="ghost" size="lg">Séparer</YLButton>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Gain</div>
              <div className="yl-display yl-mono" style={{ fontSize: 32, color: '#6dbf9a', fontWeight: 500, textShadow: '0 0 16px rgba(109,191,154,0.5)' }}>+$187</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------- PLINKO -------------- */
function PlinkoScreen() {
  const rows = 12;
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="casino" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <YLTopbar title="Plinko" zh="弹珠" right={<YLBalance chips={1240} dollars={580} size="sm"/>}/>

        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 280px' }}>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'radial-gradient(ellipse at center top, rgba(200,51,44,0.15), transparent 50%)', justifyContent: 'space-between' }}>
            {/* drop top */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#f0c674', boxShadow: '0 0 12px rgba(240,198,116,0.8)' }}/>
              <div className="yl-caps" style={{ color: '#d4a24c' }}>Laisse tomber <span className="yl-zh" style={{ marginLeft: 6 }}>下落</span></div>
            </div>

            {/* pegs */}
            <svg width="380" height="340" viewBox="0 0 380 340">
              {Array.from({length: rows}).map((_, r) => (
                Array.from({length: r + 3}).map((_, c) => {
                  const x = 190 + (c - (r+2)/2) * 28;
                  const y = 20 + r * 24;
                  return <circle key={`${r}-${c}`} cx={x} cy={y} r="3" fill="#d4a24c"/>;
                })
              ))}
              {/* ball trail */}
              <circle cx="190" cy="10" r="5" fill="#f0c674" opacity="0.3"/>
              <circle cx="198" cy="60" r="5" fill="#f0c674" opacity="0.5"/>
              <circle cx="210" cy="130" r="5" fill="#f0c674" opacity="0.7"/>
              <circle cx="225" cy="210" r="6" fill="#f0c674" style={{ filter: 'drop-shadow(0 0 4px rgba(240,198,116,0.8))' }}/>
            </svg>

            {/* multipliers */}
            <div style={{ display: 'flex', gap: 2, width: '100%', maxWidth: 400 }}>
              {[110, 41, 10, 5, 2, 1.5, 1, 0.5, 1, 1.5, 2, 5, 10, 41, 110].map((m, i) => {
                const active = i === 9;
                const hot = m >= 10;
                return (
                  <div key={i} style={{
                    flex: 1, padding: '8px 2px', textAlign: 'center',
                    background: active ? 'linear-gradient(180deg, #f0c674, #a87b2d)' : hot ? 'linear-gradient(180deg, #c8332c, #6b1a1e)' : 'linear-gradient(180deg, #2b1214, #1a0a0b)',
                    border: `1px solid ${active ? '#f0c674' : hot ? '#c8332c' : 'rgba(212,162,76,0.25)'}`,
                    color: active || hot ? '#fff' : '#bfae84',
                    fontFamily: "'JetBrains Mono'", fontSize: 10, fontWeight: 600,
                    boxShadow: active ? '0 0 16px rgba(240,198,116,0.6)' : 'none',
                  }}>×{m}</div>
                );
              })}
            </div>
          </div>

          <div style={{ borderLeft: '1px solid rgba(212,162,76,0.2)', padding: 20, background: 'rgba(11,7,6,0.6)', display: 'flex', flexDirection: 'column' }}>
            <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 10 }}>Mise</div>
            <div style={{ display: 'flex', background: 'rgba(43,18,20,0.8)', border: '1px solid rgba(212,162,76,0.3)', marginBottom: 14 }}>
              <button style={{ padding: '10px 14px', background: 'transparent', color: '#d4a24c', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>−</button>
              <div style={{ flex: 1, padding: 10, textAlign: 'center', color: '#f0c674', fontFamily: "'JetBrains Mono'", fontSize: 18 }}>$10</div>
              <button style={{ padding: '10px 14px', background: 'transparent', color: '#d4a24c', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>+</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 4, marginBottom: 16 }}>
              {['½','×2','Min','Max'].map((b) => (
                <button key={b} style={{ padding: '6px 0', background: 'transparent', border: '1px solid rgba(212,162,76,0.3)', color: '#bfae84', fontSize: 11, cursor: 'pointer', fontFamily: 'inherit' }} className="yl-caps">{b}</button>
              ))}
            </div>

            <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>Risque</div>
            <YLTabs items={['Bas', 'Moyen', 'Haut']} active="Moyen"/>

            <div style={{ marginTop: 16 }}>
              <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>Lignes</div>
              <YLTabs items={['8','12','16']} active="12"/>
            </div>

            <div style={{ flex: 1 }}/>

            <div style={{ padding: 12, background: 'rgba(43,18,20,0.6)', border: '1px solid rgba(212,162,76,0.2)', marginBottom: 10 }}>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Dernier gain</div>
              <div className="yl-mono" style={{ color: '#6dbf9a', fontSize: 18, marginTop: 4 }}>+$15.00 · ×1.5</div>
            </div>

            <YLButton kind="red" size="lg" style={{ justifyContent: 'center' }}>Tomber · 下落</YLButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------- SLOTS -------------- */
function SlotsScreen() {
  const symbols = ['龙', '凤', '福', '财', '运', '7', '福'];
  const reel = (i) => (
    <div key={i} style={{
      flex: 1, background: 'linear-gradient(180deg, #efe6d2 0%, #d4c396 50%, #efe6d2 100%)',
      border: '2px solid #8a6a33', borderRadius: 4,
      boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.3), inset 0 -4px 8px rgba(0,0,0,0.3), 0 4px 12px rgba(0,0,0,0.4)',
      padding: 10, display: 'flex', flexDirection: 'column', gap: 8, minHeight: 280,
    }}>
      {Array.from({length: 3}).map((_, r) => {
        const sym = symbols[(i*3 + r) % symbols.length];
        const center = r === 1;
        const color = sym === '7' ? '#c8332c' : center ? '#c8332c' : '#3a2410';
        return (
          <div key={r} style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: sym === '7' ? "'Cormorant Garamond', serif" : "'Noto Serif SC', serif",
            fontSize: sym === '7' ? 48 : 56, color,
            background: center ? 'rgba(212,162,76,0.15)' : 'transparent',
            border: center ? '1.5px dashed #d4a24c' : '1.5px dashed transparent',
            fontWeight: 700, borderRadius: 2,
          }}>{sym}</div>
        );
      })}
    </div>
  );

  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="casino" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <YLTopbar title="Machines" zh="老虎机" right={<YLBalance chips={1240} dollars={580} size="sm"/>}/>

        <div style={{ flex: 1, background: 'radial-gradient(ellipse at center top, rgba(200,51,44,0.2), rgba(26,10,11,1) 70%)', padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 20, left: 20 }}><YLLantern size={44} label="福"/></div>
          <div style={{ position: 'absolute', top: 20, right: 20 }}><YLLantern size={44} label="运"/></div>

          {/* jackpot banner */}
          <div style={{ padding: '10px 28px', background: 'linear-gradient(180deg, #f0c674, #a87b2d)', borderRadius: 2, border: '2px solid #5a4420', boxShadow: '0 4px 16px rgba(0,0,0,0.5)', marginBottom: 20, textAlign: 'center' }}>
            <div className="yl-caps" style={{ color: '#1a0a0b', fontSize: 10 }}>JACKPOT · 大奖</div>
            <div className="yl-mono" style={{ color: '#1a0a0b', fontSize: 28, fontWeight: 700, textShadow: '0 1px 0 rgba(255,255,255,0.5)' }}>$12,480</div>
          </div>

          {/* reels frame */}
          <div style={{
            padding: 14, background: 'linear-gradient(180deg, #6b1a1e 0%, #4a1417 50%, #6b1a1e 100%)',
            border: '3px solid #d4a24c', borderRadius: 8,
            boxShadow: '0 10px 40px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.1)',
            position: 'relative',
          }}>
            <div style={{ position: 'absolute', top: -16, left: '50%', transform: 'translateX(-50%)', padding: '2px 14px', background: '#d4a24c', color: '#1a0a0b', fontSize: 10 }} className="yl-caps">玉龙 · Dragon de Jade</div>
            <div style={{ display: 'flex', gap: 10, width: 520, height: 300 }}>
              {[0,1,2,3,4].map(reel)}
            </div>
          </div>

          {/* win line */}
          <div style={{ marginTop: 14, padding: '6px 16px', background: 'rgba(200,51,44,0.15)', border: '1px solid #c8332c', color: '#f4ead3', fontSize: 13 }}>
            <span className="yl-zh" style={{ color: '#f0c674', marginRight: 8 }}>福福福</span> Triple Fortune · <span className="yl-mono" style={{ color: '#6dbf9a' }}>+$240</span>
          </div>

          {/* controls */}
          <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ padding: '8px 16px', background: 'rgba(11,7,6,0.7)', border: '1px solid rgba(212,162,76,0.3)' }}>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Mise</div>
              <div className="yl-mono" style={{ color: '#f0c674', fontSize: 18 }}>$5</div>
            </div>
            <div style={{ padding: '8px 16px', background: 'rgba(11,7,6,0.7)', border: '1px solid rgba(212,162,76,0.3)' }}>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Lignes</div>
              <div className="yl-mono" style={{ color: '#f0c674', fontSize: 18 }}>20</div>
            </div>
            <button style={{
              width: 96, height: 96, borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 30%, #f0c674, #d4a24c 50%, #8a6a33)',
              border: '3px solid #5a4420',
              boxShadow: '0 6px 16px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.4)',
              color: '#1a0a0b', fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: 16,
              cursor: 'pointer',
            }}>
              TOURNER<br/><span style={{ fontFamily: "'Noto Serif SC'", fontSize: 14 }}>旋转</span>
            </button>
            <div style={{ padding: '8px 16px', background: 'rgba(11,7,6,0.7)', border: '1px solid rgba(212,162,76,0.3)' }}>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Gain</div>
              <div className="yl-mono" style={{ color: '#6dbf9a', fontSize: 18 }}>+$240</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------- STATS -------------- */
function StatsScreen() {
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="stats" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'auto' }}>
        <YLTopbar title="Statistiques" zh="统计" subtitle="Apprentissage & économie · 30 derniers jours"
          right={<YLTabs items={['7j','30j','90j','Tout']} active="30j"/>}/>

        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <YLStat label="Cartes étudiées" value="1,284" accent="gold" icon={<YLIcons.Book s={11}/>}/>
            <YLStat label="Précision ∅" value="87" suffix="%" accent="jade" icon={<YLIcons.Check s={11}/>}/>
            <YLStat label="Chips gagnés" value="+4,820" accent="gold" icon={<YLIcons.Sparkle s={11}/>}/>
            <YLStat label="Dollars P&L" value="+$145" accent="jade" icon={<YLIcons.Chart s={11}/>}/>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
            {/* line chart */}
            <div style={{ padding: 20, background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))', border: '1px solid rgba(212,162,76,0.18)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
                <div>
                  <div className="yl-caps" style={{ color: '#8a7953' }}>Apprentissage vs Économie</div>
                  <h3 className="yl-display" style={{ fontSize: 20, color: '#f4ead3', margin: '4px 0 0', fontWeight: 500 }}>Évolution <span className="yl-zh" style={{ color: '#8a7953', fontSize: 14 }}>趋势</span></h3>
                </div>
                <div style={{ display: 'flex', gap: 14, fontSize: 11 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#f0c674' }}><div style={{ width: 10, height: 2, background: '#f0c674' }}/> Chips</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#6dbf9a' }}><div style={{ width: 10, height: 2, background: '#6dbf9a' }}/> Dollars</div>
                </div>
              </div>
              <svg width="100%" height="220" viewBox="0 0 600 220" preserveAspectRatio="none">
                {[0,1,2,3].map(i => <line key={i} x1="0" y1={40 + i*50} x2="600" y2={40 + i*50} stroke="rgba(212,162,76,0.08)" strokeWidth="1"/>)}
                <path d="M 0 180 L 50 170 L 100 150 L 150 155 L 200 130 L 250 120 L 300 100 L 350 90 L 400 70 L 450 65 L 500 50 L 550 40 L 600 35" fill="none" stroke="#f0c674" strokeWidth="2" strokeLinecap="round"/>
                <path d="M 0 180 L 50 170 L 100 150 L 150 155 L 200 130 L 250 120 L 300 100 L 350 90 L 400 70 L 450 65 L 500 50 L 550 40 L 600 35 L 600 220 L 0 220 Z" fill="url(#goldFade)"/>
                <defs><linearGradient id="goldFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0c674" stopOpacity="0.2"/><stop offset="1" stopColor="#f0c674" stopOpacity="0"/></linearGradient></defs>
                <path d="M 0 190 L 50 195 L 100 185 L 150 200 L 200 175 L 250 190 L 300 160 L 350 170 L 400 140 L 450 150 L 500 120 L 550 130 L 600 110" fill="none" stroke="#6dbf9a" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3"/>
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#5c4e33', fontSize: 10, marginTop: 8 }} className="yl-mono">
                <span>1 avr</span><span>8</span><span>15</span><span>22</span><span>29 avr</span>
              </div>
            </div>

            {/* pie breakdown */}
            <div style={{ padding: 20, background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))', border: '1px solid rgba(212,162,76,0.18)' }}>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Répartition casino</div>
              <h3 className="yl-display" style={{ fontSize: 20, color: '#f4ead3', margin: '4px 0 16px', fontWeight: 500 }}>Par jeu <span className="yl-zh" style={{ color: '#8a7953', fontSize: 14 }}>游戏</span></h3>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
                <svg width="160" height="160" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r="60" fill="none" stroke="#c8332c" strokeWidth="28" strokeDasharray="120 380" strokeDashoffset="0" transform="rotate(-90 80 80)"/>
                  <circle cx="80" cy="80" r="60" fill="none" stroke="#d4a24c" strokeWidth="28" strokeDasharray="90 380" strokeDashoffset="-120" transform="rotate(-90 80 80)"/>
                  <circle cx="80" cy="80" r="60" fill="none" stroke="#4a9d7c" strokeWidth="28" strokeDasharray="70 380" strokeDashoffset="-210" transform="rotate(-90 80 80)"/>
                  <circle cx="80" cy="80" r="60" fill="none" stroke="#4a8db8" strokeWidth="28" strokeDasharray="97 380" strokeDashoffset="-280" transform="rotate(-90 80 80)"/>
                  <text x="80" y="74" textAnchor="middle" fill="#8a7953" fontSize="10" fontFamily="Inter">parties</text>
                  <text x="80" y="92" textAnchor="middle" fill="#f0c674" fontSize="22" fontFamily="'Cormorant Garamond', serif" fontWeight="600">142</text>
                </svg>
              </div>
              {[
                { n: 'Roulette', v: 32, col: '#c8332c' },
                { n: 'Machines', v: 24, col: '#d4a24c' },
                { n: 'Blackjack', v: 18, col: '#4a9d7c' },
                { n: 'Plinko', v: 26, col: '#4a8db8' },
              ].map((g, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: i<3 ? '1px solid rgba(212,162,76,0.08)' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, background: g.col }}/>
                    <span style={{ color: '#bfae84', fontSize: 12 }}>{g.n}</span>
                  </div>
                  <span className="yl-mono" style={{ color: '#f4ead3', fontSize: 12 }}>{g.v}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* streak calendar */}
          <div style={{ padding: 20, background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))', border: '1px solid rgba(212,162,76,0.18)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
              <div>
                <div className="yl-caps" style={{ color: '#8a7953' }}>Série d'apprentissage</div>
                <h3 className="yl-display" style={{ fontSize: 20, color: '#f4ead3', margin: '4px 0 0', fontWeight: 500 }}>Calendrier <span className="yl-zh" style={{ color: '#8a7953', fontSize: 14 }}>日历</span></h3>
              </div>
              <div className="yl-mono" style={{ color: '#c8332c', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
                <YLIcons.Flame s={12}/> 12 jours
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(30, 1fr)', gap: 4 }}>
              {Array.from({length: 30}).map((_, i) => {
                const v = [0.9, 0.7, 0.4, 0.8, 1, 0.6, 0.3, 0, 0.5, 0.7, 0.9, 0.4, 0.6, 0.8, 1, 0.7, 0.5, 0.8, 0.9, 1, 0.6, 0.7, 0.9, 1, 0.8, 0.9, 1, 1, 0.7, 0.4][i];
                const col = v === 0 ? 'rgba(11,7,6,0.6)' : `rgba(240,198,116,${0.15 + v*0.75})`;
                return <div key={i} style={{ aspectRatio: '1', background: col, border: '1px solid rgba(212,162,76,0.1)', borderRadius: 2 }}/>;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CasinoHubScreen, RouletteScreen, BlackjackScreen, PlinkoScreen, SlotsScreen, StatsScreen });
