import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchHoldings, fetchCapitalGains } from './data/mockApi';
import { computeAfterGains, getNetGains, sortHoldings } from './utils/format';
import GainsCard from './components/GainsCard';
import HoldingsTable from './components/HoldingsTable';

const PAGE_SIZE = 8;

export default function App() {
  const [holdings, setHoldings] = useState([]);
  const [baseGains, setBaseGains] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(new Set());
  const [showAll, setShowAll] = useState(false);
  // Track holding data by key for toggling
  const [holdingMap, setHoldingMap] = useState({});

  useEffect(() => {
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([h, g]) => {
        setHoldings(h);
        setBaseGains(g);
        const map = {};
        h.forEach(item => { map[item.coin + item.coinName] = item; });
        setHoldingMap(map);
        setLoading(false);
      })
      .catch(() => { setError('Failed to load data. Please try again.'); setLoading(false); });
  }, []);

  const sortedHoldings = useMemo(() => sortHoldings(holdings), [holdings]);
  const displayedHoldings = showAll ? sortedHoldings : sortedHoldings.slice(0, PAGE_SIZE);

  const selectedHoldings = useMemo(
    () => [...selected].map(k => holdingMap[k]).filter(Boolean),
    [selected, holdingMap]
  );

  const afterGains = useMemo(() => {
    if (!baseGains) return null;
    return computeAfterGains(baseGains, selectedHoldings);
  }, [baseGains, selectedHoldings]);

  const savings = useMemo(() => {
    if (!baseGains || !afterGains) return 0;
    return getNetGains(baseGains).total - getNetGains(afterGains).total;
  }, [baseGains, afterGains]);

  const handleToggle = useCallback((key) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  }, []);

  // For header checkbox select all/deselect all
  const handleToggleAll = useCallback((key, holding) => {
    if (holding === null) {
      // deselect key
      setSelected(prev => { const next = new Set(prev); next.delete(key); return next; });
    } else {
      // select key
      setSelected(prev => { const next = new Set(prev); next.add(key); return next; });
    }
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="logo">
          <div className="logo-mark">K</div>
          <span className="logo-text">KoinX</span>
          <span className="logo-sub">Tax Suite</span>
        </div>
        <span style={{ fontSize: 13, color: 'var(--text2)' }}>Tax Loss Harvesting</span>
      </header>

      <main className="main">
        <div className="fade-up">
          <h1 className="page-title">Tax Loss Harvesting</h1>
          <p className="page-sub">Optimise your tax liability by harvesting losses from your crypto portfolio</p>
        </div>

        <div className="info-box fade-up fade-up-1">
          <span className="info-icon">💡</span>
          <span className="info-text">
            <strong style={{ color: 'var(--text)' }}>How it works: </strong>
            Select holdings below to simulate selling them. Losses offset gains and reduce your overall tax liability. The "After Harvesting" card updates in real-time.
          </span>
        </div>

        {loading ? (
          <div className="loader-wrap"><div className="spinner" /></div>
        ) : error ? (
          <div className="error-wrap">{error}</div>
        ) : (
          <>
            <div className="cards-row fade-up fade-up-2">
              <GainsCard
                title="Pre-Harvesting"
                badge="Current"
                badgeClass="badgePre"
                gains={baseGains}
              />
              <GainsCard
                title="After Harvesting"
                badge={selected.size > 0 ? `${selected.size} selected` : 'Simulated'}
                badgeClass="badgePost"
                gains={afterGains || baseGains}
                savings={savings}
              />
            </div>

            <div className="fade-up fade-up-3">
              <div className="section-header">
                <h2 className="section-title">Holdings</h2>
                {selected.size > 0 && (
                  <button
                    onClick={() => setSelected(new Set())}
                    style={{ background: 'none', border: 'none', color: 'var(--red)', cursor: 'pointer', fontSize: 13, fontFamily: 'DM Sans, sans-serif' }}
                  >
                    Clear selection
                  </button>
                )}
              </div>
              <HoldingsTable
                holdings={displayedHoldings}
                selected={selected}
                onToggle={handleToggle}
                showAll={showAll}
                onToggleShowAll={() => setShowAll(v => !v)}
                total={sortedHoldings.length}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
