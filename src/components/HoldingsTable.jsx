import React, { useCallback, useRef, useEffect } from 'react';
import { fmtINR, fmtCoin } from '../utils/format';
import styles from './HoldingsTable.module.css';

function AssetLogo({ logo, coin }) {
  const [err, setErr] = React.useState(false);
  return (
    <div className={styles.logo}>
      {!err
        ? <img src={logo} alt={coin} onError={() => setErr(true)} />
        : <span className={styles.fallback}>{coin.slice(0, 2)}</span>
      }
    </div>
  );
}

export default function HoldingsTable({ holdings, selected, onToggle, showAll, onToggleShowAll, total }) {
  const allKeys = holdings.map(h => h.coin + h.coinName);
  const allChecked = allKeys.length > 0 && allKeys.every(k => selected.has(k));
  const someChecked = allKeys.some(k => selected.has(k));

  const headerCbRef = useCallback(el => {
    if (el) el.indeterminate = someChecked && !allChecked;
  }, [someChecked, allChecked]);

  const toggleAll = () => {
    if (allChecked) {
      allKeys.forEach(k => selected.has(k) && onToggle(k, null));
    } else {
      holdings.forEach(h => onToggle(h.coin + h.coinName, h));
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.scroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.cbCol}>
                <input type="checkbox" ref={headerCbRef} checked={allChecked} onChange={toggleAll} />
              </th>
              <th>Asset</th>
              <th>Holdings / Avg Buy</th>
              <th>Current Price</th>
              <th>Short-Term Gain</th>
              <th>Long-Term Gain</th>
              <th>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map(h => {
              const key = h.coin + h.coinName;
              const isSel = selected.has(key);
              return (
                <tr key={key} className={isSel ? styles.selected : ''} onClick={() => onToggle(key, h)}>
                  <td onClick={e => e.stopPropagation()} className={styles.cbCol}>
                    <input type="checkbox" checked={isSel} onChange={() => onToggle(key, h)} />
                  </td>
                  <td>
                    <div className={styles.assetCell}>
                      <AssetLogo logo={h.logo} coin={h.coin} />
                      <div>
                        <div className={styles.ticker}>{h.coin}</div>
                        <div className={styles.name}>{h.coinName}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className={styles.mainVal}>{fmtCoin(h.totalHolding)}</div>
                    <div className={styles.subVal}>Avg: {fmtINR(h.averageBuyPrice)}</div>
                  </td>
                  <td>
                    <div className={styles.mainVal}>{fmtINR(h.currentPrice)}</div>
                  </td>
                  <td>
                    <div className={`${styles.mainVal} ${h.stcg.gain >= 0 ? styles.pos : styles.neg}`}>
                      {h.stcg.gain >= 0 ? '+' : ''}{fmtINR(h.stcg.gain)}
                    </div>
                    <div className={styles.subVal}>Bal: {fmtCoin(h.stcg.balance)}</div>
                  </td>
                  <td>
                    {(h.ltcg.gain !== 0 || h.ltcg.balance !== 0) ? (
                      <>
                        <div className={`${styles.mainVal} ${h.ltcg.gain >= 0 ? styles.pos : styles.neg}`}>
                          {h.ltcg.gain >= 0 ? '+' : ''}{fmtINR(h.ltcg.gain)}
                        </div>
                        <div className={styles.subVal}>Bal: {fmtCoin(h.ltcg.balance)}</div>
                      </>
                    ) : <span className={styles.subVal}>—</span>}
                  </td>
                  <td>
                    {isSel
                      ? <span className={styles.amountVal}>{fmtCoin(h.totalHolding)} {h.coin}</span>
                      : <span className={styles.amountPlaceholder}>Select to populate</span>
                    }
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className={styles.footer}>
        <span>{selected.size} of {total} holdings selected</span>
        <button className={styles.viewAllBtn} onClick={onToggleShowAll}>
          {showAll ? 'Show Less' : `View All (${total})`}
        </button>
      </div>
    </div>
  );
}
