'use client';
import styles from './Hero.module.css';

const stats = [
  { num: '500+', label: 'Students tutored' },
  { num: '50+', label: 'Teacher-moms' },
  { num: '6', label: 'Gulf countries' },
  { num: '4', label: 'Boards covered' },
];

const boards = ['CBSE', 'ICSE', 'IGCSE', 'Kerala State'];

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background grid pattern */}
      <div className={styles.gridBg} aria-hidden />

      <div className={styles.inner}>
        {/* LEFT — editorial text */}
        <div className={styles.left}>
          <div className={styles.eyebrow}>
            <span className={styles.dot} />
            Online Tutoring · KG to Grade 12
          </div>

          <h1 className={styles.headline}>
            <span className={styles.lineSmall}>Learning that</span>
            <span className={styles.lineLarge}>feels like</span>
            <span className={styles.lineAccent}>home.</span>
          </h1>

          <p className={styles.sub}>
            Expert teacher-moms guide your child through every subject and grade —
            with the warmth, patience, and dedication only a mother brings.
            Trusted by families across <strong>Kerala</strong> and the <strong>Gulf.</strong>
          </p>

          <div className={styles.actions}>
            <a href="https://momsonteaching.com/en/node/32" target="_blank" rel="noreferrer" className={styles.btnPrimary}>
              Book a Free Trial
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#how-it-works" className={styles.btnGhost}>
              See how it works
            </a>
          </div>

          <div className={styles.boards}>
            {boards.map(b => (
              <span key={b} className={styles.boardBadge}>{b}</span>
            ))}
          </div>
        </div>

        {/* RIGHT — floating card visual */}
        <div className={styles.right}>
          <div className={styles.cardGlow} />
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.avatarStack}>
                {['👩‍🏫','👩‍🏫','👩‍🏫'].map((e, i) => (
                  <div key={i} className={styles.avatar} style={{ '--i': i }}>{e}</div>
                ))}
              </div>
              <div>
                <div className={styles.cardTitle}>50+ Teacher-Moms</div>
                <div className={styles.cardSub}>Verified & experienced</div>
              </div>
            </div>

            <div className={styles.cardDivider} />

            <div className={styles.sessionCard}>
              <div className={styles.sessionDot} />
              <div>
                <div className={styles.sessionLabel}>Live session</div>
                <div className={styles.sessionSubject}>Mathematics · Grade 9 · CBSE</div>
              </div>
              <div className={styles.sessionTime}>4:00 PM</div>
            </div>

            <div className={styles.sessionCard}>
              <div className={styles.sessionDot} style={{ background: '#A8C5B8' }} />
              <div>
                <div className={styles.sessionLabel}>Upcoming</div>
                <div className={styles.sessionSubject}>Science · Grade 6 · Kerala Board</div>
              </div>
              <div className={styles.sessionTime}>6:30 PM</div>
            </div>

            <div className={styles.reviewRow}>
              <span className={styles.stars}>★★★★★</span>
              <span className={styles.reviewText}>"My daughter loves her tutor-mom."</span>
            </div>

            <a href="https://momsonteaching.com/en/node/32" target="_blank" rel="noreferrer" className={styles.cardCta}>
              Register your child →
            </a>
          </div>

          {/* Floating accent labels */}
          <div className={`${styles.floatTag} ${styles.tag1}`}>🇮🇳 Kerala</div>
          <div className={`${styles.floatTag} ${styles.tag2}`}>🌍 Gulf NRI</div>
        </div>
      </div>

      {/* Stats strip */}
      <div className={styles.statsStrip}>
        {stats.map(s => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.statNum}>{s.num}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
