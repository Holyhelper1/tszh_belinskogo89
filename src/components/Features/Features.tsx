import { Eye, Users, ShieldCheck, Leaf } from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    icon: <Eye size={36} />,
    title: 'Прозрачность',
    desc: 'Открытая отчётность и контроль расходов',
  },
  {
    icon: <Users size={36} />,
    title: 'Участие',
    desc: 'Каждый собственник — часть решений',
  },
  {
    icon: <ShieldCheck size={36} />,
    title: 'Безопасность',
    desc: 'Современные системы и видеонаблюдение',
  },
  {
    icon: <Leaf size={36} />,
    title: 'Комфорт',
    desc: 'Чистота, порядок и благоустройство',
  },
];

export default function Features() {
  return (
    <section className={styles.features}>
      <div className={styles.grid}>
        {features.map((f) => (
          <div key={f.title} className={styles.card}>
            <div className={styles.iconWrap}>{f.icon}</div>
            <h3 className={styles.title}>{f.title}</h3>
            <p className={styles.desc}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
