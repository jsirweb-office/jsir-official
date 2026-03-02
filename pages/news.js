import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import PageWithSidebar from '../components/PageWithSidebar';
import styles from '../styles/Page.module.css';
import newsStyles from '../styles/News.module.css';

export default function News() {
  const [selectedCategory, setSelectedCategory] = useState('すべて');

  const newsItems = [
    {
      id: 1,
      date: '2025/02/13',
      category: '学術集会',
      title: '第40回日本生殖免疫学会総会・学術集会開催のお知らせ',
      content: '第40回日本生殖免疫学会総会・学術集会が2025年12月6日(土)・7日(日)に大会長伊川正人先生(大阪大学微生物学研究所　教授）のもと、大阪大学中之島センターで開催されます。詳しくは第40回日本生殖免疫学会総会・学術集会ホームページをご参照ください。※HPは4月中旬に公開予定です'
    },
    {
      id: 2,
      date: '2024/09/17',
      category: 'アジア生殖免疫学会',
      title: '第2回アジア生殖免疫学会（ACRI2024）開催報告',
      content: '第2回アジア生殖免疫学会（ACRI2024）が2024年9月6日(金)〜8日(日)にChan Woo Park先生を大会長として韓国ソウル近郊の京畿道城南市板橋で開催されました。詳細につきましては報告書をご確認ください。また、アジア生殖免疫学会Young investigator\'s awardの受賞者は下記３名となりました。\n日本医科大学　井野 創 先生\n日本大学医学部　髙田 和秀 先生\n富山大学産科婦人科学講座 協力研究員 / 砺波総合病院 医長　吉田 美保子 先生'
    },
    {
      id: 3,
      date: '2024/07/10',
      category: 'アジア生殖免疫学会',
      title: '第2回アジア生殖免疫学会（ACRI2024）開催のお知らせ',
      content: '第2回アジア生殖免疫学会（ACRI2024）が2024年9月6日(金)〜8日(日)にChan Woo Park先生を大会長として韓国ソウル近郊の京畿道城南市板橋で開催されます。演題募集期間は2024年7月19日までです。詳しくはACRI 2024をご参照ください。なお、日本生殖免疫学会ではアジア生殖免疫学会に参加し、筆頭演者として一般演題発表を行う若手研究者に対するアジア生殖免疫学会Young investigator\'s awardを設立致しました。'
    },
    {
      id: 4,
      date: '2024/04/30',
      category: '学術集会',
      title: '第39回日本生殖免疫学会総会・学術集会開催のお知らせ',
      content: '第39回日本生殖免疫学会総会・学術集会が2024年12月13日(金)・14日(土)に大会長　中島 彰俊先生(富山大学　学術研究部医学系 産科婦人科学講座　教授）のもと、富山国際会議場で開催されます。'
    },
    {
      id: 5,
      date: '2023/08/08',
      category: '学術集会',
      title: '第38回日本生殖免疫学会総会・学術集会開催のお知らせ',
      content: '第38回日本生殖免疫学会総会・学術集会が2023年11月24日(金)・25日(土)に大会長　若山 友彦先生(熊本大学大学院生命科学研究部生体微細構築学講座 教授）のもと、肥後銀行本店ビル大会議室で開催されます。'
    }
  ];

  // カテゴリーの抽出
  const categories = ['すべて', ...new Set(newsItems.map(item => item.category))];

  // フィルタリングされたニュース
  const filteredNews = selectedCategory === 'すべて'
    ? newsItems
    : newsItems.filter(item => item.category === selectedCategory);

  return (
    <>
      <Head>
        <title>お知らせ - 日本生殖免疫学会</title>
      </Head>

      <PageWithSidebar>
        <h1 className={styles.pageTitle}>お知らせ</h1>

        {/* カテゴリーフィルター */}
        <div className={newsStyles.categoryFilter}>
          <div className={newsStyles.categoryButtons}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`${newsStyles.categoryButton} ${selectedCategory === category ? newsStyles.active : ''}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.content}>
          <ul className={newsStyles.newsList}>
            {filteredNews.map((item) => (
              <li key={item.id} className={newsStyles.newsItem}>
                <Link href={`/news/${item.id}`} className={newsStyles.newsLink}>
                  <div className={newsStyles.newsItemContent}>
                    <span className={newsStyles.newsDate}>
                      {item.date}
                    </span>
                    <span className={newsStyles.newsCategory}>
                      {item.category}
                    </span>
                    <h3 className={newsStyles.newsTitle}>
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PageWithSidebar>
    </>
  );
}
