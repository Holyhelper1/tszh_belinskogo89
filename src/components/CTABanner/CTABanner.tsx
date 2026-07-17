import bottomPic from '../../assets/bottom_pic.png';
import styles from './CTABanner.module.css';

export default function CTABanner() {
  return (
    <section className={styles.cta} id="cta">
      <div className={styles.inner}>
        <div className={styles.imageSide}>
          <img src={bottomPic} alt="Наш дом" className={styles.image} />
        </div>
        <div className={styles.textSide}>
          <h2 className={styles.heading}>Наш дом — наша ответственность</h2>
          <p className={styles.desc}>
            Присоединяйтесь к ТСЖ и вместе создадим комфортную, безопасную и современную среду для жизни.
          </p>
          <div className={styles.buttons}>
            <a href="#" className={styles.btnPrimary}>Стать членом ТСЖ</a>
            <a href="#contacts" className={styles.btnOutline}>Связаться с нами</a>
          </div>
        </div>
      </div>
    </section>
  );
}
