import Head from 'next/head';
import styles from '../styles/Page.module.css';

export default function Officers() {
  return (
    <>
      <Head>
        <title>学会概要/役員紹介 - 日本生殖免疫学会</title>
      </Head>

      <div className={styles.container}>
        <h1 className={styles.pageTitle}>学会概要/役員紹介</h1>

        <div className={styles.content}>
          <h2 className={styles.subtitle}>学会概要</h2>
          <div className={styles.text}>
            <h3 style={{ fontSize: '1.2rem', color: 'var(--color-blue)', marginBottom: '1rem' }}>事務局</h3>
            <p>日本生殖免疫学会事務局</p>
            <p>〒606-8305</p>
            <p>京都市左京区吉田河原町14</p>
            <p>TEL：075-771-1373</p>
            <p>FAX：075-771-1510</p>
          </div>

          <h2 className={styles.subtitle} style={{ marginTop: '3rem' }}>理事長・常任理事</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>学会役職</th>
                <th>氏名</th>
                <th>所属</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>理事長</td>
                <td>永松　健</td>
                <td>国際医療福祉大学医学部</td>
              </tr>
              <tr>
                <td>副理事長(学術)</td>
                <td>瀧澤　俊広</td>
                <td>日本医科大学</td>
              </tr>
              <tr>
                <td>常任理事(庶務)</td>
                <td>中島　彰俊</td>
                <td>富山大学医学部</td>
              </tr>
              <tr>
                <td>常任理事(会計)</td>
                <td>谷村　憲司</td>
                <td>神戸大学医学部</td>
              </tr>
              <tr>
                <td>常任理事(編集)</td>
                <td>福井　淳史</td>
                <td>兵庫医科大学医学部</td>
              </tr>
              <tr>
                <td>常任理事(渉外)</td>
                <td>根岸　靖幸</td>
                <td>日本医科大学</td>
              </tr>
              <tr>
                <td>常任理事(広報)</td>
                <td>伊川　正人</td>
                <td>大阪大学微生物病研究所</td>
              </tr>
              <tr>
                <td>常任理事(倫理)</td>
                <td>杉浦　真弓</td>
                <td>名古屋市立大学大学院医学研究科</td>
              </tr>
            </tbody>
          </table>

          <h2 className={styles.subtitle} style={{ marginTop: '3rem' }}>理事・監事</h2>
          <div className={styles.text}>
            <p style={{ fontSize: '0.95rem', color: '#666' }}>
              ※理事・監事・評議員の詳細リストについては学会事務局までお問い合わせください。
            </p>
          </div>

          <h2 className={styles.subtitle} style={{ marginTop: '3rem' }}>名誉会員</h2>
          <div className={styles.text}>
            <p>入谷　明（和泉市立総合医療センター）</p>
            <p>毛利　秀雄</p>
            <p>谷澤　修（防衛医科大学校）</p>
            <p>友田　豊（大阪医科大学）</p>
            <p>齋藤　滋（国立大学法人富山大学）</p>
            <p style={{ fontSize: '0.95rem', color: '#666', marginTop: '2rem' }}>
              ※その他名誉会員については学会事務局までお問い合わせください。
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
