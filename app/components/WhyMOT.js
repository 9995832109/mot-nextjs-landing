import styles from './WhyMOT.module.css';

const features = [
  {
    icon: '👩‍🏫',
    title: 'Teacher-Moms, not just tutors',
    desc: 'Every educator at MOT is both a certified teacher and a mother. That combination creates a learning environment where children feel safe, understood, and genuinely motivated.',
    highlight: 'All tutors are background-verified',
  },
  {
    icon: '🌍',
    title: 'Built for Kerala & Gulf families',
    desc: 'We understand the unique needs of Malayalam-speaking families — whether you\'re in Thrissur or in Dubai. Time zones, curriculum nuances, and language — we\'ve thought of it all.',
    highlight: 'UAE · Qatar · Kuwait · Bahrain · Saudi · Oman',
  },
  {
    icon: '📋',
    title: 'Every major board',
    desc: 'CBSE, ICSE, IGCSE, and Kerala State Board — from KG to Grade 12. Our tutors specialize by board so your child gets targeted, exam-relevant guidance.',
    highlight: '4 boards · KG to Grade 12',
  },
  {
    icon: '⏰',
    title: 'Fits your family\'s rhythm',
    desc: 'Morning before school, evenings after activities, or weekends — we schedule around your life. Gulf NRI families benefit from timezone-aware scheduling.',
    highlight: 'Flexible · Including weekends',
  },
];

export default function WhyMOT() {
  return (
    <section id="why-mot" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Why MOT</span>
          <h2 className={styles.title}>Teaching rooted in care</h2>
          <p className={styles.sub}>
            There are many tutors. Very few who understand what it feels like to be a parent watching a child struggle — and then knowing exactly how to help.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((f) => (
            <div key={f.title} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.icon}>{f.icon}</span>
                <h3 className={styles.cardTitle}>{f.title}</h3>
              </div>
              <p className={styles.cardDesc}>{f.desc}</p>
              <div className={styles.cardHighlight}>{f.highlight}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
