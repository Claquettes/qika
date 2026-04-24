/* ==========================================================
   DESIGN SYSTEM SHOWCASE CARDS
   ========================================================== */

function DSColorsCard() {
  const palette = [
    { name: 'Lacquer', v: '#1a0a0b', fg: '#f4ead3' },
    { name: 'Oxblood', v: '#4a1417', fg: '#f4ead3' },
    { name: 'Vermilion', v: '#c8332c', fg: '#f4ead3' },
    { name: 'Gold', v: '#d4a24c', fg: '#1a0a0b' },
    { name: 'Gold bright', v: '#f0c674', fg: '#1a0a0b' },
    { name: 'Jade', v: '#4a9d7c', fg: '#1a0a0b' },
    { name: 'Paper', v: '#efe6d2', fg: '#1a0a0b' },
    { name: 'Ink', v: '#0b0706', fg: '#f4ead3' },
  ];
  const rates = [
    { name: 'Again', v: '#c8332c', zh: '红' },
    { name: 'Hard', v: '#d97a2a', zh: '橙' },
    { name: 'Good', v: '#4a9d7c', zh: '绿' },
    { name: 'Easy', v: '#4a8db8', zh: '青' },
  ];
  return (
    <div className="yl-root yl-bg-lacquer" style={{ width: '100%', height: '100%', padding: 36, overflowY: 'auto' }}>
      <div style={{ marginBottom: 24 }}>
        <div className="yl-caps" style={{ color: '#8a7953' }}>01 · Palette</div>
        <h2 className="yl-display" style={{ fontSize: 32, color: '#f4ead3', margin: '4px 0 6px', fontWeight: 500 }}>
          Colors <span className="yl-zh" style={{ fontSize: 20, color: '#8a7953', marginLeft: 10 }}>色彩</span>
        </h2>
        <div style={{ color: '#8a7953', fontSize: 13 }}>Velvet lacquer base · gold foil accents · jade for wins · vermilion for action</div>
      </div>

      <div className="yl-gold-rule" style={{ marginBottom: 24 }}/>

      <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>Core palette</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 32 }}>
        {palette.map((c) => (
          <div key={c.name} style={{ border: '1px solid rgba(212,162,76,0.2)' }}>
            <div style={{ background: c.v, height: 80, display: 'flex', alignItems: 'flex-end', padding: 10, color: c.fg }}>
              <span className="yl-mono" style={{ fontSize: 10, opacity: 0.7 }}>{c.v}</span>
            </div>
            <div style={{ padding: '8px 10px', background: '#120607' }}>
              <div style={{ color: '#f4ead3', fontSize: 12 }}>{c.name}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>SRS rating colors</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 32 }}>
        {rates.map((c) => (
          <div key={c.name} style={{ background: c.v, padding: '14px 14px 12px', borderRadius: 2 }}>
            <div className="yl-zh" style={{ color: 'rgba(255,255,255,0.85)', fontSize: 26, fontWeight: 500 }}>{c.zh}</div>
            <div className="yl-caps" style={{ color: 'rgba(255,255,255,0.95)', marginTop: 6 }}>{c.name}</div>
            <div className="yl-mono" style={{ color: 'rgba(255,255,255,0.6)', fontSize: 10, marginTop: 2 }}>{c.v}</div>
          </div>
        ))}
      </div>

      <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>Pinyin tones (type)</div>
      <div style={{ display: 'flex', gap: 28, alignItems: 'baseline', padding: '20px 0', borderTop: '1px solid rgba(212,162,76,0.18)' }}>
        {[{ t: 1, py: 'mā', zh: '妈', label: 'High' }, { t: 2, py: 'má', zh: '麻', label: 'Rising' }, { t: 3, py: 'mǎ', zh: '马', label: 'Dip' }, { t: 4, py: 'mà', zh: '骂', label: 'Falling' }].map((x) => (
          <div key={x.t} style={{ textAlign: 'center' }}>
            <YLPinyin text={x.py} tone={x.t}/>
            <span style={{ fontSize: 24, marginLeft: 4 }}/>
            <div className="yl-zh" style={{ fontSize: 24, color: '#f4ead3', marginTop: 2 }}>{x.zh}</div>
            <div className="yl-caps" style={{ color: '#5c4e33', marginTop: 6, fontSize: 9 }}>T{x.t} · {x.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DSTypeCard() {
  return (
    <div className="yl-root yl-bg-lacquer" style={{ width: '100%', height: '100%', padding: 36, overflowY: 'auto' }}>
      <div className="yl-caps" style={{ color: '#8a7953' }}>02 · Typography</div>
      <h2 className="yl-display" style={{ fontSize: 32, color: '#f4ead3', margin: '4px 0 24px', fontWeight: 500 }}>
        Type system <span className="yl-zh" style={{ fontSize: 20, color: '#8a7953', marginLeft: 10 }}>字体</span>
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ borderLeft: '2px solid #d4a24c', paddingLeft: 18 }}>
          <div className="yl-caps" style={{ color: '#8a7953' }}>Display · Cormorant Garamond</div>
          <div className="yl-display" style={{ fontSize: 52, color: '#f4ead3', fontWeight: 500, lineHeight: 1.05 }}>La fortune sourit</div>
          <div style={{ color: '#8a7953', fontSize: 11, marginTop: 6 }}>500 · -0.01em · Used for page titles, card faces, stat values</div>
        </div>

        <div style={{ borderLeft: '2px solid #c8332c', paddingLeft: 18 }}>
          <div className="yl-caps" style={{ color: '#8a7953' }}>Chinese · Noto Serif SC</div>
          <div className="yl-zh" style={{ fontSize: 52, color: '#f0c674', fontWeight: 500, lineHeight: 1.05 }}>福财运</div>
          <div style={{ color: '#8a7953', fontSize: 11, marginTop: 6 }}>500–700 · Characters, seals, watermarks</div>
        </div>

        <div style={{ borderLeft: '2px solid #4a9d7c', paddingLeft: 18 }}>
          <div className="yl-caps" style={{ color: '#8a7953' }}>UI · Inter</div>
          <div style={{ fontSize: 16, color: '#f4ead3', fontWeight: 500 }}>Body, buttons, navigation, labels</div>
          <div style={{ fontSize: 14, color: '#bfae84', marginTop: 2 }}>Light-weight workhorse for interface copy in French.</div>
          <div style={{ color: '#8a7953', fontSize: 11, marginTop: 6 }}>400 / 500 / 600 · 12–16px</div>
        </div>

        <div style={{ borderLeft: '2px solid #4a8db8', paddingLeft: 18 }}>
          <div className="yl-caps" style={{ color: '#8a7953' }}>Mono · JetBrains Mono</div>
          <div className="yl-mono" style={{ fontSize: 28, color: '#f0c674' }}>1,240 · +27.5%</div>
          <div style={{ color: '#8a7953', fontSize: 11, marginTop: 6 }}>Numbers, balances, timers, stats — tabular</div>
        </div>

        <div style={{ marginTop: 10, padding: '16px 18px', background: 'rgba(11,7,6,0.6)', border: '1px solid rgba(212,162,76,0.18)', borderRadius: 2 }}>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 10 }}>Scale</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '6px 20px', fontSize: 13, color: '#bfae84' }}>
            <span className="yl-mono">10px</span><span className="yl-caps">Overline · labels</span>
            <span className="yl-mono">12px</span><span>Meta · secondary</span>
            <span className="yl-mono">14px</span><span>Body · default</span>
            <span className="yl-mono">18px</span><span>Lead · subtitle</span>
            <span className="yl-mono">24px</span><span>H3 · page title</span>
            <span className="yl-mono">32px</span><span>H2 · section</span>
            <span className="yl-mono">52px</span><span>Display · hero / card face</span>
            <span className="yl-mono">96px</span><span className="yl-zh">Character hero</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DSComponentsCard() {
  return (
    <div className="yl-root yl-bg-lacquer" style={{ width: '100%', height: '100%', padding: 36, overflowY: 'auto' }}>
      <div className="yl-caps" style={{ color: '#8a7953' }}>03 · Components</div>
      <h2 className="yl-display" style={{ fontSize: 32, color: '#f4ead3', margin: '4px 0 24px', fontWeight: 500 }}>
        Building blocks <span className="yl-zh" style={{ fontSize: 20, color: '#8a7953', marginLeft: 10 }}>组件</span>
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        <div>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>Buttons</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
            <YLButton kind="gold" size="md">Commencer</YLButton>
            <YLButton kind="red" size="md">Parier 100</YLButton>
            <YLButton kind="ink" size="md" icon={<YLIcons.Plus s={14}/>}>Ajouter</YLButton>
            <YLButton kind="ghost" size="md">Annuler</YLButton>
          </div>
        </div>

        <div>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>Currency</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <YLCoin size={36} character="财"/>
              <YLCoin size={36} character="福"/>
              <YLCoin size={36} character="运"/>
              <div style={{ color: '#bfae84', fontSize: 12, marginLeft: 4 }}>Chips</div>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <YLJade size={36}/><YLJade size={36}/>
              <div style={{ color: '#bfae84', fontSize: 12, marginLeft: 4 }}>Dollars</div>
            </div>
            <YLBalance chips={1240} dollars={580}/>
          </div>
        </div>

        <div>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>Casino chips</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <YLChip value={5} color="red"/>
            <YLChip value={25} color="gold"/>
            <YLChip value={100} color="jade"/>
            <YLChip value={500} color="blue"/>
            <YLChip value={1000} color="black"/>
          </div>
        </div>

        <div>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>Seals & motifs</div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <YLSeal text="福" size={44} rotate={-6}/>
            <YLSeal text="财" size={44} rotate={3}/>
            <YLSeal text="运" size={44} rotate={-2}/>
            <YLLantern size={38} label="福"/>
          </div>
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>Rating buttons (SRS)</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {[
              { k: '1', label: 'Again', zh: '红', c: '#c8332c' },
              { k: '2', label: 'Hard', zh: '橙', c: '#d97a2a' },
              { k: '3', label: 'Good', zh: '绿', c: '#4a9d7c' },
              { k: '4', label: 'Easy', zh: '青', c: '#4a8db8' },
            ].map((r) => (
              <button key={r.k} style={{
                padding: '12px 14px',
                background: `linear-gradient(180deg, ${r.c}, ${r.c}dd)`,
                border: '1px solid rgba(0,0,0,0.3)',
                borderRadius: 2,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.2), 0 2px 4px rgba(0,0,0,0.3)',
                color: '#fff', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span className="yl-caps" style={{ fontSize: 10 }}>{r.label}</span>
                  <span className="yl-mono" style={{ opacity: 0.7, fontSize: 11 }}>[{r.k}]</span>
                </div>
                <div className="yl-zh" style={{ fontSize: 22, marginTop: 4 }}>{r.zh}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>Stats</div>
          <YLStat label="Cartes vues" value="1,240" accent="gold" icon={<YLIcons.Book s={11}/>}/>
        </div>

        <div>
          <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 12 }}>Progress</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <YLProgress value={0.72}/>
            <YLProgress value={0.28}/>
            <YLProgress value={0.95} showGlow/>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DSColorsCard, DSTypeCard, DSComponentsCard });
