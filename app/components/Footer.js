import styles from './Footer.module.css';

const footerLinks = {
  Learn: [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Subjects', href: '#subjects' },
    { label: 'Boards Covered', href: '#subjects' },
    { label: 'Book a Free Trial', href: 'https://momsonteaching.com/en/node/32' },
  ],
  Company: [
    { label: 'About MOT', href: 'https://momsonteaching.com' },
    { label: 'Blog', href: 'https://momsonteaching.com/en/blog' },
    { label: 'Become a Tutor', href: 'https://momsonteaching.com' },
    { label: 'Contact Us', href: 'https://momsonteaching.com' },
  ],
  Regions: [
    { label: 'Kerala, India', href: '#' },
    { label: 'UAE & Dubai', href: 'https://gulf.momsonteaching.com' },
    { label: 'Qatar & Doha', href: '#' },
    { label: 'Kuwait · Bahrain · Oman', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoAccent}>MOT</span>
              <span className={styles.logoName}>Moms on Teaching</span>
            </div>
            <p className={styles.brandDesc}>
              Expert teacher-moms for Kerala and Gulf NRI families. Trusted tutoring from KG to Grade 12, across every major board.
            </p>
            <div className={styles.socialRow}>
              <a href="https://momsonteaching.com" target="_blank" rel="noreferrer" className={styles.socialLink} aria-label="Website">🌐</a>
              <a href="#" className={styles.socialLink} aria-label="Facebook">📘</a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">📸</a>
              <a href="#" className={styles.socialLink} aria-label="YouTube">▶️</a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className={styles.col}>
              <h4 className={styles.colTitle}>{group}</h4>
              <ul className={styles.colList}>
                {links.map(l => (
                  <li key={l.label}>
                    <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>© 2026 Moms on Teaching. All rights reserved.</span>
          <div className={styles.legal}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
