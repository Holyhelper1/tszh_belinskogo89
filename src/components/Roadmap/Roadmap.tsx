import styles from './Roadmap.module.css';

const quarters = [
  {
    num: 1,
    period: '0–3 месяца',
    label: '1 квартал',
    tasks: [
      'Аудит дома и коммуникаций',
      'Утверждение сметы',
      'Приведение в порядок подъездов и освещения',
    ],
  },
  {
    num: 2,
    period: '4–6 месяцев',
    label: '2 квартал',
    tasks: [
      'Ремонт входных групп',
      'Благоустройство двора',
      'Организация раздельного сбора мусора',
    ],
  },
  {
    num: 3,
    period: '7–9 месяцев',
    label: '3 квартал',
    tasks: [
      'Замена устаревших инженерных систем',
      'Обновление детской площадки и зон отдыха',
    ],
  },
  {
    num: 4,
    period: '10–12 месяцев',
    label: '4 квартал',
    tasks: [
      'Озеленение территории',
      'Установка видеонаблюдения',
      'Подведение итогов и планы на следующий год',
    ],
  },
];

export default function Roadmap() {
  return (
    <section className={styles.roadmap} id="roadmap">
      <div className={styles.inner}>
        <h2 className={styles.heading}>Дорожная карта на 1 год</h2>
        <div className={styles.accentLine} />

        <div className={styles.timeline}>
          <div className={styles.line} />
          {quarters.map((q) => (
            <div key={q.num} className={styles.step}>
              <div className={styles.dot}>{q.num}</div>
              <h3 className={styles.label}>{q.label}</h3>
              <p className={styles.period}>{q.period}</p>
              <ul className={styles.tasks}>
                {q.tasks.map((t) => (
                  <li key={t} className={styles.task}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
