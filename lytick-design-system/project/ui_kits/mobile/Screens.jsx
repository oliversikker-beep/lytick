// Lytick UI kit — screens.
// Each screen renders inside a flex column that fills the device viewport.
// Selecting a stock from any list pushes to <StockDetailScreen/>.

const SCREEN_WRAP = (t) => ({
  flex: 1, display: 'flex', flexDirection: 'column', background: t.bg,
  color: t.text, overflow: 'hidden',
});

const SCROLL = { flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '0 16px 24px' };

// ───────────────────────── Ticks (watchlist) ─────────────────────────
function TicksScreen({ t, onOpenStock }) {
  const [view, setView] = React.useState('mine');
  const [sort, setSort] = React.useState('default');
  const [showValue, setShowValue] = React.useState(false);
  const tickList = view === 'mine' ? LytickData.myTicks : Object.keys(LytickData.stocks);

  return (
    <div style={SCREEN_WRAP(t)}>
      <ScreenHeader t={t} title="Ticks" />
      <div style={{ padding: '14px 16px 8px', display: 'flex', gap: 10 }}>
        <FilterPill t={t} active={view === 'mine'} onClick={() => setView('mine')}>My ticks</FilterPill>
        <FilterPill t={t} variant="cyanOutline">+ List</FilterPill>
      </div>
      <div style={{ padding: '4px 16px 14px', display: 'flex', gap: 8, overflowX: 'auto' }}>
        {[['default','Default'],['az','A→Z'],['value','Value ↑↓'],['pct','% ↑↓']].map(([id,lab]) => (
          <FilterPill key={id} t={t} active={sort === id} onClick={() => setSort(id)}>{lab}</FilterPill>
        ))}
      </div>
      <div style={SCROLL}>
        <div onClick={() => setShowValue(v => !v)} style={{
          padding: '14px 18px', borderRadius: 18, border: `1px solid ${t.cardBorder}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 14, cursor: 'pointer',
        }}>
          <div style={{ fontWeight: 500, fontSize: 16, color: t.text }}>
            Portfolio value{showValue && <span style={{ marginLeft: 12, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{LytickFormat.usd(LytickData.portfolio.total)}</span>}
          </div>
          <div style={{ color: t.primary, fontSize: 13, fontWeight: 600 }}>
            {showValue ? 'Hide ▲' : 'Show ▼'}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {tickList.map(sym => {
            const s = LytickData.stocks[sym];
            const positive = s.change >= 0;
            return (
              <Card t={t} key={sym} onClick={() => onOpenStock(sym)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '16px 18px' }}>
                <Icon name="drag" size={16} color={t.textMuted} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 20, color: t.text, letterSpacing: '-0.01em' }}>{sym}</div>
                  <div style={{ color: t.textSecondary, fontSize: 14, marginTop: 2 }}>{s.name}</div>
                  <span style={{
                    display: 'inline-block', marginTop: 8,
                    background: t.pillMutedBg, color: t.textSecondary, fontSize: 11,
                    padding: '3px 8px', borderRadius: 6,
                  }}>{s.exchange}</span>
                </div>
                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: 20, color: t.text, fontVariantNumeric: 'tabular-nums', display: 'flex', alignItems: 'center', gap: 6 }}>
                    {s.price.toFixed(2)}<span style={{ width: 6, height: 6, borderRadius: 999, background: positive ? t.primary : t.danger, display: 'inline-block' }} />
                  </div>
                  <DeltaPill t={t} value={s.change} variant={positive ? 'cyan' : 'red'} />
                  <RatingBadge t={t} rating={s.rating} />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Portfolio ─────────────────────────
function PortfolioScreen({ t, onOpenStock }) {
  const [view, setView] = React.useState('all');
  const [chartMode, setChartMode] = React.useState('value'); // value | pl
  const [range, setRange] = React.useState('1M');
  const p = LytickData.portfolio;
  const series = chartMode === 'pl' ? LytickSeries.pl : LytickSeries.portfolio;
  const color = chartMode === 'pl' ? t.chartLineGreen : t.chartLine;

  return (
    <div style={SCREEN_WRAP(t)}>
      <ScreenHeader t={t} title="Portfolio" />
      <div style={{ padding: '14px 16px 8px', display: 'flex', gap: 10 }}>
        <FilterPill t={t} active={view === 'all'} onClick={() => setView('all')}>All</FilterPill>
        <FilterPill t={t} active={view === 'mine'} onClick={() => setView('mine')}>My ticks</FilterPill>
      </div>

      <div style={SCROLL}>
        <Card t={t} style={{ padding: 20, marginTop: 6 }}>
          <Label t={t}>Total portfolio value</Label>
          <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: '-0.01em', marginTop: 6, fontVariantNumeric: 'tabular-nums' }}>
            {LytickFormat.usd(p.total)}
          </div>
          <div style={{ marginTop: 6, fontSize: 14, fontWeight: 600, color: p.todayDelta >= 0 ? t.gain : t.danger, fontVariantNumeric: 'tabular-nums' }}>
            {LytickFormat.signedUsd(p.todayDelta)} ({LytickFormat.pct(p.todayPct, 0)}) <span style={{ color: t.textSecondary, fontWeight: 400, marginLeft: 4 }}>today</span>
          </div>
          <div style={{ height: 1, background: t.cardBorder, margin: '18px 0' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <Label t={t}>Unrealized</Label>
              <div style={{ fontWeight: 700, fontSize: 20, color: t.gain, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{LytickFormat.signedUsd(p.unrealized)}</div>
            </div>
            <div>
              <Label t={t}>Total return</Label>
              <div style={{ fontWeight: 700, fontSize: 20, color: t.gain, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{LytickFormat.signedUsd(p.totalReturn)}</div>
              <div style={{ color: t.gain, fontWeight: 600, fontSize: 13 }}>{LytickFormat.pct(p.totalReturnPct, 0)}</div>
            </div>
          </div>
        </Card>

        <Card t={t} style={{ marginTop: 16, padding: '16px 14px' }}>
          <SegmentedControl t={t} options={[{value:'value',label:'Total portfolio value'},{value:'pl',label:'P&L'}]} value={chartMode} onChange={setChartMode} />
          {chartMode === 'pl' && (
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              {['All','Realized','Unrealized'].map(o => (
                <button key={o} style={{
                  flex: 1, padding: '8px 0', borderRadius: 10, fontWeight: o === 'All' ? 700 : 500,
                  fontSize: 13, background: o === 'All' ? t.pillCyanBg : 'transparent',
                  color: o === 'All' ? t.primary : t.textSecondary, border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                }}>{o}</button>
              ))}
            </div>
          )}
          <div style={{ marginTop: 16 }}>
            <AreaChart t={t} data={series} color={color}
              xLabels={range === '3M'
                ? ['9 Feb','4 Mar','27 Mar','21 Apr','13 May']
                : ['13 Apr','20 Apr','28 Apr','5 May','12 May']} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 8px 6px', color: t.textSecondary, fontSize: 13 }}>
            {['1W','1M','3M','6M','1Y','5Y'].map(r => (
              <button key={r} onClick={() => setRange(r)} style={{
                background: r === range ? t.pillCyanBg : 'transparent',
                color:      r === range ? t.primary  : t.textSecondary,
                fontWeight: r === range ? 700 : 500,
                border: 'none', padding: '6px 14px', borderRadius: 8, cursor: 'pointer',
                fontFamily: 'inherit', fontSize: 13,
              }}>{r}</button>
            ))}
          </div>
        </Card>

        <SectionLabel t={t}>Holdings</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {LytickData.holdings.map(h => {
            const s = LytickData.stocks[h.sym];
            return (
              <Card t={t} key={h.sym} onClick={() => onOpenStock(h.sym)} style={{ padding: '18px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em' }}>{h.sym}</div>
                    <div style={{ color: t.textSecondary, fontSize: 13 }}>{s.name}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontSize: 20, fontVariantNumeric: 'tabular-nums' }}>{LytickFormat.usd(s.price * h.qty)}</div>
                    <div style={{ color: t.textSecondary, fontSize: 13 }}>{h.weight}%</div>
                  </div>
                </div>
                <div style={{ height: 4, background: t.cardBorder, borderRadius: 2, margin: '12px 0 14px', overflow: 'hidden' }}>
                  <div style={{ width: `${h.weight}%`, height: '100%', background: t.primary }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 8, alignItems: 'center' }}>
                  <div><Label t={t}>Holding</Label><div style={{ fontWeight: 700, fontSize: 14, marginTop: 2 }}>{h.qty} pcs.</div></div>
                  <div><Label t={t}>Price</Label><div style={{ fontWeight: 700, fontSize: 14, marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>{s.price.toFixed(2)} USD</div></div>
                  <div><Label t={t}>WAC</Label><div style={{ fontWeight: 700, fontSize: 14, marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>{h.wac.toFixed(2)} USD</div></div>
                  <Icon name="chevronRight" size={20} color={t.textMuted} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 8, marginTop: 12 }}>
                  <div><Label t={t}>Today</Label><div style={{ fontWeight: 700, fontSize: 14, marginTop: 2, color: h.today >= 0 ? t.gain : t.danger, fontVariantNumeric: 'tabular-nums' }}>{LytickFormat.signedUsd(h.today)}</div></div>
                  <div><Label t={t}>Unrealized</Label><div style={{ fontWeight: 700, fontSize: 14, marginTop: 2, color: t.gain, fontVariantNumeric: 'tabular-nums' }}>{LytickFormat.signedUsd(h.unrealized)} (+{h.unrealPct}%)</div></div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Discover (Explore) ─────────────────────────
function DiscoverScreen({ t, onOpenStock }) {
  const [market, setMarket] = React.useState('All');
  const [rating, setRating] = React.useState('All');
  const [tracked, setTracked] = React.useState(new Set(['AAPL','NVDA','TSLA']));
  const toggle = sym => setTracked(prev => {
    const next = new Set(prev);
    next.has(sym) ? next.delete(sym) : next.add(sym);
    return next;
  });
  const list = ['AAPL','MSFT','GOOGL','AMZN','NVDA','META','TSLA','NFLX','AMD'];
  const filtered = list.filter(sym => {
    const r = LytickData.stocks[sym].rating;
    if (rating === 'All') return true;
    if (rating === 'BUY') return r === 'BUY' || r === 'STRONG BUY';
    return r === rating;
  });

  return (
    <div style={SCREEN_WRAP(t)}>
      <ScreenHeader t={t} title="Discover" />
      <div style={{ padding: '14px 16px 12px' }}>
        <div style={{
          background: t.inputBg, borderRadius: 14, padding: '13px 16px',
          display: 'flex', alignItems: 'center', gap: 10, color: t.textSecondary, fontSize: 15,
        }}>
          <Icon name="search" size={18} color={t.textSecondary} />
          <span>Search symbol or name...</span>
        </div>
        <div style={{ color: t.textMuted, fontSize: 12, padding: '6px 4px 0' }}>
          Search by symbol, e.g. AAPL, NOVO-B.CO
        </div>
      </div>

      <div style={{ padding: '4px 16px 10px', display: 'flex', gap: 10, overflowX: 'auto' }}>
        {['All','Nasdaq US','S&P 500','Dow Jones','ETF'].map(m => (
          <FilterPill key={m} t={t} active={m === market} onClick={() => setMarket(m)}>{m}</FilterPill>
        ))}
      </div>

      <div style={{ padding: '4px 16px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Label t={t} style={{ fontSize: 11 }}>Rating:</Label>
        {['All','BUY','HOLD','SELL'].map(r => (
          <FilterPill key={r} t={t} active={r === rating} onClick={() => setRating(r)}>{r}</FilterPill>
        ))}
      </div>

      <div style={SCROLL}>
        <SectionLabel t={t}>Nasdaq US</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(sym => {
            const s = LytickData.stocks[sym];
            const isTracked = tracked.has(sym);
            return (
              <Card t={t} key={sym} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => onOpenStock(sym)}>
                  <div>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, fontSize: 20 }}>{sym}</span>
                      <RatingBadge t={t} rating={s.rating} />
                    </div>
                    <div style={{ color: t.textSecondary, fontSize: 14, marginTop: 4 }}>{s.name.split(',')[0].replace(' Inc.', '').replace(' Corporation','').replace(' Corp.','')}</div>
                  </div>
                </div>
                {isTracked ? (
                  <button onClick={() => toggle(sym)} style={{
                    background: 'transparent', color: t.danger, border: `1.5px solid ${t.danger}`,
                    borderRadius: 999, padding: '8px 16px', fontWeight: 700, fontSize: 14,
                    cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'inherit',
                  }}><Icon name="xCircle" size={16} color={t.danger} />Remove</button>
                ) : (
                  <button onClick={() => toggle(sym)} style={{
                    background: t.primary, color: '#0D1B2A', border: 'none',
                    borderRadius: 999, padding: '9px 18px', fontWeight: 700, fontSize: 14,
                    cursor: 'pointer', fontFamily: 'inherit',
                  }}>+ Add</button>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Settings ─────────────────────────
function SettingsScreen({ t, theme, onTheme, lang, onLang, currency, onCurrency }) {
  return (
    <div style={SCREEN_WRAP(t)}>
      <ScreenHeader t={t} title="Settings" />
      <div style={SCROLL}>
        <SectionLabel t={t}>Language</SectionLabel>
        <SegmentedControl t={t} value={lang} onChange={onLang} options={[
          { value: 'en', label: '🇺🇸 English' },
          { value: 'es', label: '🇪🇸 Español' },
          { value: 'da', label: '🇩🇰 Dansk' },
        ]} />

        <SectionLabel t={t}>Theme</SectionLabel>
        <SegmentedControl t={t} value={theme} onChange={onTheme} options={[
          { value: 'light', label: '☀️ Light' },
          { value: 'dark',  label: '🌙 Dark' },
          { value: 'auto',  label: '⚙️ Auto' },
        ]} />

        <SectionLabel t={t}>Currency</SectionLabel>
        <div style={{ color: t.textSecondary, fontSize: 14, padding: '0 4px 12px' }}>
          Portfolio value is converted to this currency.
        </div>
        <SegmentedControl t={t} value={currency} onChange={onCurrency} options={[
          { value: 'USD', label: '🇺🇸 USD' },
          { value: 'EUR', label: '🇪🇺 EUR' },
          { value: 'DKK', label: '🇩🇰 DKK' },
        ]} />

        <SectionLabel t={t}>Share &amp; Recommend</SectionLabel>
        <Card t={t} style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12, background: t.inputBg,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: t.primary,
          }}>
            <Icon name="share" size={22} color={t.primary} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Recommend Lytick to a friend</div>
            <div style={{ color: t.textSecondary, fontSize: 13, marginTop: 2 }}>Opens the share sheet</div>
          </div>
          <Icon name="chevronRight" size={20} color={t.primary} />
        </Card>

        <SectionLabel t={t}>Legal</SectionLabel>
        <Card t={t} style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12, background: t.inputBg,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="scale" size={22} color={t.textSecondary} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Disclaimer</div>
            <div style={{ color: t.textSecondary, fontSize: 13, marginTop: 2 }}>Read our full disclaimer</div>
          </div>
          <Icon name="chevronRight" size={20} color={t.primary} />
        </Card>

        <div style={{ padding: '40px 0 16px', textAlign: 'center' }}>
          <Wordmark t={t} height={48} />
          <div style={{ color: t.textSecondary, fontSize: 12, marginTop: 14 }}>
            Stock prices · Technical analysis · AI analysis
          </div>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────── Stock Detail ─────────────────────────
function StockDetailScreen({ t, symbol, onBack }) {
  const [tab, setTab] = React.useState('chart'); // chart | ai
  const [range, setRange] = React.useState('1M');
  const s = LytickData.stocks[symbol];

  if (tab === 'ai') {
    return <AIAnalysisScreen t={t} symbol={symbol} onBack={() => setTab('chart')} />;
  }

  return (
    <div style={SCREEN_WRAP(t)}>
      <div style={{
        padding: '14px 14px 14px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderBottom: `1px solid ${t.cardBorder}`,
      }}>
        <button onClick={onBack} style={{
          background: 'transparent', border: 'none', color: t.primary,
          padding: '4px 8px', display: 'flex', alignItems: 'center', gap: 4,
          fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
        }}>
          <Icon name="chevronLeft" size={22} color={t.primary} />Main
        </button>
        <Wordmark t={t} height={28} />
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button style={{
            background: 'transparent', border: `1px solid ${t.cardBorder}`, borderRadius: 10,
            padding: 8, cursor: 'pointer',
          }}><Icon name="clock" size={18} color={t.text} /></button>
          <button onClick={() => setTab('ai')} style={{
            background: 'transparent', border: `1.5px solid ${t.primary}`, borderRadius: 10,
            padding: '7px 11px', cursor: 'pointer', color: t.primary, fontWeight: 700, fontSize: 13,
            boxShadow: `0 0 14px ${t.primary}55`,
            fontFamily: 'inherit',
          }}>AI</button>
          <button style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
          }}><Icon name="starFill" size={22} color={t.primary} /></button>
        </div>
      </div>

      <div style={{ padding: '16px 20px 4px' }}>
        <div style={{ fontWeight: 700, fontSize: 26, letterSpacing: '-0.01em' }}>{symbol}</div>
        <div style={{ color: t.textSecondary, fontSize: 14, marginTop: 2 }}>{s.name}</div>
      </div>

      <div style={SCROLL}>
        <Card t={t} style={{ marginTop: 14, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ color: t.textSecondary, fontSize: 16 }}>{s.name}</div>
            <span style={{
              background: t.pillCyanBg, color: t.primary, fontSize: 13, padding: '4px 12px',
              borderRadius: 999, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6,
            }}><span style={{ width: 6, height: 6, borderRadius: 999, background: t.primary }} />Open</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 8 }}>
            <div style={{ fontWeight: 700, fontSize: 46, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{s.price.toFixed(2)}</div>
            <span style={{
              background: t.pillCyanBg, color: t.primary, fontWeight: 700, fontSize: 14,
              padding: '6px 12px', borderRadius: 999, fontVariantNumeric: 'tabular-nums',
            }}>+0.44 (+{s.change.toFixed(2)}%)</span>
          </div>
        </Card>

        <div style={{ padding: '24px 4px 12px', fontWeight: 700, fontSize: 18 }}>Stock Analysis</div>

        <Card t={t} style={{ padding: '16px 14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 6px 14px' }}>
            <Label t={t}>Price history</Label>
            <button style={{ background: t.inputBg, color: t.textSecondary, border: 'none', width: 32, height: 32, borderRadius: 999, cursor: 'pointer' }}>···</button>
          </div>
          <div style={{ display: 'flex', gap: 6, padding: '0 6px 12px', overflowX: 'auto' }}>
            {['1D','1W','1M','3M','6M','1Y','5Y'].map(r => (
              <button key={r} onClick={() => setRange(r)} style={{
                padding: '6px 12px', borderRadius: 8, fontWeight: r === range ? 700 : 500, fontSize: 13,
                background: r === range ? t.pillCyanBg : 'transparent',
                color: r === range ? t.primary : t.textSecondary,
                border: r === range ? `1.5px solid ${t.primary}` : `1px solid ${t.cardBorder}`,
                fontFamily: 'inherit', cursor: 'pointer',
              }}>{r}</button>
            ))}
          </div>
          <CandlestickChart t={t} />
        </Card>

        <Card t={t} style={{ marginTop: 14, padding: 0, overflow: 'hidden' }}>
          {[
            ['Trend',        '+6.1%',  t.gain,   'Uptrend (+6.1%)'],
            ['Momentum',     null,     t.gain,   'Accelerating'],
            ['Period change',null,     t.gain,   '+13.9%'],
            ['Period high',  null,     t.text,   '295.24 (0.0%)'],
            ['Period low',   null,     t.gain,   '258.83 (+14.1%)'],
          ].map(([k, _v, color, txt], i, arr) => (
            <div key={k} style={{
              display: 'flex', justifyContent: 'space-between', padding: '16px 20px',
              borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${t.cardBorder}`,
            }}>
              <div style={{ color: t.textSecondary, fontSize: 15 }}>{k}</div>
              <div style={{ color, fontWeight: 700, fontSize: 15, fontVariantNumeric: 'tabular-nums' }}>{txt}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ───────────────────────── AI Analysis ─────────────────────────
function AIAnalysisScreen({ t, symbol, onBack }) {
  const s = LytickData.stocks[symbol];
  return (
    <div style={SCREEN_WRAP(t)}>
      <div style={{
        padding: '14px 16px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderBottom: `1px solid ${t.cardBorder}`,
      }}>
        <button onClick={onBack} style={{
          background: 'transparent', border: 'none', color: t.primary,
          padding: 0, display: 'flex', alignItems: 'center', gap: 6,
          fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
        }}>← Back to Ticks</button>
        <Wordmark t={t} height={26} />
      </div>
      <div style={{ padding: '14px 16px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{
          background: t.primary, color: '#0D1B2A', fontWeight: 700, fontSize: 12,
          letterSpacing: '0.08em', padding: '4px 9px', borderRadius: 6,
        }}>AI</span>
        <div style={{ fontWeight: 700, fontSize: 22 }}>{symbol} · {s.name.split(',')[0].replace(' Inc.', '').replace(' Corporation','')}</div>
      </div>

      <div style={SCROLL}>
        <Card t={t} style={{ marginTop: 18, padding: 20 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 16 }}>
            <span style={{
              background: t.primary, color: '#0D1B2A', fontWeight: 700, fontSize: 12,
              letterSpacing: '0.08em', padding: '4px 9px', borderRadius: 6,
            }}>AI</span>
            <div style={{ fontWeight: 700, fontSize: 18 }}>AI Analysis</div>
          </div>
          <Label t={t}>Market overview</Label>
          <p style={{ color: t.text, fontSize: 15, lineHeight: 1.55, margin: '8px 0 18px' }}>
            The broader market is showing a cautious optimism today, with technology stocks generally leading the charge. Investor sentiment appears to be driven by a continued search for growth in a somewhat uncertain economic landscape.
          </p>
          <Label t={t}>Stock analysis</Label>
          <div style={{ fontWeight: 600, fontSize: 16, color: t.text, marginTop: 8 }}>{s.name} ({symbol})</div>
          <p style={{ color: t.text, fontSize: 15, lineHeight: 1.55, margin: '6px 0 18px' }}>
            {symbol} is trading at {s.price.toFixed(2)} USD, up {s.change.toFixed(2)}% today, having just breached its 52-week high. The market appears to have largely shrugged off recent insider sales, instead focusing on positive pre-market disclosures of significant institutional holdings.
          </p>
          <Label t={t}>Technical analysis</Label>
          <p style={{ color: t.text, fontSize: 15, lineHeight: 1.55, margin: '8px 0 18px' }}>
            Technical posture is strongly bullish. Price trades above both its 20-day moving average and 50-day moving average. The MACD is positive, further confirming the bullish trend. However, the Relative Strength Index (RSI) at 74.0 signals overbought territory.
          </p>
          <Label t={t}>Conclusion</Label>
          <p style={{ color: t.text, fontSize: 15, lineHeight: 1.55, margin: '8px 0 4px' }}>
            For {symbol} investors, the next 7–14 days will be critical. The stock has just achieved a significant breakout to a new 52-week high. While the long-term outlook remains strong, short-term traders should exercise caution given the overbought conditions.
          </p>
          <div style={{ color: t.textMuted, fontSize: 12, marginTop: 16 }}>Generated: May 13, 2026</div>
        </Card>
        <div style={{ height: 24 }} />
      </div>
    </div>
  );
}

Object.assign(window, {
  TicksScreen, PortfolioScreen, DiscoverScreen, SettingsScreen,
  StockDetailScreen, AIAnalysisScreen,
});
