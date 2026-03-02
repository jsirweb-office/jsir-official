import Head from 'next/head';
import styles from '../styles/Page.module.css';

export default function Greeting() {
  return (
    <>
      <Head>
        <title>ご挨拶 - 日本生殖免疫学会</title>
      </Head>

      <div className={styles.container}>
        <h1 className={styles.pageTitle}>ご挨拶</h1>

        <div className={styles.twoColumnLayout}>
          <div className={styles.mainColumn}>
            <div className={styles.content}>
              <h2 className={styles.subtitle}>日本生殖免疫学会<br />生殖免疫学会の40年とこれからの道のり</h2>

              <div className={styles.text}>
                <p>
                  2024年総会より理事長を拝命しました永松 健です。本学会は昭和56年に生殖免疫研究会として発足し、昭和61年からの日本基礎生殖免疫学会の時代を経て、平成3年からは日本生殖免疫学会として40年以上に渡り脈々と受け継がれてまいりました。本学会は生殖と免疫といういずれも生物にとって根幹となる生命現象について、それらの相互的な関係をテーマとして基礎から臨床の幅広い内容について学術的な議論の場を提供しています。私自身、絨毛細胞と母体免疫細胞が互いに織りなすbiologyに魅せられて研究を続ける中で、本学会の学術集会には大学院生の時代より参加して、そこで繰り広げられる熱い議論に多くの刺激を受けて参りました。
                </p>

                <p>
                  近年、分子標的薬やゲノム医療などの発展により基礎研究における成果がダイレクトに臨床現場に反映される時代に突入したことを強く感じます。本会学術集会で繰り広げられる研究発表においても、将来に診療へと結びつくヒントやアイデアが満載です。活動に参加することで、未来への息吹を身近に感じられるそうした学会としてさらに発展できるよう努めたいと考えております。会員の皆様のご支援よろしくお願いいたします。
                </p>
              </div>

              <div className={styles.signature}>
                <p>2024年2月</p>
                <p>日本生殖免疫学会　理事長</p>
                <p className={styles.name}>永松　健</p>
              </div>
            </div>
          </div>

          <div className={styles.sideColumn}>
            <div className={styles.profileSidebar}>
              <h3 className={styles.profileTitle}>経歴</h3>
              <p className={styles.profileIntro}>
                東京大学医学部医学科を卒業後、関連病院での勤務、ミズーリ州立大学コロンビア校産婦人科学研究室での活動を経て、2012年より東京大学医学部附属病院の女性診療科・産科講師を務める。周産期診療に加えて不育症、母子感染症に対する診療にも経験が深い。研究分野では、生殖免疫学、周産期疾患に関して幅広い研究実績がある。
              </p>

              <div className={styles.profileSection}>
                <h4>資格・学会・役職</h4>
                <ul className={styles.noBullet}>
                  <li>日本産科婦人科学会　産婦人科専門医・指導医</li>
                  <li>日本人類遺伝学会　臨床遺伝専門医</li>
                  <li>日本周産期・新生児医学会　母体・胎児専門医</li>
                  <li>日本超音波医学会　超音波専門医</li>
                  <li>東京大学医学部附属病院　女性診療科・産科　准教授</li>
                  <li>日本産科婦人科学会　学術委員会主務幹事、倫理委員会主務幹事、周産期委員会委員</li>
                  <li>日本超音波医学会　代議員</li>
                  <li>日本周産期・新生児医学会　学術委員会委員</li>
                  <li>日本妊娠高血圧学会　評議員</li>
                  <li>日本生殖免疫学会　評議員・学会誌編集委員</li>
                </ul>
              </div>

              <div className={styles.profileSection}>
                <h4>略歴</h4>
                <ul className={styles.noBullet}>
                  <li>1999年　東京大学医学部医学科卒業</li>
                  <li>1999年　東京大学医学部附属病院研修医</li>
                  <li>2000年　関連病院の産婦人科にて研修</li>
                  <li>2002年　東京大学大学院医学系研究科　生殖発達加齢医学 博士過程にて博士号取得</li>
                  <li>2006年　社会保険中央病院産婦人科</li>
                  <li>2007年　東京大学医学部附属病院　助教</li>
                  <li>2008年　ミズーリ州立大学コロンビア校 招聘研究員として基礎研究に従事</li>
                  <li>2010年　東京大学医学部附属病院　女性外科　助教</li>
                  <li>2014年　東京大学医学部附属病院　女性診療科・産科　講師</li>
                  <li>2016年　東京大学医学部附属病院　女性診療科・産科　准教授</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
