import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  const menuItems = [
    { label: 'ご挨拶', href: '/greeting' },
    { label: '学術集会', href: '/conference' },
    { label: '表彰実績', href: '/awards' },
    { label: '不育症施設', href: '/facilities' },
    { label: '胚培養士の皆様へ', href: '/embryologists' },
    { label: '関連学会', href: '/related' },
    { label: '学会概要', href: '/about' },
    { label: 'お知らせ', href: '/news' },
    { label: '役員紹介', href: '/officers' },
    { label: '事務局について', href: '/secretariat' },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.logoSection}>
            <Image
              src="/logo_jsir.webp"
              alt="日本生殖免疫学会ロゴ"
              width={160}
              height={160}
              className={styles.logo}
            />
            <div className={styles.logoText}>日本生殖免疫学会</div>
          </div>
          <nav className={styles.nav}>
            <ul className={styles.navList}>
              {menuItems.map((item, index) => (
                <li key={index} className={styles.navItem}>
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className={styles.copyright}>
          <p>&copy; {new Date().getFullYear()} Japanese Society for Reproductive Immunology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
