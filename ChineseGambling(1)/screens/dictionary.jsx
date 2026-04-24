/* Dictionary, Add Word, Categories screens */

function DictionaryScreen() {
  const words = [
    { zh: '繁荣', py: 'fánróng', t: [2,2], fr: 'la prospérité', cat: 'HSK 5', seen: 42, acc: 89 },
    { zh: '运气', py: 'yùnqi', t: [4,0], fr: 'la chance', cat: 'Casino', seen: 28, acc: 94 },
    { zh: '赌博', py: 'dǔbó', t: [3,2], fr: 'jouer, parier', cat: 'Casino', seen: 35, acc: 72 },
    { zh: '骰子', py: 'shǎizi', t: [3,0], fr: 'les dés', cat: 'Casino', seen: 18, acc: 85 },
    { zh: '富有', py: 'fùyǒu', t: [4,3], fr: 'riche, fortuné', cat: 'HSK 4', seen: 52, acc: 68 },
    { zh: '财富', py: 'cáifù', t: [2,4], fr: 'la fortune', cat: 'HSK 5', seen: 30, acc: 80 },
    { zh: '幸运', py: 'xìngyùn', t: [4,4], fr: 'chanceux', cat: 'HSK 4', seen: 45, acc: 91 },
    { zh: '赢', py: 'yíng', t: [2], fr: 'gagner', cat: 'Casino', seen: 60, acc: 95 },
    { zh: '输', py: 'shū', t: [1], fr: 'perdre', cat: 'Casino', seen: 58, acc: 88 },
  ];
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="dictionary" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        <YLTopbar title="Dictionnaire" zh="词典" subtitle="1 284 mots · 8 catégories"
          right={<YLButton kind="gold" size="sm" icon={<YLIcons.Plus s={12}/>}>Nouveau mot</YLButton>}/>

        <div style={{ padding: '18px 28px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#8a7953' }}><YLIcons.Search s={14}/></div>
            <input placeholder="Chercher 中文, pinyin ou français..." style={{
              width: '100%', padding: '10px 14px 10px 38px',
              background: 'rgba(11,7,6,0.8)', border: '1px solid rgba(212,162,76,0.25)',
              color: '#f4ead3', fontSize: 13, borderRadius: 2, fontFamily: 'inherit', outline: 'none',
            }}/>
          </div>
          <YLTabs items={['Tous', 'HSK', 'Casino', 'Dus']} active="Tous"/>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '0 28px 28px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr 120px 100px 100px 40px', padding: '10px 16px', borderBottom: '1px solid rgba(212,162,76,0.2)', color: '#8a7953' }} className="yl-caps">
            <span>Chinois</span><span>Français · Pinyin</span><span>Catégorie</span><span>Vues</span><span>Précision</span><span/>
          </div>
          {words.map((w, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '90px 1fr 120px 100px 100px 40px',
              padding: '14px 16px', borderBottom: '1px solid rgba(212,162,76,0.08)',
              alignItems: 'center', cursor: 'pointer',
            }}>
              <div className="yl-zh" style={{ fontSize: 24, color: '#f0c674' }}>{w.zh}</div>
              <div>
                <div style={{ color: '#f4ead3', fontSize: 14 }}>{w.fr}</div>
                <div style={{ fontSize: 11, marginTop: 2 }}><YLPinyin text={w.py} tone={w.t[0]}/></div>
              </div>
              <div style={{
                fontSize: 10, color: w.cat === 'Casino' ? '#c8332c' : '#d4a24c',
                border: `1px solid ${w.cat === 'Casino' ? 'rgba(200,51,44,0.3)' : 'rgba(212,162,76,0.3)'}`,
                padding: '3px 8px', display: 'inline-block', width: 'fit-content', borderRadius: 2,
              }} className="yl-caps">{w.cat}</div>
              <div className="yl-mono" style={{ color: '#bfae84', fontSize: 12 }}>{w.seen}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <YLProgress value={w.acc/100}/>
                <span className="yl-mono" style={{ fontSize: 10, color: '#8a7953', minWidth: 26 }}>{w.acc}%</span>
              </div>
              <div style={{ color: '#5c4e33' }}><YLIcons.Chevron s={12}/></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AddWordScreen() {
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="dictionary" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <YLTopbar title="Ajouter un mot" zh="添加" subtitle="Saisis en français, chinois ou pinyin"/>

        <div style={{ flex: 1, padding: 28, display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20, overflow: 'auto' }}>
          <YLFrame pad={24}>
            <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 20 }}>Nouveau mot</div>

            <Field label="Français" zh="法语" value="la prospérité" accent="#d4a24c"/>
            <Field label="Chinois" zh="中文" big value="繁荣" accent="#f0c674"/>
            <Field label="Pinyin" zh="拼音" value="fánróng" accent="#bfae84"/>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 4 }}>
              <div>
                <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>Catégorie</div>
                <button style={{ width: '100%', padding: '10px 12px', background: 'rgba(11,7,6,0.8)', border: '1px solid rgba(212,162,76,0.3)', color: '#f4ead3', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  HSK 5 <YLIcons.Chevron s={10}/>
                </button>
              </div>
              <div>
                <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>Classe</div>
                <button style={{ width: '100%', padding: '10px 12px', background: 'rgba(11,7,6,0.8)', border: '1px solid rgba(212,162,76,0.3)', color: '#f4ead3', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  Nom féminin <YLIcons.Chevron s={10}/>
                </button>
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 8 }}>Exemple</div>
              <textarea defaultValue="国家的繁荣依赖于教育。" style={{
                width: '100%', padding: '10px 12px', minHeight: 60,
                background: 'rgba(11,7,6,0.8)', border: '1px solid rgba(212,162,76,0.3)',
                color: '#f4ead3', fontSize: 15, fontFamily: "'Noto Serif SC', serif",
                resize: 'vertical', outline: 'none',
              }}/>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 20, justifyContent: 'flex-end' }}>
              <YLButton kind="ghost">Annuler</YLButton>
              <YLButton kind="gold" icon={<YLIcons.Check s={12}/>}>Enregistrer</YLButton>
            </div>
          </YLFrame>

          <div>
            <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 10 }}>Suggestions du dictionnaire</div>
            <div style={{ padding: 16, background: 'linear-gradient(180deg, rgba(43,18,20,0.6), rgba(26,10,11,0.8))', border: '1px solid rgba(212,162,76,0.18)' }}>
              {[
                { zh: '繁荣', py: 'fánróng', t: 2, fr: 'prospérité, florissant', sel: true },
                { zh: '繁华', py: 'fánhuá', t: 2, fr: 'animation, vie urbaine' },
                { zh: '昌盛', py: 'chāngshèng', t: 1, fr: 'prospère, florissant' },
                { zh: '兴旺', py: 'xīngwàng', t: 1, fr: 'prospérité, essor' },
              ].map((s, i) => (
                <div key={i} style={{
                  padding: '10px 12px', marginBottom: 6,
                  background: s.sel ? 'rgba(212,162,76,0.1)' : 'transparent',
                  border: s.sel ? '1px solid rgba(212,162,76,0.4)' : '1px solid transparent',
                  borderRadius: 2, cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'center',
                }}>
                  <div className="yl-zh" style={{ fontSize: 22, color: '#f0c674', minWidth: 54 }}>{s.zh}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: '#f4ead3' }}>{s.fr}</div>
                    <div style={{ fontSize: 11, marginTop: 1 }}><YLPinyin text={s.py} tone={s.t}/></div>
                  </div>
                  {s.sel && <YLIcons.Check s={14} style={{ color: '#6dbf9a' }}/>}
                </div>
              ))}
            </div>

            <div style={{ padding: 16, marginTop: 14, background: 'rgba(11,7,6,0.5)', border: '1px solid rgba(212,162,76,0.15)' }}>
              <div className="yl-caps" style={{ color: '#8a7953', marginBottom: 10 }}>Aperçu de la carte</div>
              <div style={{ padding: '20px 16px', background: 'linear-gradient(180deg, #efe6d2, #d4c396)', borderRadius: 2, textAlign: 'center', border: '2px solid #8a6a33', position: 'relative' }}>
                <div className="yl-zh" style={{ fontSize: 40, color: '#1a0f0a' }}>繁荣</div>
                <div style={{ fontSize: 13, marginTop: 6 }}><YLPinyin text="fánróng" tone={2}/></div>
                <div style={{ fontSize: 12, color: '#5a4420', marginTop: 4 }}>la prospérité</div>
                <div style={{ position: 'absolute', top: 6, right: 6 }}><YLSeal text="新" size={20} rotate={-5}/></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, zh, value, big, accent }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <div className="yl-caps" style={{ color: '#8a7953' }}>{label}</div>
        <div className="yl-zh" style={{ color: '#5c4e33', fontSize: 11 }}>{zh}</div>
      </div>
      <input defaultValue={value} style={{
        width: '100%', padding: big ? '14px 14px' : '10px 12px',
        background: 'rgba(11,7,6,0.8)', border: `1px solid ${accent}55`,
        color: accent, fontSize: big ? 28 : 14,
        fontFamily: big ? "'Noto Serif SC', serif" : 'inherit',
        borderRadius: 2, outline: 'none',
      }}/>
    </div>
  );
}

