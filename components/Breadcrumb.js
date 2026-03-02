import Link from 'next/link';
import { useLanguage } from '../lib/LanguageContext';
import styles from '../styles/Breadcrumb.module.css';

export default function Breadcrumb({ items }) {
  const { t } = useLanguage();

  return (
    <nav className={styles.breadcrumb}>
      <Link href="/" className={styles.breadcrumbItem}>
        {t('nav.home')}
      </Link>
      {items.map((item, index) => (
        <span key={index} className={styles.breadcrumbWrapper}>
          <span className={styles.breadcrumbSeparator}>&gt;</span>
          {item.href ? (
            <Link href={item.href} className={styles.breadcrumbItem}>
              {item.label}
            </Link>
          ) : (
            <span className={styles.breadcrumbCurrent}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
