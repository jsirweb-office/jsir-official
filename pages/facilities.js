import Head from 'next/head';
import styles from '../styles/Page.module.css';

export default function Facilities() {
  const facilities = [
    { prefecture: '青森県', name: '弘前大学医学部附属病院産婦人科', location: '弘前市' },
    { prefecture: '青森県', name: 'むつ総合病院産科婦人科', location: 'むつ市' },
    { prefecture: '群馬県', name: '社会保険　群馬中央総合病院', location: '前橋市' },
    { prefecture: '東京都', name: '慶應義塾大学病院産婦人科', location: '新宿区' },
    { prefecture: '東京都', name: '国立成育医療研究センター周産期診療部', location: '世田谷区' },
    { prefecture: '東京都', name: '国立成育医療研究センター周産期病態研究部', location: '世田谷区' },
    { prefecture: '東京都', name: '東京慈恵会医科大学附属病院産婦人科', location: '港区' },
    { prefecture: '東京都', name: '東京大学医学部附属病院女性診療科・産科', location: '文京区' },
    { prefecture: '東京都', name: '日本医科大学付属病院女性診療科・産科', location: '文京区' },
    { prefecture: '東京都', name: '日本大学医学部附属板橋病院産婦人科', location: '板橋区' },
    { prefecture: '東京都', name: '国立病院機構東京医療センター産婦人科', location: '目黒区' },
    { prefecture: '神奈川県', name: '杉ウイメンズクリニック', location: '横浜市' },
    { prefecture: '新潟県', name: '新潟大学医歯学総合病院産婦人科', location: '新潟市' },
    { prefecture: '新潟県', name: '新潟県厚生連新潟医療センター婦人科', location: '新潟市' },
    { prefecture: '富山県', name: '富山大学付属病院産婦人科', location: '富山市' },
    { prefecture: '愛知県', name: '青木産婦人科クリニック', location: '名古屋市' },
    { prefecture: '愛知県', name: '名古屋市立大学病院産科婦人科', location: '名古屋市' },
    { prefecture: '大阪府', name: '大阪医科大学附属病院産科・内分泌科', location: '高槻市' },
    { prefecture: '大阪府', name: '大阪大学医学部附属病院産科婦人科', location: '吹田市' },
    { prefecture: '大阪府', name: '大阪府立母子保健総合医療センター', location: '和泉市' },
    { prefecture: '大阪府', name: 'ふじたクリニック', location: '大阪市' },
    { prefecture: '兵庫県', name: '神戸大学医学部附属病院産科婦人科', location: '神戸市' },
    { prefecture: '兵庫県', name: '兵庫医科大学病院生殖医療センター', location: '西宮市' },
    { prefecture: '岡山県', name: '岡山大学病院産科婦人科不育専門外来', location: '岡山市' },
    { prefecture: '岡山県', name: '川崎医科大学産科婦人科学', location: '倉敷市' },
    { prefecture: '広島県', name: '絹谷産婦人科クリニック', location: '広島市' },
    { prefecture: '山口県', name: '山口大学医学部附属病院産科婦人科', location: '宇部市' },
    { prefecture: '長崎県', name: '長崎大学病院産婦人科', location: '長崎市' }
  ];

  return (
    <>
      <Head>
        <title>不育症施設 - 日本生殖免疫学会</title>
      </Head>

      <div className={styles.container}>
        <p className={styles.pageSubtitle}>日本生殖免疫学会所属</p>
        <h1 className={styles.pageTitle}>不育症治療施設</h1>

        <div className={styles.content}>

          <table className={styles.table}>
            <thead>
              <tr>
                <th>都道府県</th>
                <th>施設名</th>
                <th className={styles.hideOnMobile}>所在地</th>
              </tr>
            </thead>
            <tbody>
              {facilities.map((facility, index) => (
                <tr key={index}>
                  <td>{facility.prefecture}</td>
                  <td>{facility.name}</td>
                  <td className={styles.hideOnMobile}>{facility.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
