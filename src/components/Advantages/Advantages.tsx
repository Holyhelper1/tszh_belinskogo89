import { Wrench, TrendingUp } from 'lucide-react';
import walletIcon from '../../assets/wallet.png';
import cleaningIcon from '../../assets/cleaning.png';
import securityIcon from '../../assets/security.png';
import documentIcon from '../../assets/secure_document.png';
import styles from './Advantages.module.css';

const advantages = [
  {
    icon: <img src={walletIcon} alt="" className={styles.assetIcon} />,
    title: 'Контроль расходов',
    desc: 'Вы сами решаете, на что уходят деньги, и контролируете каждую трату.',
  },
  {
    icon: <img src={cleaningIcon} alt="" className={styles.assetIcon} />,
    title: 'Чистота и порядок',
    desc: 'Регулярная уборка, благоустройство и ухоженная территория.',
  },
  {
    icon: <Wrench size={32} />,
    title: 'Качественный ремонт',
    desc: 'Своевременный ремонт и обслуживание инженерных систем.',
  },
  {
    icon: <img src={securityIcon} alt="" className={styles.assetIcon} />,
    title: 'Безопасность',
    desc: 'Исправные системы освещения, домофоны и видеонаблюдение.',
  },
  {
    icon: <img src={documentIcon} alt="" className={styles.assetIcon} />,
    title: 'Юридическая защита',
    desc: 'ТСЖ защищает права собственников и их имущество.',
  },
  {
    icon: <TrendingUp size={32} />,
    title: 'Повышение стоимости жилья',
    desc: 'Благоустроенный дом — достойная инвестиция в будущее.',
  },
];

export default function Advantages() {
  return (
    <section className={styles.advantages} id="advantages">
      <div className={styles.inner}>
        <h2 className={styles.heading}>Преимущества ТСЖ</h2>
        <div className={styles.accentLine} />
        <div className={styles.grid}>
          {advantages.map((a) => (
            <div key={a.title} className={styles.card}>
              <div className={styles.iconWrap}>{a.icon}</div>
              <h3 className={styles.title}>{a.title}</h3>
              <p className={styles.desc}>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
