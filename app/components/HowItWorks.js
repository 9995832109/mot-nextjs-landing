import styles from './HowItWorks.module.css';

const steps = [
  {
    icon: '💬',
    title: 'Tell us your need',
    desc: "Share your child's grade, board, and the subject you need help with. It takes under a minute.",
    note: 'Free · No card required',
  },
  {
    icon: '🤝',
    title: 'Meet your tutor-mom',
    desc: 'We match you with a qualified, vetted teacher-mom who fits your schedule and your child\'s learning style.',
    note: 'Handpicked match',
  },
  {
    icon: '📖',
    title: 'Start learning',
    desc: 'Book your first session at no cost. See the difference before you commit to anything.',
    note: 'Free trial class',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>The Process</span>
          <h2 className={styles.title}>Three steps to the right tutor</h2>
          <p className={styles.sub}>
            Finding the right teacher shouldn't be hard. We've made it as simple as possible — for you and your child.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div key={i} className={styles.step}>
              <div className={styles.stepIcon}>{s.icon}</div>
              <div className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</div>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.desc}</p>
              <span className={styles.stepNote}>{s.note}</span>
              {i < steps.length - 1 && <div className={styles.connector} aria-hidden />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
