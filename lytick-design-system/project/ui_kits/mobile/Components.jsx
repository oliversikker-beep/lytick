// Lytick UI kit — atomic + composite components.
// Loaded with Babel; React + LytickTokens must be available on window.

// ───────────────────────── Icons ─────────────────────────
// Inline SVGs (Lucide-style) so we don't depend on CDN timing.
const Icon = ({ name, size = 22, color = 'currentColor', strokeWidth = 2 }) => {
  const paths = {
    candlestick: <>
      <line x1="5"  y1="9"  x2="5"  y2="20" strokeWidth="1.5"/>
      <rect x="3"   y="12"  width="4"  height="5" rx="0.6" fill={color} stroke="none"/>
      <line x1="13" y1="3"  x2="13" y2="22" strokeWidth="1.5"/>
      <rect x="11"  y="6"   width="4"  height="13" rx="0.6" fill={color} stroke="none"/>
      <line x1="21" y1="7"  x2="21" y2="20" strokeWidth="1.5"/>
      <rect x="19"  y="10"  width="4"  height="8" rx="0.6" fill={color} stroke="none"/>
    </>,
    pie: <>
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 12 L12 3 A9 9 0 0 1 21 12 Z" stroke="none" fill={color}/>
    </>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></>,
    chevronLeft: <><path d="m15 18-6-6 6-6"/></>,
    chevronRight: <><path d="m9 18 6-6-6-6"/></>,
    chevronDown: <><path d="m6 9 6 6 6-6"/></>,
    star: <><path d="M12 17.3 6.2 21l1.5-6.6L2.5 9.7l6.7-.6L12 3l2.8 6.1 6.7.6-5.2 4.7L17.8 21z"/></>,
    starFill: <><path d="M12 17.3 6.2 21l1.5-6.6L2.5 9.7l6.7-.6L12 3l2.8 6.1 6.7.6-5.2 4.7L17.8 21z" fill={color}/></>,
    share: <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    pencil: <><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></>,
    x: <><path d="M18 6 6 18M6 6l18 18" transform="scale(0.75)"/></>,
    xCircle: <><circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/></>,
    plus: <><path d="M5 12h14M12 5v14"/></>,
    arrowUp: <><path d="M12 19V5M5 12l7-7 7 7"/></>,
    arrowDown: <><path d="M12 5v14M5 12l7 7 7-7"/></>,
    sparkles: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></>,
    drag: <><circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/></>,
    moon: <><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    scale: <><path d="M12 3v18M5 7h14M5 7l-3 8a4 4 0 0 0 6 0zM19 7l3 8a4 4 0 0 1-6 0z"/></>,
    phone: <><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
};

// ───────────────────────── Wordmark / Header ─────────────────────────
const Wordmark = ({ t, height = 28 }) => (
  <img src={t.wordmark} style={{ height, display: 'block' }} alt="Lytick" />
);

const ScreenHeader = ({ t, title, right, back, onBack }) => (
  <div style={{
    padding: '14px 20px 14px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    borderBottom: `1px solid ${t.cardBorder}`,
    background: t.bg,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {back && (
        <button onClick={onBack} style={{
          background: 'transparent', border: 'none', color: t.primary, padding: '4px 8px 4px 0',
          display: 'flex', alignItems: 'center', gap: 4, fontSize: 16, fontWeight: 600, cursor: 'pointer',
        }}>
          <Icon name="chevronLeft" size={22} color={t.primary} />
          {typeof back === 'string' && <span>{back}</span>}
        </button>
      )}
      {title && (
        <div style={{
          fontWeight: 700, fontSize: 32, letterSpacing: '-0.01em', color: t.text, lineHeight: 1.1,
        }}>{title}</div>
      )}
    </div>
    {right || <Wordmark t={t} height={30} />}
  </div>
);

// ───────────────────────── Pills + chips ─────────────────────────
const FilterPill = ({ t, active, children, onClick, variant = 'default', icon }) => {
  const styles = {
    default: active
      ? { background: t.primary, color: '#0D1B2A', border: 'none', fontWeight: 700 }
      : { background: 'transparent', color: t.text, border: `1px solid ${t.cardBorder}`, fontWeight: 500 },
    cyanOutline: { background: 'transparent', color: t.primary, border: `1.5px solid ${t.primary}`, fontWeight: 700 },
  };
  return (
    <button onClick={onClick} style={{
      ...styles[variant],
      padding: '10px 18px', borderRadius: 999, fontSize: 14,
      cursor: 'pointer', whiteSpace: 'nowrap',
      display: 'inline-flex', alignItems: 'center', gap: 4,
      fontFamily: 'inherit',
    }}>{icon}{children}</button>
  );
};

const RatingBadge = ({ t, rating }) => {
  const map = {
    'BUY':         { bg: t.pillCyanBg,  color: t.primary, border: 'transparent' },
    'STRONG BUY':  { bg: 'transparent', color: t.gain,    border: t.pillGreenBorder },
    'HOLD':        { bg: 'transparent', color: t.warning, border: 'rgba(255,184,0,0.55)' },
    'SELL':        { bg: t.pillRedBg,   color: t.danger,  border: 'transparent' },
  };
  const s = map[rating] || map.BUY;
  return (
    <span style={{
      background: s.bg, color: s.color, border: `1.5px solid ${s.border}`,
      fontWeight: 700, fontSize: 11, letterSpacing: '0.08em',
      padding: '4px 9px', borderRadius: 6, lineHeight: 1.2,
    }}>{rating}</span>
  );
};

const DeltaPill = ({ t, value, variant = 'auto' }) => {
  const positive = value >= 0;
  const useCyan = variant === 'cyan';
  const color = useCyan ? t.primary : (positive ? t.gain : t.danger);
  const bg = useCyan ? t.pillCyanBg : (positive ? t.pillGreenBg : t.pillRedBg);
  return (
    <span style={{
      background: bg, color, fontWeight: 700, fontSize: 12,
      padding: '4px 10px', borderRadius: 6, fontVariantNumeric: 'tabular-nums',
      display: 'inline-block',
    }}>{value >= 0 ? '+' : ''}{value.toFixed(2)}%</span>
  );
};

const SegmentedControl = ({ t, options, value, onChange }) => (
  <div style={{
    display: 'flex', gap: 8, background: t.card, border: `1px solid ${t.cardBorder}`,
    borderRadius: 14, padding: 5,
  }}>
    {options.map(opt => {
      const v = typeof opt === 'string' ? opt : opt.value;
      const label = typeof opt === 'string' ? opt : opt.label;
      const active = v === value;
      return (
        <button key={v} onClick={() => onChange(v)} style={{
          flex: 1, padding: '10px 12px', borderRadius: 10, fontSize: 14,
          fontWeight: active ? 700 : 500, fontFamily: 'inherit', cursor: 'pointer',
          background: active ? t.pillCyanBg : 'transparent',
          color:      active ? t.primary : t.textSecondary,
          border:     active ? `1.5px solid ${t.primary}` : '1.5px solid transparent',
        }}>{label}</button>
      );
    })}
  </div>
);

// ───────────────────────── Charts ─────────────────────────
const Sparkline = ({ data, color = '#00D4FF', width = 80, height = 28 }) => {
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <polyline fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" points={pts} />
    </svg>
  );
};

const AreaChart = ({ t, data, color, fillColor, height = 220, yLabels = true, xLabels = [] }) => {
  const width = 360;
  const min = Math.min(...data), max = Math.max(...data);
  const padTop = 20, padBot = 28, padLeft = 36;
  const innerH = height - padTop - padBot;
  const innerW = width - padLeft - 6;
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = padLeft + (i / (data.length - 1)) * innerW;
    const y = padTop + (1 - (v - min) / range) * innerH;
    return [x, y];
  });
  const line = points.map(([x,y], i) => `${i?'L':'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${line} L${points.at(-1)[0]},${padTop + innerH} L${points[0][0]},${padTop + innerH} Z`;
  const gradId = `g${Math.random().toString(36).slice(2,8)}`;
  // 4 y labels
  const yTicks = [0, 1, 2, 3].map(i => {
    const v = min + (range * (3 - i) / 3);
    const y = padTop + (i / 3) * innerH;
    return { v, y };
  });
  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.30" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {yLabels && yTicks.map((tk, i) => (
        <g key={i}>
          <line x1={padLeft} y1={tk.y} x2={width - 6} y2={tk.y}
            stroke={t.cardBorder} strokeDasharray="2 4" strokeWidth="0.5" />
          <text x={padLeft - 6} y={tk.y + 3} textAnchor="end"
            fontFamily="Inter" fontSize="10" fill={t.textMuted}>
            {tk.v >= 1000 ? Math.round(tk.v/1000)+'t' : Math.round(tk.v)}
          </text>
        </g>
      ))}
      <path d={area} fill={`url(#${gradId})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {xLabels.map((lab, i) => (
        <text key={i} x={padLeft + (i / (xLabels.length - 1)) * innerW} y={height - 8}
          textAnchor="middle" fontFamily="Inter" fontSize="10" fill={t.textMuted}>{lab}</text>
      ))}
    </svg>
  );
};

const CandlestickChart = ({ t, height = 240 }) => {
  // hand-crafted candles for AAPL-style chart in screenshot
  const candles = [
    [255, 254, 256, 253], [256, 258, 259, 254], [258, 256, 260, 254], [256, 261, 262, 255],
    [261, 263, 265, 260], [263, 267, 269, 263], [267, 265, 270, 263], [265, 268, 271, 263],
    [268, 271, 273, 267], [271, 270, 274, 268], [270, 274, 276, 268], [274, 278, 281, 273],
    [278, 281, 283, 277], [281, 287, 290, 281], [287, 285, 290, 284], [285, 291, 293, 285],
    [291, 295, 297, 289], [295, 295.3, 298, 294],
  ];
  const width = 360;
  const padTop = 14, padBot = 30, padLeft = 6, padRight = 36;
  const innerH = height - padTop - padBot;
  const innerW = width - padLeft - padRight;
  const all = candles.flat();
  const min = Math.min(...all), max = Math.max(...all);
  const range = max - min || 1;
  const yLab = [0,1,2,3,4].map(i => {
    const v = min + range * (4 - i)/4;
    return { v: v.toFixed(2), y: padTop + (i/4)*innerH };
  });
  const candleW = innerW / candles.length * 0.55;
  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
      {yLab.map((l,i)=>(
        <g key={i}>
          <line x1={padLeft} y1={l.y} x2={width-padRight} y2={l.y} stroke={t.cardBorder} strokeDasharray="2 4" strokeWidth="0.5"/>
          <text x={width-padRight+4} y={l.y+3} fontFamily="Inter" fontSize="9" fill={t.textMuted}>{l.v}</text>
        </g>
      ))}
      {candles.map(([o,c,h,l], i) => {
        const cx = padLeft + (i+0.5) / candles.length * innerW;
        const up = c >= o;
        const fill = up ? t.gain : t.danger;
        const yH = padTop + (1 - (h - min)/range)*innerH;
        const yL = padTop + (1 - (l - min)/range)*innerH;
        const yO = padTop + (1 - (o - min)/range)*innerH;
        const yC = padTop + (1 - (c - min)/range)*innerH;
        const top = Math.min(yO,yC), bot = Math.max(yO,yC);
        return (
          <g key={i}>
            <line x1={cx} y1={yH} x2={cx} y2={yL} stroke={fill} strokeWidth="1.2"/>
            <rect x={cx-candleW/2} y={top} width={candleW} height={Math.max(2, bot-top)} fill={fill} rx="0.5"/>
          </g>
        );
      })}
      {['13/4','16/4','21/4','24/4','29/4','4/5','7/5','12/5'].map((lab,i,a)=>(
        <text key={i} x={padLeft + (i/(a.length-1))*innerW} y={height-10} textAnchor="middle" fontFamily="Inter" fontSize="9.5" fill={t.textMuted}>{lab}</text>
      ))}
    </svg>
  );
};

// ───────────────────────── Card / Row primitives ─────────────────────────
const Card = ({ t, children, style = {}, onClick }) => (
  <div onClick={onClick} style={{
    background: t.card, border: `1px solid ${t.cardBorder}`,
    borderRadius: 22, padding: 18,
    boxShadow: t.shadowCard,
    cursor: onClick ? 'pointer' : 'default',
    ...style,
  }}>{children}</div>
);

const Label = ({ t, children, style = {} }) => (
  <div style={{
    fontSize: 11, fontWeight: 600, letterSpacing: '0.08em',
    textTransform: 'uppercase', color: t.textSecondary, ...style,
  }}>{children}</div>
);

const SectionLabel = ({ t, children }) => (
  <Label t={t} style={{ padding: '20px 4px 12px', fontSize: 12 }}>{children}</Label>
);

// ───────────────────────── Tab bar ─────────────────────────
const TabBar = ({ t, active, onChange }) => {
  const tabs = [
    { id: 'ticks',     label: 'Ticks',     icon: 'logo' },
    { id: 'portfolio', label: 'Portfolio', icon: 'pie' },
    { id: 'explore',   label: 'Explore',   icon: 'search' },
    { id: 'settings',  label: 'Settings',  icon: 'settings' },
  ];
  return (
    <div style={{
      background: t.tabBar, borderTop: `1px solid ${t.tabBarBorder}`,
      padding: '10px 0 0',
      display: 'flex', justifyContent: 'space-around',
    }}>
      {tabs.map(tab => {
        const a = tab.id === active;
        const col = a ? t.tabActive : t.tabInactive;
        return (
          <button key={tab.id} onClick={() => onChange(tab.id)} style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            padding: '4px 12px', color: col, fontFamily: 'inherit',
          }}>
            {tab.icon === 'logo'
              ? <img src="assets/lytick_icon.png" alt="" style={{
                  width: 26, height: 26, borderRadius: 6, display: 'block',
                  opacity: a ? 1 : 0.55,
                }} />
              : <Icon name={tab.icon} size={24} color={col} strokeWidth={a ? 2.2 : 1.8} />}
            <span style={{ fontSize: 11, fontWeight: a ? 700 : 500 }}>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};

// Expose
Object.assign(window, {
  Icon, Wordmark, ScreenHeader, FilterPill, RatingBadge, DeltaPill,
  SegmentedControl, Sparkline, AreaChart, CandlestickChart,
  Card, Label, SectionLabel, TabBar,
});
