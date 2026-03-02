import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from '../styles/Sidebar.module.css';

export default function Sidebar() {
  const router = useRouter();
  const currentPath = router.pathname;

  // 最新ニュース（実際のデータは後で外部化可能）
  const recentNews = [
    {
      id: 1,
      date: '2025/02/13',
      title: '第40回日本生殖免疫学会総会・学術集会開催のお知らせ'
    },
    {
      id: 2,
      date: '2024/09/17',
      title: '第2回アジア生殖免疫学会（ACRI2024）開催報告'
    },
    {
      id: 3,
      date: '2024/07/10',
      title: '第2回アジア生殖免疫学会（ACRI2024）開催のお知らせ'
    },
    {
      id: 4,
      date: '2024/04/30',
      title: '第39回日本生殖免疫学会総会・学術集会開催のお知らせ'
    },
    {
      id: 5,
      date: '2023/08/08',
      title: '第38回日本生殖免疫学会総会・学術集会開催のお知らせ'
    }
  ];

  // 学術集会情報
  const conferences = [
    {
      number: '第40回',
      title: '日本生殖免疫学会総会・学術集会',
      president: '伊川 正人',
      date: '2025年12月6日(土)～7日(日)',
      venue: '大阪大学中之島センター',
      url: 'https://egr.biken.osaka-u.ac.jp/jsir40/'
    },
    {
      number: '第41回',
      title: '日本生殖免疫学会総会・学術集会',
      president: '甲賀 かをり',
      date: '2026年',
      venue: '未定',
      url: null
    },
    {
      number: '第42回',
      title: '日本生殖免疫学会総会・学術集会',
      president: '永松 健',
      date: '2027年',
      venue: '未定',
      url: null
    },
    {
      number: '第43回',
      title: '日本生殖免疫学会総会・学術集会',
      president: '福井 淳史',
      date: '2028年',
      venue: '未定',
      url: null
    }
  ];

  // 関連学会リンク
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

  // ページごとのサブナビゲーション
  const getSubNavigation = () => {
    if (currentPath.startsWith('/about')) {
      return {
        title: '学会概要',
        items: [
          { label: '役員紹介', href: '/about/officers' },
          { label: '事務局', href: '/about/office' },
          { label: '学習教材', href: '/about/studymovie' },
          { label: '学術刊行雑誌', href: '/about/journal' }
        ]
      };
    }
    if (currentPath === '/conference') {
      return {
        title: '学術集会',
        items: [
          { label: '第40回（2025年）', href: '/conference#2025' },
          { label: '第39回（2024年）', href: '/conference#2024' },
          { label: '第38回（2023年）', href: '/conference#2023' },
          { label: '第37回（2022年）', href: '/conference#2022' },
          { label: '第36回（2021年）', href: '/conference#2021' }
        ]
      };
    }
    return null;
  };

  const subNav = getSubNavigation();

  // newsページかどうかの判定
  const isNewsPage = currentPath.startsWith('/news');

  return (
    <aside className={styles.sidebar}>
      {/* サブナビゲーション */}
      {subNav && (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>{subNav.title}</h3>
          <ul className={styles.relatedSocietyList}>
            {subNav.items.map((item, index) => (
              <li key={index} className={styles.relatedSocietyItem}>
                <Link
                  href={item.href}
                  className={`${styles.relatedSocietyLink} ${currentPath === item.href ? styles.active : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* newsページでは学術集会情報、それ以外は最新ニュース */}
      {isNewsPage ? (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>今後の学術集会</h3>
          <div className={styles.conferenceList}>
            {conferences.map((conf, index) => (
              <div key={index} className={styles.conferenceItem}>
                <div className={styles.conferenceNumber}>{conf.number}</div>
                <h4 className={styles.conferenceTitle}>{conf.title}</h4>
                <p className={styles.conferenceInfo}>会長：{conf.president}</p>
                <p className={styles.conferenceInfo}>会期：{conf.date}</p>
                <p className={styles.conferenceInfo}>会場：{conf.venue}</p>
                {conf.url && (
                  <a href={conf.url} target="_blank" rel="noopener noreferrer" className={styles.conferenceLink}>
                    詳細 →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>最新のお知らせ</h3>
          <ul className={styles.newsList}>
            {recentNews.map((news) => (
              <li key={news.id} className={styles.newsItem}>
                <Link href={`/news/${news.id}`} className={styles.newsLink}>
                  <time className={styles.newsDate}>{news.date}</time>
                  <p className={styles.newsTitle}>{news.title}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/news" className={styles.moreLink}>
            お知らせ一覧 →
          </Link>
        </div>
      )}
    </aside>
  );
}
