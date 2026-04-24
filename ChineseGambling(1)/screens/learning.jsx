/* ==========================================================
   LEARNING SCREENS — Welcome, Review, Dashboard,
   Dictionary, AddWord, Categories
   ========================================================== */

function WelcomeScreen() {
  return (
    <div className="yl-root yl-bg-lacquer" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      {/* watermark dragon */}
      <div style={{ position: 'absolute', top: '8%', left: '-5%', pointerEvents: 'none' }}>
        <YLDragon width={520} opacity={0.07}/>
      </div>
      <div style={{ position: 'absolute', bottom: '6%', right: '-4%', pointerEvents: 'none', transform: 'scaleX(-1)' }}>
        <YLDragon width={420} opacity={0.06}/>
      </div>
      {/* lanterns */}
      <div style={{ position: 'absolute', top: 30, left: 80, pointerEvents: 'none' }}><YLLantern size={44} label="福"/></div>
      <div style={{ position: 'absolute', top: 60, right: 90, pointerEvents: 'none' }}><YLLantern size={38} label="运"/></div>

      {/* top bar */}
      <div style={{ padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <YLSeal text="玉" size={36}/>
          <div>
            <div className="yl-display" style={{ color: '#f0c674', fontSize: 22, lineHeight: 1, fontWeight: 600 }}>YùLóng</div>
            <div className="yl-caps" style={{ color: '#8a7953', fontSize: 9, marginTop: 2 }}>玉龙 · Révise & Parie</div>
          </div>
        </div>
        <YLBalance chips={1240} dollars={580}/>
      </div>

      {/* hero */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px 40px', position: 'relative', zIndex: 2 }}>
        <div className="yl-zh" style={{ fontSize: 140, color: '#4a1417', lineHeight: 1, position: 'absolute', top: '14%', textShadow: '0 0 60px rgba(200,51,44,0.3)' }}>财</div>

        <div className="yl-caps" style={{ color: '#d4a24c', letterSpacing: '0.4em', marginBottom: 16, position: 'relative', zIndex: 2 }}>
          <span style={{ opacity: 0.5 }}>· · ·</span>&nbsp;&nbsp;Bienvenue&nbsp;&nbsp;<span style={{ opacity: 0.5 }}>· · ·</span>
        </div>

        <h1 className="yl-display" style={{ fontSize: 58, color: '#f4ead3', margin: '0 0 8px', fontWeight: 500, letterSpacing: '-0.015em', textAlign: 'center', lineHeight: 1.05, position: 'relative', zIndex: 2 }}>
          Apprends. Gagne.<br/>
          <span className="yl-foil">Double la mise.</span>
        </h1>

        <div style={{ color: '#bfae84', fontSize: 14, marginTop: 14, marginBottom: 38, maxWidth: 460, textAlign: 'center', position: 'relative', zIndex: 2 }}>
          Révise ton vocabulaire chinois, gagne des jetons à chaque bonne réponse,
          puis tente ta chance au casino impérial.
        </div>

        <div style={{ display: 'flex', gap: 14, position: 'relative', zIndex: 2 }}>
          <YLButton kind="gold" size="lg" icon={<YLIcons.Book s={14}/>}>Commencer la révision</YLButton>
          <YLButton kind="ghost" size="lg" icon={<YLIcons.Cards s={14}/>}>Visiter le casino</YLButton>
        </div>

        {/* today tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 48, width: '100%', maxWidth: 600, position: 'relative', zIndex: 2 }}>
          {[
            { k: 'À réviser', v: '24', zh: '今日', icon: YLIcons.Book, accent: '#f0c674' },
            { k: 'Série', v: '12', suf: 'j', zh: '连胜', icon: YLIcons.Flame, accent: '#c8332c' },
            { k: 'Jetons du jour', v: '+180', zh: '筹码', icon: YLIcons.Sparkle, accent: '#6dbf9a' },
          ].map((t, i) => (
            <div key={i} style={{
              padding: '16px 18px',
              background: 'linear-gradient(180deg, rgba(43,18,20,0.7), rgba(26,10,11,0.9))',
              border: '1px solid rgba(212,162,76,0.2)',
              borderRadius: 2, position: 'relative',
            }}>
              <div className="yl-zh" style={{ position: 'absolute', top: 8, right: 10, fontSize: 11, color: '#5c4e33' }}>{t.zh}</div>
              <div style={{ color: t.accent, marginBottom: 8 }}><t.icon s={13}/></div>
              <div className="yl-display yl-mono" style={{ fontSize: 28, color: t.accent, fontWeight: 500, lineHeight: 1 }}>
                {t.v}{t.suf && <span style={{ fontSize: 13, color: '#8a7953', marginLeft: 2 }}>{t.suf}</span>}
              </div>
              <div className="yl-caps" style={{ color: '#8a7953', marginTop: 6 }}>{t.k}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '18px 32px', borderTop: '1px solid rgba(212,162,76,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2, background: 'rgba(11,7,6,0.5)' }}>
        <div className="yl-caps" style={{ color: '#5c4e33' }}>Niv. 7 · 1 240 xp</div>
        <div style={{ flex: 1, maxWidth: 260, margin: '0 20px' }}><YLProgress value={0.64}/></div>
        <div className="yl-caps" style={{ color: '#5c4e33' }}>Prochain niv. : 260 xp</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ */
function ReviewScreen() {
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="review" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <YLTopbar
          title="Révision" zh="复习"
          subtitle="Session · 8 / 24 cartes"
          right={<div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div className="yl-caps" style={{ color: '#c8332c', display: 'flex', alignItems: 'center', gap: 6 }}>
              <YLIcons.Flame s={11}/> Série 12
            </div>
            <div style={{ width: 1, height: 16, background: 'rgba(212,162,76,0.2)' }}/>
            <div className="yl-caps" style={{ color: '#8a7953' }}>FR → 中</div>
          </div>}
        />

        <div style={{ padding: '10px 28px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ flex: 1 }}><YLProgress value={8/24}/></div>
          <div className="yl-mono" style={{ color: '#8a7953', fontSize: 11 }}>8/24</div>
        </div>

        {/* card area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 28, position: 'relative' }}>
          <div style={{ position: 'absolute', top: 40, right: 60, pointerEvents: 'none' }}><YLKoi width={100} opacity={0.1}/></div>
          <div style={{ position: 'absolute', bottom: 40, left: 60, pointerEvents: 'none', transform: 'scaleX(-1)' }}><YLKoi width={80} opacity={0.08}/></div>

          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 18 }}>Traduis en chinois</div>

          <div style={{
            width: 460, minHeight: 300,
            background: 'linear-gradient(180deg, #efe6d2 0%, #d4c396 100%)',
            borderRadius: 4, position: 'relative',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px #8a6a33, 0 0 0 6px #1a0a0b, 0 0 0 7px #d4a24c',
            padding: '40px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          }}>
            <div className="yl-corner tl" style={{ borderColor: '#5a4420', opacity: 0.8 }}/>
            <div className="yl-corner tr" style={{ borderColor: '#5a4420', opacity: 0.8 }}/>
            <div className="yl-corner bl" style={{ borderColor: '#5a4420', opacity: 0.8 }}/>
            <div className="yl-corner br" style={{ borderColor: '#5a4420', opacity: 0.8 }}/>

            <div className="yl-caps" style={{ color: '#8a6a33', marginBottom: 14 }}>Français</div>
            <div className="yl-display" style={{ fontSize: 48, color: '#1a0f0a', fontWeight: 500, lineHeight: 1.1, textAlign: 'center' }}>
              la prospérité
            </div>
            <div style={{ color: '#5a4420', fontSize: 13, fontStyle: 'italic', marginTop: 10 }}>féminin · nom</div>

            <div style={{ position: 'absolute', bottom: -18, right: -18 }}>
              <YLSeal text="复" size={42} rotate={-8}/>
            </div>
          </div>

          <button style={{
            marginTop: 22,
            background: 'transparent', border: '1px solid rgba(212,162,76,0.35)', color: '#d4a24c',
            padding: '10px 22px', borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit',
            display: 'flex', alignItems: 'center', gap: 10,
          }} className="yl-caps">
            <YLIcons.Eye s={12}/> Révéler la réponse <span className="yl-mono" style={{ opacity: 0.6 }}>[Espace]</span>
          </button>
        </div>

        {/* rating buttons */}
        <div style={{ padding: '20px 28px 24px', borderTop: '1px solid rgba(212,162,76,0.18)', background: 'rgba(11,7,6,0.5)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {[
              { k: '1', label: 'Encore', zh: '红', c: '#c8332c', next: '< 1m' },
              { k: '2', label: 'Difficile', zh: '橙', c: '#d97a2a', next: '6m' },
              { k: '3', label: 'Bien', zh: '绿', c: '#4a9d7c', next: '10m · +4' },
              { k: '4', label: 'Facile', zh: '青', c: '#4a8db8', next: '3j · +8' },
            ].map((r) => (
              <button key={r.k} style={{
                padding: '12px 14px',
                background: `linear-gradient(180deg, ${r.c}, ${r.c}cc)`,
                border: '1px solid rgba(0,0,0,0.3)',
                borderRadius: 2,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 6px rgba(0,0,0,0.35)',
                color: '#fff', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span className="yl-caps" style={{ fontSize: 10 }}>{r.label}</span>
                  <span className="yl-mono" style={{ opacity: 0.7, fontSize: 11 }}>[{r.k}]</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 4 }}>
                  <div className="yl-zh" style={{ fontSize: 22 }}>{r.zh}</div>
                  <div className="yl-mono" style={{ fontSize: 10, opacity: 0.8 }}>{r.next}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ */
function DashboardScreen() {
  const sessions = [
    { d: 'L', v: 0.4 }, { d: 'M', v: 0.6 }, { d: 'M', v: 0.7 }, { d: 'J', v: 0.3 },
    { d: 'V', v: 0.9 }, { d: 'S', v: 1.0 }, { d: 'D', v: 0.55 },
  ];
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="dashboard" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowY: 'auto' }}>
        <YLTopbar title="Tableau de bord" zh="仪表板" subtitle="Bienvenue, Yùlóng · lundi 24 avr."
          right={<YLButton kind="gold" size="sm" icon={<YLIcons.Book s={12}/>}>Réviser · 24</YLButton>}/>

        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* top stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <YLStat label="À réviser" value="24" suffix="cartes" accent="gold" icon={<YLIcons.Book s={11}/>}/>
            <YLStat label="Série" value="12" suffix="j" accent="red" icon={<YLIcons.Flame s={11}/>}/>
            <YLStat label="Précision" value="87" suffix="%" accent="jade" icon={<YLIcons.Check s={11}/>}/>
            <YLStat label="Jetons gagnés" value="+180" accent="gold" icon={<YLIcons.Sparkle s={11}/>}/>
          </div>

          {/* hero row: today session + weekly chart */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 16 }}>
            <YLFrame pad={20} style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', right: -20, top: -10, pointerEvents: 'none' }}><YLDragon width={260} opacity={0.06}/></div>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Aujourd'hui</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 4 }}>
                <h3 className="yl-display" style={{ fontSize: 28, color: '#f4ead3', fontWeight: 500, margin: 0 }}>Session du jour</h3>
                <span className="yl-zh" style={{ color: '#8a7953' }}>今日</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 18 }}>
                <div className="yl-display yl-mono" style={{ fontSize: 56, color: '#f0c674', lineHeight: 1, fontWeight: 500 }}>8<span style={{ color: '#5c4e33' }}>/24</span></div>
                <div style={{ flex: 1 }}>
                  <YLProgress value={8/24} showGlow/>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, color: '#8a7953', fontSize: 11 }}>
                    <span>33% complété</span>
                    <span>~12 min restantes</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
                <YLButton kind="gold" size="md" icon={<YLIcons.Arrow s={13}/>}>Reprendre la session</YLButton>
                <YLButton kind="ghost" size="md">Changer le sens</YLButton>
              </div>
            </YLFrame>

            <div style={{ padding: 20, background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))', border: '1px solid rgba(212,162,76,0.18)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div>
                  <div className="yl-caps" style={{ color: '#8a7953' }}>Cette semaine</div>
                  <h3 className="yl-display" style={{ fontSize: 20, color: '#f4ead3', fontWeight: 500, margin: '4px 0 0' }}>Activité</h3>
                </div>
                <div className="yl-mono" style={{ color: '#6dbf9a', fontSize: 12 }}>+27%</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 120, marginTop: 18 }}>
                {sessions.map((s, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <div style={{
                      width: '100%', height: `${s.v*100}%`,
                      background: s.v >= 0.9 ? 'linear-gradient(180deg, #f0c674, #a87b2d)' : 'linear-gradient(180deg, rgba(212,162,76,0.5), rgba(212,162,76,0.2))',
                      borderRadius: '2px 2px 0 0', minHeight: 4,
                    }}/>
                    <div className="yl-caps" style={{ color: s.v >= 0.9 ? '#f0c674' : '#5c4e33', fontSize: 9 }}>{s.d}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(212,162,76,0.15)', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#8a7953' }}>
                <span>142 cartes vues</span>
                <span className="yl-mono" style={{ color: '#bfae84' }}>ø 24/jour</span>
              </div>
            </div>
          </div>

          {/* recent cards + categories */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 16 }}>
            <div style={{ padding: 20, background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))', border: '1px solid rgba(212,162,76,0.18)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
                <div>
                  <div className="yl-caps" style={{ color: '#8a7953' }}>Récemment vues</div>
                  <h3 className="yl-display" style={{ fontSize: 20, color: '#f4ead3', fontWeight: 500, margin: '4px 0 0' }}>Derniers mots</h3>
                </div>
                <button className="yl-caps" style={{ background: 'none', border: 'none', color: '#d4a24c', cursor: 'pointer', fontFamily: 'inherit' }}>Voir tout →</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {[
                  { zh: '繁荣', py: 'fánróng', fr: 'la prospérité', t: [2,2], s: 'good' },
                  { zh: '运气', py: 'yùnqi', fr: 'la chance', t: [4,0], s: 'easy' },
                  { zh: '赌博', py: 'dǔbó', fr: 'jouer (parier)', t: [3,2], s: 'hard' },
                  { zh: '骰子', py: 'shǎizi', fr: 'les dés', t: [3,0], s: 'good' },
                  { zh: '富有', py: 'fùyǒu', fr: 'riche', t: [4,3], s: 'again' },
                ].map((w, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '70px 1fr auto auto', gap: 14, padding: '11px 0', borderBottom: i < 4 ? '1px solid rgba(212,162,76,0.1)' : 'none', alignItems: 'center' }}>
                    <div className="yl-zh" style={{ fontSize: 22, color: '#f0c674' }}>{w.zh}</div>
                    <div>
                      <div style={{ fontSize: 13, color: '#f4ead3' }}>{w.fr}</div>
                      <div style={{ fontSize: 11, color: '#8a7953' }}>
                        {w.py.split('').map((ch, j) => <YLPinyin key={j} text={ch} tone={w.t[0]}/>).slice(0,1)}
                        <YLPinyin text={w.py} tone={w.t[0]}/>
                      </div>
                    </div>
                    <div className="yl-caps" style={{ color: { good: '#6dbf9a', easy: '#4a8db8', hard: '#d97a2a', again: '#c8332c' }[w.s], fontSize: 9 }}>
                      {{ good: 'Bien', easy: 'Facile', hard: 'Difficile', again: 'Encore' }[w.s]}
                    </div>
                    <div className="yl-mono" style={{ color: '#5c4e33', fontSize: 11 }}>{['2m','5m','8m','12m','18m'][i]}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: 20, background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))', border: '1px solid rgba(212,162,76,0.18)' }}>
              <div className="yl-caps" style={{ color: '#8a7953' }}>Catégories</div>
              <h3 className="yl-display" style={{ fontSize: 20, color: '#f4ead3', fontWeight: 500, margin: '4px 0 14px' }}>À pratiquer</h3>
              {[
                { n: 'HSK 3', z: '汉语三级', c: 120, d: 18, col: '#c8332c' },
                { n: 'Affaires', z: '商务', c: 85, d: 6, col: '#d4a24c' },
                { n: 'Cuisine', z: '烹饪', c: 64, d: 0, col: '#4a9d7c' },
                { n: 'Voyage', z: '旅游', c: 42, d: 0, col: '#4a8db8' },
              ].map((cat, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderBottom: i < 3 ? '1px solid rgba(212,162,76,0.1)' : 'none' }}>
                  <div style={{ width: 3, height: 28, background: cat.col, borderRadius: 1 }}/>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                      <span style={{ color: '#f4ead3', fontSize: 13, fontWeight: 500 }}>{cat.n}</span>
                      <span className="yl-zh" style={{ color: '#5c4e33', fontSize: 11 }}>{cat.z}</span>
                    </div>
                    <div className="yl-mono" style={{ color: '#8a7953', fontSize: 10, marginTop: 2 }}>{cat.c} mots</div>
                  </div>
                  {cat.d > 0 && <div style={{ padding: '3px 7px', background: 'rgba(200,51,44,0.2)', color: '#c8332c', fontSize: 10, borderRadius: 2 }} className="yl-mono">{cat.d} dus</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { WelcomeScreen, ReviewScreen, DashboardScreen });
