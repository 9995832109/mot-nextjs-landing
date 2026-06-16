import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: "My daughter went from dreading Math to scoring 90+ in three months. The tutor didn't just teach — she genuinely cared about how my daughter felt about learning.",
    name: 'Priya Nair',
    location: 'Dubai, UAE',
    grade: 'Grade 8 · CBSE',
    initial: 'P',
  },
  {
    quote: "What makes MOT different is that the teacher checks in even outside class hours. That kind of dedication is rare, and it shows in my son's progress.",
    name: 'Renjith Menon',
    location: 'Thrissur, Kerala',
    grade: 'Grade 5 · Kerala Board',
    initial: 'R',
  },
  {
    quote: "As a Gulf NRI family, finding a tutor who teaches in Malayalam and understands the Kerala curriculum felt impossible — until MOT. It's been a blessing.",
    name: 'Anitha Krishnan',
    location: 'Doha, Qatar',
    grade: 'Grade 10 · ICSE',
    initial: 'A',
  },
  {
    quote: "The free trial class was what convinced us. Within 45 minutes, my son came out saying 'I actually understood everything today.' That had never happened before.",
    name: 'Suresh Varma',
    location: 'Kochi, Kerala',
    grade: 'Grade 7 · CBSE',
    initial: 'S',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Family Stories</span>
          <h2 className={styles.title}>Families who found their fit</h2>
          <p className={styles.sub}>Real words from Kerala homes and Gulf NRI families who trusted MOT with their children's learning.</p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <div className={styles.quoteIcon}>"</div>
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.footer}>
                <div className={styles.avatar}>{t.initial}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.location}>{t.location}</div>
                </div>
                <span className={styles.grade}>{t.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
