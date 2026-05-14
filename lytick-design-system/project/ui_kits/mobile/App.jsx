// Lytick mobile app demo — root component.

function LytickApp() {
  const [theme, setTheme] = React.useState('dark');
  const [lang, setLang] = React.useState('en');
  const [currency, setCurrency] = React.useState('USD');
  const [tab, setTab] = React.useState('ticks');
  const [stockOverlay, setStockOverlay] = React.useState(null); // symbol or null
  const t = LytickTokens(theme === 'light' ? 'light' : 'dark');

  const openStock = (sym) => setStockOverlay(sym);
  const closeStock = () => setStockOverlay(null);

  let screen;
  if (stockOverlay) {
    screen = <StockDetailScreen t={t} symbol={stockOverlay} onBack={closeStock} />;
  } else if (tab === 'ticks') {
    screen = <TicksScreen t={t} onOpenStock={openStock} />;
  } else if (tab === 'portfolio') {
    screen = <PortfolioScreen t={t} onOpenStock={openStock} />;
  } else if (tab === 'explore') {
    screen = <DiscoverScreen t={t} onOpenStock={openStock} />;
  } else {
    screen = <SettingsScreen t={t}
      theme={theme} onTheme={setTheme}
      lang={lang} onLang={setLang}
      currency={currency} onCurrency={setCurrency} />;
  }

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', background: t.bg, color: t.text }}>
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {screen}
      </div>
      {!stockOverlay && <TabBar t={t} active={tab} onChange={setTab} />}
    </div>
  );
}

// Mount inside the iOS frame.
function MountedApp() {
  return (
    <IOSDevice width={402} height={874} dark={true}>
      <div style={{
        height: '100%',
        paddingTop: 54, paddingBottom: 38,
        boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column',
      }}>
        <LytickApp />
      </div>
    </IOSDevice>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<MountedApp />);