function CategoriesScreen() {
  const cats = [
    { n: 'HSK 3', z: '汉语三级', c: 120, d: 18, col: '#c8332c', ch: '三' },
    { n: 'HSK 4', z: '汉语四级', c: 180, d: 6, col: '#d97a2a', ch: '四' },
    { n: 'HSK 5', z: '汉语五级', c: 210, d: 12, col: '#d4a24c', ch: '五' },
    { n: 'Affaires', z: '商务', c: 85, d: 0, col: '#4a8db8', ch: '商' },
    { n: 'Casino', z: '赌场', c: 62, d: 4, col: '#c8332c', ch: '赌' },
    { n: 'Cuisine', z: '烹饪', c: 64, d: 0, col: '#4a9d7c', ch: '食' },
    { n: 'Voyage', z: '旅游', c: 42, d: 0, col: '#6dbf9a', ch: '游' },
    { n: 'Poésie', z: '诗歌', c: 28, d: 0, col: '#8a7953', ch: '诗' },
  ];
  return (
    <div className="yl-root yl-bg-velvet" style={{ width: '100%', height: '100%', display: 'flex' }}>
      <YLSidebar active="categories" chips={1240} dollars={580}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'auto' }}>
        <YLTopbar title="Catégories" zh="分类" subtitle="8 catégories · 991 mots au total"
          right={<YLButton kind="gold" size="sm" icon={<YLIcons.Plus s={12}/>}>Catégorie</YLButton>}/>

        <div style={{ padding: 28, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {cats.map((c, i) => (
            <div key={i} style={{
              padding: 18, background: 'linear-gradient(180deg, rgba(43,18,20,0.7), rgba(26,10,11,0.9))',
              border: '1px solid rgba(212,162,76,0.2)', borderLeft: `3px solid ${c.col}`,
              position: 'relative', borderRadius: 2, cursor: 'pointer',
            }}>
              <div className="yl-zh" style={{ position: 'absolute', top: 8, right: 12, fontSize: 40, color: `${c.col}22`, lineHeight: 1 }}>{c.ch}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <h3 className="yl-display" style={{ fontSize: 20, color: '#f4ead3', margin: 0, fontWeight: 500 }}>{c.n}</h3>
                <span className="yl-zh" style={{ color: '#8a7953', fontSize: 12 }}>{c.z}</span>
              </div>
              <div style={{ display: 'flex', gap: 18, marginTop: 14 }}>
                <div>
                  <div className="yl-display yl-mono" style={{ fontSize: 22, color: c.col, fontWeight: 500, lineHeight: 1 }}>{c.c}</div>
                  <div className="yl-caps" style={{ color: '#8a7953', marginTop: 4 }}>Mots</div>
                </div>
                {c.d > 0 && (
                  <div>
                    <div className="yl-display yl-mono" style={{ fontSize: 22, color: '#c8332c', fontWeight: 500, lineHeight: 1 }}>{c.d}</div>
                    <div className="yl-caps" style={{ color: '#8a7953', marginTop: 4 }}>Dus</div>
                  </div>
                )}
              </div>
              <div style={{ marginTop: 14 }}><YLProgress value={0.3 + i*0.08}/></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DictionaryScreen, AddWordScreen, CategoriesScreen });
