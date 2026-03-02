import Head from 'next/head';
import TopView from '../components/TopView';
import Link from 'next/link';
import styles from '../styles/Home.module.css';
import loginStyles from '../styles/Login.module.css';
import { useState, useEffect, useRef } from 'react';
import {
  signInWithEmailAndPassword,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import dynamic from 'next/dynamic';

const PdfThumbnail = dynamic(() => import('../components/PdfThumbnail'), {
  ssr: false,
  loading: () => <div style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>読み込み中...</div>
});

export default function Home() {
  const conferenceCardsRef = useRef([]);
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginMethod, setLoginMethod] = useState('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, []);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setLoginError('ログインに失敗しました。メールアドレスとパスワードを確認してください。');
    } finally {
      setLoginLoading(false);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    conferenceCardsRef.current.forEach((card) => {
      if (card) {
        observer.observe(card);
      }
    });

    return () => {
      conferenceCardsRef.current.forEach((card) => {
        if (card) {
          observer.unobserve(card);
        }
      });
    };
  }, []);

  const newsItems = [
    {
      id: 1,
      date: '2025/02/13',
      category: '学術集会',
      title: '第40回日本生殖免疫学会総会・学術集会開催のお知らせ'
    },
    {
      id: 2,
      date: '2024/09/17',
      category: 'アジア生殖免疫学会',
      title: '第2回アジア生殖免疫学会（ACRI2024）開催報告'
    },
    {
      id: 3,
      date: '2024/07/10',
      category: 'アジア生殖免疫学会',
      title: '第2回アジア生殖免疫学会（ACRI2024）開催のお知らせ'
    },
    {
      id: 4,
      date: '2024/04/30',
      category: '学術集会',
      title: '第39回日本生殖免疫学会総会・学術集会開催のお知らせ'
    },
    {
      id: 5,
      date: '2023/08/08',
      category: '学術集会',
      title: '第38回日本生殖免疫学会総会・学術集会開催のお知らせ'
    }
  ];

  const quickLinks = [
    {
      title: '理事長ご挨拶',
      titleEn: 'GREETING',
      href: '/greeting',
      image: '/images/top1.webp'
    },
    {
      title: '学術集会のご案内',
      titleEn: 'CONFERENCE',
      href: '/conference',
      image: '/images/top2.webp'
    },
    {
      title: '表彰実績',
      titleEn: 'AWARDS',
      href: '/awards',
      image: '/images/top3.webp'
    }
  ];

  const upcomingConferences = [
    {
      year: '2025',
      number: '第40回',
      title: '日本生殖免疫学会総会・学術集会',
      president: '伊川 正人',
      affiliation: '大阪大学微生物学研究所',
      href: '/conference#2025'
    },
    {
      year: '2026',
      number: '第41回',
      title: '日本生殖免疫学会総会・学術集会',
      president: '甲賀 かをり',
      affiliation: '千葉大学大学院医学研究院生殖医学講座',
      href: '/conference#2026'
    },
    {
      year: '2027',
      number: '第42回',
      title: '日本生殖免疫学会総会・学術集会',
      president: '永松 健',
      affiliation: '国際医療福祉大学医学部産科婦人科学',
      href: '/conference#2027'
    },
    {
      year: '2028',
      number: '第43回',
      title: '日本生殖免疫学会総会・学術集会',
      president: '福井 淳史',
      affiliation: '空の森クリニック・福島県立医科大学ふくしま子ども・女性医療支援センター',
      href: '/conference#2028'
    }
  ];

  return (
    <>
      <Head>
        <title>日本生殖免疫学会</title>
        <meta name="description" content="日本生殖免疫学会 公式ウェブサイト" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <TopView />

      <div className={styles.container}>

        {/* お知らせと学術刊行雑誌セクション */}
        <section className={styles.fullWidthSection}>
          <div className={styles.sectionContainer}>
            <div className={styles.newsJournalGrid}>
              {/* お知らせ (2カラム分) */}
              <div className={styles.newsColumn}>
                <div className={styles.sectionTitleWrapper}>
                  <h2 className={styles.sectionTitleLeft}>お知らせ</h2>
                  <div className={styles.sectionTitleLine}></div>
                  <p className={styles.sectionTitleEn}>NEWS</p>
                </div>
                <ul className={styles.newsList}>
                  {newsItems.map((item, index) => (
                    <li key={index} className={styles.newsItem}>
                      <Link href={`/news/${item.id}`} className={styles.newsItemLink}>
                        <div className={styles.newsItemContent}>
                          <span className={styles.newsDate}>
                            {item.date}
                          </span>
                          <span className={styles.newsCategory}>
                            {item.category}
                          </span>
                          <h4 className={styles.newsItemTitle}>
                            {item.title}
                          </h4>
                        </div>
                      </Link>
                      {index < newsItems.length - 1 && (
                        <div className={styles.newsDivider}></div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 学術刊行雑誌 (1カラム分) */}
              <div className={styles.journalColumn}>
                {authChecked && !user && (
                  <div>
                    <div className={loginStyles.loginBox} style={{ background: '#f9f9f9', border: '1px solid #e0e0e0', maxWidth: '100%' }}>
                      <h3 className={loginStyles.title}>会員ログイン</h3>
                      <div className={loginStyles.methodSelector}>
                        <button
                          className={`${loginStyles.methodBtn} ${loginMethod === 'email' ? loginStyles.active : ''}`}
                          onClick={() => setLoginMethod('email')}
                        >
                          メールアドレス
                        </button>
                        <button
                          className={`${loginStyles.methodBtn} ${loginMethod === 'id' ? loginStyles.active : ''}`}
                          onClick={() => setLoginMethod('id')}
                        >
                          ID
                        </button>
                      </div>
                      {loginError && <div className={loginStyles.error}>{loginError}</div>}
                      {loginMethod === 'email' && (
                        <form onSubmit={handleEmailLogin} className={loginStyles.form}>
                          <div className={loginStyles.formGroup}>
                            <label htmlFor="home-email">メールアドレス</label>
                            <input
                              type="email"
                              id="home-email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                              placeholder="example@email.com"
                            />
                          </div>
                          <div className={loginStyles.formGroup}>
                            <label htmlFor="home-password">パスワード</label>
                            <input
                              type="password"
                              id="home-password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              required
                              placeholder="パスワードを入力"
                            />
                          </div>
                          <button type="submit" className={loginStyles.submitBtn} disabled={loginLoading}>
                            {loginLoading ? 'ログイン中...' : 'ログイン'}
                          </button>
                        </form>
                      )}
                      {loginMethod === 'id' && (
                        <form onSubmit={handleEmailLogin} className={loginStyles.form}>
                          <div className={loginStyles.formGroup}>
                            <label htmlFor="home-id">会員ID</label>
                            <input
                              type="text"
                              id="home-id"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                              placeholder="会員IDを入力"
                            />
                          </div>
                          <div className={loginStyles.formGroup}>
                            <label htmlFor="home-id-password">パスワード</label>
                            <input
                              type="password"
                              id="home-id-password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              required
                              placeholder="パスワードを入力"
                            />
                          </div>
                          <button type="submit" className={loginStyles.submitBtn} disabled={loginLoading}>
                            {loginLoading ? 'ログイン中...' : 'ログイン'}
                          </button>
                        </form>
                      )}

                      <div className={loginStyles.newMemberSection}>
                        <div className={loginStyles.buttonGroup}>
                          <button
                            className={loginStyles.linkBtn}
                            onClick={() => window.location.href = '/membership/link'}
                          >
                            JSIR連携
                          </button>
                          <button
                            className={loginStyles.registerBtn}
                            onClick={() => window.location.href = '/membership/register'}
                          >
                            新規入会
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {authChecked && user && (
                  <a
                    href="/pdf/学会誌.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.journalButton}
                  >
                    <div className={styles.journalPreviewWrapper}>
                      <PdfThumbnail
                        pdfUrl="/pdf/学会誌.pdf"
                        className={styles.journalThumbnail}
                      />
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 3カラムリッチボタンセクション */}
        <section className={styles.section}>
          <div className={styles.richButtonGrid}>
            {quickLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={styles.richButton}
              >
                <div
                  className={styles.richButtonBackground}
                  style={{ backgroundImage: `url(${link.image})` }}
                ></div>
                <div className={styles.richButtonContent}>
                  <h3 className={styles.richButtonTitle}>{link.title}</h3>
                  <p className={styles.richButtonTitleEn}>{link.titleEn}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.conferencesSection}>
          <div className={styles.conferencesContainer}>
            <div className={styles.conferencesTitleWrapper}>
              <h2 className={styles.conferencesTitle}>今後の学術集会</h2>
              <div className={styles.conferencesTitleLine}></div>
              <p className={styles.conferencesTitleEn}>UPCOMING ACADEMIC MEETINGS</p>
            </div>
            <div className={styles.conferencesList}>
              {upcomingConferences.map((conf, index) => (
                <Link
                  key={index}
                  href={conf.href}
                  className={styles.conferenceCard}
                  style={{
                    '--stagger-index': index,
                    transitionDelay: `${index * 0.1}s`
                  }}
                  ref={(el) => (conferenceCardsRef.current[index] = el)}
                >
                  {conf.year === '2025' && (
                    <div className={styles.conferenceImageWrapper}>
                      <img
                        src="/images/2025.webp"
                        alt="2025年学術集会"
                        className={styles.conferenceImage}
                      />
                    </div>
                  )}
                  <div className={styles.conferenceYear}>{conf.year}</div>
                  <div className={styles.conferenceDetails}>
                    <div className={styles.conferenceHeader}>
                      {conf.number} {conf.title}
                    </div>
                    <div className={styles.conferencePresident}>
                      {conf.president}
                      <span className={styles.conferenceAffiliation}>
                        （{conf.affiliation}）
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
