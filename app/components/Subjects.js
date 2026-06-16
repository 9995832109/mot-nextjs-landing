import styles from './Subjects.module.css';

const subjects = [
  { icon: '📐', name: 'Mathematics', tag: 'All grades' },
  { icon: '🔬', name: 'Science', tag: 'Physics · Chemistry · Biology' },
  { icon: '✍️', name: 'English', tag: 'Grammar · Literature · Writing' },
  { icon: '🗺️', name: 'Social Studies', tag: 'History · Geography · Civics' },
  { icon: '💻', name: 'Computer Science', tag: 'Theory & Practical' },
  { icon: '🔤', name: 'Hindi & Malayalam', tag: 'Language & Literature' },
  { icon: '🎯', name: 'Entrance Prep', tag: 'JEE · NEET · Board Exam' },
  { icon: '🌐', name: 'EVS / General', tag: 'Lower primary focus' },
];

export default function Subjects() {
  return (
    <section id="subjects" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <div>
            <span className={styles.eyebrow}>What We Teach</span>
            <h2 className={styles.title}>Every subject.<br />Every grade.</h2>
          </div>
          <p className={styles.sub}>
            From KG foundational skills to Grade 12 board prep and entrance exams —
            our teacher-moms cover it all, across every major board.
          </p>
        </div>

        <div className={styles.grid}>
          {subjects.map((s) => (
            <div key={s.name} className={styles.card}>
              <span className={styles.cardIcon}>{s.icon}</span>
              <div className={styles.cardName}>{s.name}</div>
              <div className={styles.cardTag}>{s.tag}</div>
            </div>
          ))}
        </div>

        <div className={styles.bottomNote}>
          <span>Don't see your subject?</span>
          <a href="https://momsonteaching.com" target="_blank" rel="noreferrer">Contact us — we'll find the right tutor →</a>
        </div>
      </div>
    </section>
  );
}
