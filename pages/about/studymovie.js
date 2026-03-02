import Head from 'next/head';
import PageWithSidebar from '../../components/PageWithSidebar';
import styles from '../../styles/Page.module.css';

const videos = [
  {
    title: '産婦人科医向け"研究の扉" ①細胞培養・抗体・検体管理',
    id: 'afAyx0EUK14'
  },
  {
    title: '産婦人科医向け"研究の扉" ②タンパク関連実験',
    id: '0aEPKjIlUn4'
  },
  {
    title: '産婦人科医向け"研究の扉" ③胎盤用いた実験どう進めていくか？',
    id: 'sXhbUFiSEPs'
  },
  {
    title: '産婦人科医向け"研究の扉" ④筋層One third mystery、胎盤形成、オートファジー',
    id: '4FakwnXtfMg'
  }
];

export default function StudyMovie() {
  return (
    <>
      <Head>
        <title>学習教材 - 日本生殖免疫学会</title>
      </Head>

      <PageWithSidebar>
        <h1 className={styles.pageTitle}>学習教材</h1>

        <div className={styles.content}>
          <p style={{ margin: '0 0 2rem', lineHeight: '1.8', color: '#666' }}>
            産婦人科医向け「研究の扉」シリーズの学習動画をご覧いただけます。
          </p>

          <div className={styles.videoGrid}>
            {videos.map((video, index) => (
              <div key={index} className={styles.videoItem}>
                <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%' }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    width="560"
                    height="315"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      border: 'none'
                    }}
                  ></iframe>
                </div>
                <h3>{video.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </PageWithSidebar>
    </>
  );
}
