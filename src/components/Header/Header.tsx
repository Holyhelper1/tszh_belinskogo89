import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo.png";
import styles from "./Header.module.css";

const navItems = [
  { label: "О ТСЖ", href: "#about" },
  { label: "Преимущества", href: "#advantages" },
  { label: "План работ", href: "#roadmap" },
  { label: "Документы", href: "#documents" },
  { label: "Отчёты", href: "#reports" },
  { label: "FAQ", href: "#faq" },
  { label: "Контакты", href: "#contacts" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#" className={styles.logo}>
          <img src={logo} alt="ТСЖ Белинского 89" className={styles.logoImg} />
          <span className={styles.logoText}>ТСЖ Белинского 89</span>
        </a>

        <nav className={`${styles.nav} ${mobileOpen ? styles.navOpen : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.navLink}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#cta" className={styles.ctaButton}>
          Стать членом ТСЖ
        </a>

        <button
          className={styles.burger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Меню"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
