import Head from 'next/head';
import PageWithSidebar from '../../components/PageWithSidebar';
import styles from '../../styles/Page.module.css';

export default function Office() {

  return (
    <>
      <Head>
        <title>事務局 - 日本生殖免疫学会</title>
      </Head>

      <PageWithSidebar>
        <h1 className={styles.pageTitle}>事務局</h1>

        <div className={styles.content}>
          <div style={{
            padding: '2rem',
            background: '#f9f9f9',
            borderLeft: '4px solid var(--color-blue)',
            marginBottom: '3rem'
          }}>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              color: 'var(--color-blue)',
              marginBottom: '1.5rem'
            }}>
              日本生殖免疫学会事務局
            </h2>
            <div style={{ lineHeight: 1.8, color: '#333' }}>
              <p style={{ margin: '0.5rem 0' }}>〒606-8305</p>
              <p style={{ margin: '0.5rem 0' }}>京都市左京区吉田河原町14</p>
              <p style={{ margin: '0.5rem 0' }}>TEL：075-771-1373</p>
              <p style={{ margin: '0.5rem 0' }}>FAX：075-771-1510</p>
            </div>
          </div>

          <p style={{ margin: '0 0 3rem', lineHeight: '1.8', color: '#666' }}>
            事務局へのお問い合わせは、上記の連絡先までお願いいたします。
          </p>
        </div>
      </PageWithSidebar>
    </>
  );
}
