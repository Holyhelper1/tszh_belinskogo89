import { Home } from 'lucide-react';
import styles from './Mission.module.css';

export default function Mission() {
  return (
    <section className={styles.mission}>
      <div className={styles.inner}>
        <div className={styles.iconWrap}>
          <Home size={28} />
        </div>
        <p className={styles.text}>
          <strong>Наша цель — комфорт, безопасность и гордость за наш дом.</strong>
          <br />
          Пошаговый план работ разработан с учётом приоритетов собственников и реальных потребностей дома.
        </p>
      </div>
    </section>
  );
}
