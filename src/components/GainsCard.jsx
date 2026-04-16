import React from 'react';
import { fmtINR, getNetGains } from '../utils/format';
import styles from './GainsCard.module.css';

export default function GainsCard({ title, badge, badgeClass, gains, savings }) {
  const { netSTCG, netLTCG, total } = getNetGains(gains);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <span className={`${styles.badge} ${styles[badgeClass]}`}>{badge}</span>
      </div>

      <div className={styles.gainsGrid}>
        <div className={styles.gainItem}>
          <div className={styles.gainLabel}>Short-term profits</div>
          <div className={`${styles.gainValue} ${styles.pos}`}>{fmtINR(gains.stcg.profits)}</div>
        </div>
        <div className={styles.gainItem}>
          <div className={styles.gainLabel}>Short-term losses</div>
          <div className={`${styles.gainValue} ${styles.neg}`}>{fmtINR(-gains.stcg.losses)}</div>
        </div>
        <div className={styles.gainItem}>
          <div className={styles.gainLabel}>Long-term profits</div>
          <div className={`${styles.gainValue} ${styles.pos}`}>{fmtINR(gains.ltcg.profits)}</div>
        </div>
        <div className={styles.gainItem}>
          <div className={styles.gainLabel}>Long-term losses</div>
          <div className={`${styles.gainValue} ${styles.neg}`}>{fmtINR(-gains.ltcg.losses)}</div>
        </div>
      </div>

      <hr className={styles.divider} />

      <div className={styles.summaryRow}>
        <span className={styles.summaryLabel}>Net short-term gain</span>
        <span className={`${styles.summaryValue} ${netSTCG >= 0 ? styles.pos : styles.neg}`}>{fmtINR(netSTCG)}</span>
      </div>
      <div className={styles.summaryRow}>
        <span className={styles.summaryLabel}>Net long-term gain</span>
        <span className={`${styles.summaryValue} ${netLTCG >= 0 ? styles.pos : styles.neg}`}>{fmtINR(netLTCG)}</span>
      </div>

      <hr className={styles.divider} />

      <div className={styles.summaryRow}>
        <span className={`${styles.summaryLabel} ${styles.bold}`}>Realised capital gains</span>
        <span className={`${styles.summaryValue} ${styles.totalValue} ${total >= 0 ? styles.pos : styles.neg}`}>
          {fmtINR(total)}
        </span>
      </div>

      {savings > 0.01 && (
        <div className={styles.savingsPill}>
          <div className={styles.dot} />
          You're saving <strong className={styles.savingsAmt}>{fmtINR(savings)}</strong> in tax!
        </div>
      )}
    </div>
  );
}
