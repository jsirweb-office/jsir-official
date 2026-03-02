import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/About.module.css';
import sidebarStyles from '../styles/Sidebar.module.css';

export default function About() {
  const menuItems = [
    {
      title: '役員紹介',
      titleEn: 'OFFICERS',
      description: '日本生殖免疫学会の役員をご紹介します',
      href: '/about/officers',
      image: '/images/about1.webp'
    },
    {
      title: '事務局',
      titleEn: 'OFFICE',
      description: '学会事務局の連絡先情報',
      href: '/about/office',
      image: '/images/about2.webp'
    },
    {
      title: '学習教材',
      titleEn: 'STUDY MOVIE',
      description: '産婦人科医向け研究の扉シリーズ',
      href: '/about/studymovie',
      image: '/images/about1.webp'
    },
    {
      title: '学術刊行雑誌',
      titleEn: 'ACADEMIC JOURNAL',
      description: '学会誌の閲覧（会員限定）',
      href: '/about/journal',
      image: '/images/about2.webp'
    }
  ];

  const relatedSocieties = [
    { name: '日本産科婦人科学会', url: 'https://www.jsog.or.jp/' },
    { name: '日本生殖医学会', url: 'https://www.jsrm.or.jp/' },
    { name: '日本泌尿器科学会', url: 'https://www.urol.or.jp/' },
    { name: '日本卵子学会', url: 'http://jsforranshi.kenkyuukai.jp/' },
    { name: '日本免疫学会', url: 'https://www.jsi-men-eki.org/' },
    { name: '日本内分泌学会', url: 'https://square.umin.ac.jp/endocrine/' },
    { name: '日本獣医学会', url: 'https://www.jsvs.or.jp/' },
    { name: '日本受精着床学会', url: 'https://www.jsfi.jp/' },
    { name: '日本アンドロロジー学会', url: 'https://www.jsa-andrology.jp/' },
    { name: '日本繁殖生物学会', url: 'https://www.jsrr.jp/' },
    { name: '国際生殖免疫学会', nameEn: 'International Society for Immunology of Reproduction (ISIR)', url: 'https://www.isir.org/' },
    { name: '米国生殖免疫学会', nameEn: 'American Society for Reproductive Immunology (ASRI)', url: 'https://www.asri.org/' }
  ];

  return (
    <>
      <Head>
        <title>学会概要 - 日本生殖免疫学会</title>
      </Head>

      <div className={styles.pageLayout}>
        <div className={styles.mainContent}>
          <div className={styles.container}>
            <div className={styles.cardGrid}>
              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className={styles.card}
                >
                  <div
                    className={styles.cardBackground}
                    style={{ backgroundImage: `url(${item.image})` }}
                  ></div>
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <p className={styles.cardTitleEn}>{item.titleEn}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <aside className={sidebarStyles.sidebar}>
          <div className={sidebarStyles.section}>
            <h3 className={sidebarStyles.sectionTitle}>関連学会</h3>
            <ul className={styles.relatedSocietyList}>
              {relatedSocieties.map((society, index) => (
                <li key={index} className={styles.relatedSocietyItem}>
                  <a
                    href={society.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.relatedSocietyLink}
                  >
                    {society.nameEn ? (
                      <>
                        <div className={styles.societyName}>{society.name}</div>
                        <div className={styles.societyNameEn}>{society.nameEn}</div>
                      </>
                    ) : (
                      society.name
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
