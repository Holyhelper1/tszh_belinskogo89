import { CheckCircle } from 'lucide-react';
import heroBg from '../../assets/Hero_background.webp';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="about">
      <img src={heroBg} alt="" className={styles.bgImage} />
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1 className={styles.title}>Белинского 89</h1>
        <p className={styles.subtitle}>г. Нижний Новгород.</p>
        <p className={styles.tagline}>Вместе делаем наш дом лучше!</p>
        <div className={styles.check}>
          <CheckCircle size={22} className={styles.checkIcon} />
          <span>Прозрачное управление, порядок в доме и уверенность в завтрашнем дне.</span>
        </div>
        <div className={styles.buttons}>
          <a href="#cta" className={styles.btnPrimary}>Стать членом ТСЖ</a>
          <a href="#advantages" className={styles.btnOutline}>Узнать больше</a>
        </div>
      </div>
    </section>
  );
}
