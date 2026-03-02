import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import styles from '../styles/Page.module.css';

export default function Conference() {
  const [openIndex, setOpenIndex] = useState(null);
  const observerRef = useRef(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.fadeInVisible);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    const elements = document.querySelectorAll(`.${styles.fadeInItem}`);
    elements.forEach((el) => observer.observe(el));

    observerRef.current = observer;

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const history = [
    { year: 2024, number: 39, location: '富山県', president: '中島 彰俊', date: '2024年 12月13日(金)〜14日(土)', venue: '富山国際会議場他', note: '一般演題6題' },
    { year: 2023, number: 38, location: '熊本県', president: '若山 友彦', date: '2023年 11月24日(金)〜25日(土)', venue: '肥後銀行 本店ビル 2階大会議室他', note: '一般演題4題' },
    { year: 2022, number: 37, location: '高知県', president: '前田 長正', date: '2022年 11月18日(金)〜19日(土)', venue: '高知県立県民文化ホール グリーンホール他', note: '一般演題6題' },
    { year: 2021, number: 36, location: '東京都', president: '川名 敬', date: '2021年 10月28日(木)〜11月30日(火)', venue: '京王プラザホテル他', note: '第49回日本臨床免疫学会総会と共同開催、ハイブリッド開催、一般演題33題' },
    { year: 2020, number: 35, location: 'WEB', president: '楢原 久司', date: '2020年 11月28日(土)〜12月4日(日)', venue: 'WEB 開催', note: 'ライブ配信 (11/28)、オンデマンド配信 (11/28〜12/4)、一般演題12題' },
    { year: 2019, number: 34, location: '奈良県', president: '小林 浩', date: '2019年 11月13日(水)〜16日(土)', venue: '奈良春日野国際フォーラム甍～I・RA・KA～', note: '第14回国際生殖免疫学会と同時開催、一般演題128題' },
    { year: 2018, number: 33, location: '東京都', president: '滝澤 俊広', date: '2018年 11月24日(土)〜25日(日)', venue: '日本医科大学 千駄木校舎', note: '一般演題39題' },
    { year: 2017, number: 32, location: '東京都', president: '早川 智', date: '2017年 12月2日(土)〜3日(日)', venue: '日本大学医学部 記念講堂、リサーチセンターホール', note: '一般演題36題' },
    { year: 2016, number: 31, location: '兵庫県', president: '山田 秀人', date: '2016年 12月2日(金)〜3日(土)', venue: '神戸国際会議場', note: '一般演題86題' },
    { year: 2015, number: 30, location: '熊本県', president: '片渕 秀隆', date: '2015年 11月21日(金)〜22日(土)', venue: 'くまもと県民交流館パレア', note: '一般演題52題' },
    { year: 2014, number: 29, location: '東京都', president: '藤井 知行', date: '2014年 12月12日(金)〜13日(土)', venue: '伊藤国際学術研究センター', note: '一般演題36題' },
    { year: 2013, number: 28, location: '兵庫県', president: '柴原 浩章', date: '2013年 11月30日(土)〜12月1日(日)', venue: '兵庫医科大学', note: '一般演題40題' },
    { year: 2012, number: 27, location: '大阪府', president: '大槻 勝紀', date: '2012年 12月8日(土)〜9日(日)', venue: '大阪医科大学', note: '一般演題31題' },
    { year: 2011, number: 26, location: '愛知県', president: '杉浦 真弓', date: '2011年 12月2日(金)〜3日(土)', venue: 'ウインクあいち', note: '一般演題38題' },
    { year: 2010, number: 25, location: '大阪府', president: '岡部 勝', date: '2010年 8月28日(土)〜29日(日)', venue: '大阪大学銀杏会館', note: 'International Congress of ImmunologyのSatellite Symposiumと合併開催、一般演題21題、ポスター38題' },
    { year: 2009, number: 24, location: '東京都', president: '竹下 俊行', date: '2009年 11月27日(金)〜28日(土)', venue: '京王プラザホテル 42F 富士', note: '一般演題51題' },
    { year: 2008, number: 23, location: '富山県', president: '齋藤 滋', date: '2008年 12月6日(土)〜7日(日)', venue: '富山国際会議場', note: '一般演題54題' },
    { year: 2007, number: 22, location: '東京都', president: '山本 樹生', date: '2007年 11月30日(金)〜12月1日(土)', venue: '日本大学会館', note: '一般演題36題' },
    { year: 2006, number: 21, location: '東京都', president: '伊藤 正裕', date: '2006年 12月2日(土)〜3日(日)', venue: '東京医科大学病院', note: '一般演題48題' },
    { year: 2005, number: 20, location: '大阪府', president: '神崎 秀陽', date: '2005年 12月2日(金)〜3日(土)', venue: '守口ロイヤルパインズホテル', note: '一般演題40題' },
    { year: 2004, number: 19, location: '神奈川県', president: '石塚 文平', date: '2004年 10月11日(月)〜12日(火)', venue: '山のホテル (箱根)', note: '一般演題37題' },
    { year: 2003, number: 18, location: '山口県', president: '木會 康朗', date: '2003年 11月28日(金)〜29日(土)', venue: '山口大学吉田キャンパス 大学会館', note: '一般演題40題' },
    { year: 2002, number: 17, location: '大阪府', president: '佐治 文隆', date: '2002年 11月29日(金)〜30日(土)', venue: '大阪国際会議場 (グランキューブ大阪)', note: '一般演題43題' },
    { year: 2001, number: 16, location: '東京都', president: '牧野 恒久', date: '2001年 12月7日(金)〜8日(土)', venue: '東海大学校友会館', note: '一般演題42題' },
    { year: 2000, number: 15, location: '東京都', president: '佐藤 嘉平', date: '2000年 12月15日(金)〜16日(土)', venue: '日本大学会館2階 大講堂', note: '一般演題60題' },
    { year: 1999, number: 14, location: '東京都', president: '佐藤 和雄', date: '1999年 12月17日(金)〜18日(土)', venue: '日本大学会館2階 大講堂', note: '一般演題51題' },
    { year: 1998, number: 13, location: '兵庫県', president: '香山 浩二', date: '1998年 12月11日(金)〜12日(土)', venue: '神戸国際会議場', note: '一般演題35題' },
    { year: 1997, number: 12, location: '愛知県', president: '村松 喬', date: '1997年 12月5日(土)〜6日(日)', venue: '名古屋国際会議場', note: '一般演題32題' },
    { year: 1996, number: 11, location: '岩手県', president: '安田 泰久', date: '1996年 12月7日(土)〜8日(日)', venue: '岩手産業文化センターアピオ会議場', note: '一般演題42題' },
    { year: 1995, number: 10, location: '岡山県', president: '田中 啓幹', date: '1995年 12月16日(土)〜17日(日)', venue: '川崎医療福祉大学 (倉敷市)', note: '一般演題48題' },
    { year: 1994, number: 9, location: '東京都', president: '柏木 登', date: '1994年 12月17日(土)〜18日(日)', venue: 'コクヨホール', note: '一般演題34題' },
    { year: 1993, number: 8, location: '奈良県', president: '角田 幸雄', date: '1993年 12月11日(土)〜12日(日)', venue: '奈良県新公会堂', note: '一般演題39題' },
    { year: 1992, number: 7, location: '鹿児島県', president: '永田 行博', date: '1992年 12月10日(木)〜12日(土)', venue: '城山観光ホテル', note: '一般演題54題' },
    { year: 1991, number: 6, location: '東京都', president: '毛利 秀雄', date: '1991年 12月12日(木)〜13日(金)', venue: '野口英世記念会館', note: '日本基礎・医学生殖免疫学会が合併し再出発、一般演題62題' },
    { year: 1990, number: 5, location: '香川県', president: '北条 憲二', date: '1990年 12月6日(木)〜7日(金)', venue: 'アナブキ・インテリジェント・タワー', note: '日本医学生殖免疫学会とのJoint Meeting、一般演題20題' },
    { year: 1989, number: 4, location: '愛知県', president: '友田 豊', date: '1989年 11月28日(火)〜29日(水)', venue: '興和紡績(株)本社ビル (名古屋市)', note: '日本医学生殖免疫学会とのJoint Meeting、一般演題25題' },
    { year: 1988, number: 3, location: '東京都', president: '毛利 秀雄', date: '1988年 12月9日(金)〜10日(土)', venue: 'シオノギ製薬東京支店会議室', note: '一般演題22題' },
    { year: 1987, number: 2, location: '大阪府', president: '谷澤 修', date: '1987年 11月17日(火)〜18日(水)', venue: '大阪メディカルホール', note: '一般演題30題' },
    { year: 1986, number: 1, location: '山形県', president: '及川 胤昭', date: '1986年 12月13日(金)〜14日(土)', venue: '山形グランドホテル', note: '一般演題21題' },
  ];

  return (
    <>
      <Head>
        <title>学術集会 - 日本生殖免疫学会</title>
      </Head>

      <div className={styles.container}>
        <h1 className={styles.pageTitle}>学術集会</h1>

        <div className={styles.content}>
          <ul className={styles.conferenceList}>
            <li className={`${styles.conferenceItem} ${styles.fadeInItem}`}>
              <div className={styles.conferenceDivider}>
                <span className={styles.conferenceYear}>2025</span>
              </div>
              <h3 className={styles.conferenceTitle}>第40回</h3>
              <h3 className={styles.conferenceTitle}>日本生殖免疫学会総会・学術集会</h3>
              <p className={styles.conferencePresident}>会長：伊川正人教授<span className={styles.conferenceOrg}>（大阪大学微生物学研究所）</span></p>
              <p>日時：2025年12月6日(土)～7日(日)</p>
              <p>会場：大阪大学中之島センター</p>
              <p>詳細：<a href="https://egr.biken.osaka-u.ac.jp/jsir40/" target="_blank" rel="noopener noreferrer" className={styles.link}>https://egr.biken.osaka-u.ac.jp/jsir40/</a></p>
            </li>

            <li className={`${styles.conferenceItem} ${styles.fadeInItem}`}>
              <div className={styles.conferenceDivider}>
                <span className={styles.conferenceYear}>2026</span>
              </div>
              <h3 className={styles.conferenceTitle}>第41回</h3>
              <h3 className={styles.conferenceTitle}>日本生殖免疫学会総会・学術集会</h3>
              <p className={styles.conferencePresident}>会長：甲賀かをり教授<span className={styles.conferenceOrg}>（千葉大学大学院医学研究院生殖医学講座）</span></p>
              <p>日時：2026年</p>
              <p>会場：未定</p>
            </li>

            <li className={`${styles.conferenceItem} ${styles.fadeInItem}`}>
              <div className={styles.conferenceDivider}>
                <span className={styles.conferenceYear}>2027</span>
              </div>
              <h3 className={styles.conferenceTitle}>第42回</h3>
              <h3 className={styles.conferenceTitle}>日本生殖免疫学会総会・学術集会</h3>
              <p className={styles.conferencePresident}>会長：永松健教授<span className={styles.conferenceOrg}>（国際医療福祉大学医学部産科婦人科学）</span></p>
              <p>日時：2027年</p>
              <p>会場：未定</p>
            </li>

            <li className={`${styles.conferenceItem} ${styles.fadeInItem}`}>
              <div className={styles.conferenceDivider}>
                <span className={styles.conferenceYear}>2028</span>
              </div>
              <h3 className={styles.conferenceTitle}>第43回</h3>
              <h3 className={styles.conferenceTitle}>日本生殖免疫学会総会・学術集会</h3>
              <p className={styles.conferencePresident}>会長：福井 淳史 先生<span className={styles.conferenceOrg}>（空の森クリニック・福島県立医科大学ふくしま子ども・女性医療支援センター）</span></p>
              <p>日時：2028年</p>
              <p>会場：未定</p>
            </li>
          </ul>
        </div>

        <h2 className={styles.subtitle} style={{ marginTop: '4rem' }}>学術集会の歴史</h2>
        <div className={styles.content}>
          <ul className={styles.accordionList}>
            {history.map((item, index) => (
              <li key={index} className={`${styles.accordionItem} ${styles.fadeInItem}`}>
                <button
                  className={styles.accordionButton}
                  onClick={() => toggleAccordion(index)}
                >
                  <span className={styles.accordionYear}>{item.year}</span>
                  <span className={styles.accordionNumber}>第{item.number}回</span>
                  <span className={styles.accordionLocation}>{item.location}</span>
                  <span className={styles.accordionArrow}>{openIndex === index ? '▼' : '▶'}</span>
                </button>
                {openIndex === index && (
                  <div className={styles.accordionContent}>
                    <p><strong>会長/世話人：</strong>{item.president}</p>
                    <p><strong>開催年・会期：</strong>{item.date}</p>
                    <p><strong>場所：</strong>{item.venue}</p>
                    <p><strong>備考：</strong>{item.note}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
