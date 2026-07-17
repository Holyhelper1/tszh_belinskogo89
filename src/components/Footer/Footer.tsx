import { Phone, Mail } from "lucide-react";
import logo from "../../assets/logo.png";
import styles from "./Footer.module.css";

const navLinks = [
  { label: "О ТСЖ", href: "#about" },
  { label: "Документы", href: "#documents" },
  { label: "Отчёты", href: "#reports" },
  { label: "FAQ", href: "#faq" },
  { label: "Контакты", href: "#contacts" },
];

export default function Footer() {
  return (
    <footer className={styles.footer} id="contacts">
      <div className={styles.inner}>
        <div className={styles.brand}>
          <img src={logo} alt="ТСЖ Белинского 89" className={styles.logo} />
          <div>
            <span className={styles.logoText}>ТСЖ Белинского 89</span>
            <span className={styles.city}>г. Нижний Новгород</span>
          </div>
        </div>

        <nav className={styles.nav}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.contacts}>
          <a href="tel:+78311234567" className={styles.contactItem}>
            <Phone size={16} />
            +7 (831) 123-45-67
          </a>
          <a
            href="mailto:info@tszh-belinskogo89.ru"
            className={styles.contactItem}
          >
            <Mail size={16} />
            info@tszh-belinskogo89.ru
          </a>
        </div>
      </div>
    </footer>
  );
}
