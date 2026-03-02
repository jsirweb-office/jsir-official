import Head from 'next/head';
import styles from '../styles/Page.module.css';

export default function Related() {
  const domesticLinks = [
    { name: '日本産科婦人科学会', url: '#' },
    { name: '日本生殖医学会', url: '#' },
    { name: '日本泌尿器科学会', url: '#' },
    { name: '日本卵子学会', url: '#' },
    { name: '日本免疫学会', url: '#' },
    { name: '日本内分泌学会', url: '#' },
    { name: '日本獣医学会', url: '#' },
    { name: '日本受精着床学会', url: '#' },
    { name: '日本アンドロロジー学会', url: '#' },
    { name: '日本繁殖生物学会', url: '#' }
  ];

  const internationalLinks = [
    {
      name: 'International Society for Immunology of Reproduction (ISIR)',
      name_jp: '国際生殖免疫学会',
      url: '#'
    },
    {
      name: 'American Society for Reproductive Immunology (ASRI)',
      name_jp: '米国生殖免疫学会',
      url: '#'
    }
  ];

  const resourceLinks = [
    { name: '大学病院医療情報ネットワーク（UMIN）', url: '#' },
    { name: 'ReaD研究開発資源総合ディレクトリ', url: '#' },
    { name: 'JREC-IN（研究者人材データベース）', url: '#' },
    { name: '文科省', url: '#' },
    { name: '日本学術振興会', url: '#' },
    { name: '厚労省', url: '#' },
    { name: 'NCBI Pub Med', url: '#' },
    { name: 'The JACKSON Laboratory', url: '#' },
    { name: 'ATCC', url: '#' },
    { name: 'Japan Science and Technology Information Aggrigator, Electonic（科学技術情報発信・流通総合システム）', url: '#' }
  ];

  return (
    <>
      <Head>
        <title>関連学会 - 日本生殖免疫学会</title>
      </Head>

      <div className={styles.container}>
        <h1 className={styles.pageTitle}>関連学会</h1>

        <div className={styles.content}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 600,
            color: '#333',
            marginBottom: '1.5rem',
            paddingBottom: '0.75rem',
            borderBottom: '2px solid var(--color-blue)'
          }}>
            関連学会（国内）のサイト
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
            marginBottom: '3rem'
          }}>
            {domesticLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  padding: '1rem 1.5rem',
                  backgroundColor: 'var(--color-blue)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#003d82'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-blue)'}
              >
                {link.name}
              </a>
            ))}
          </div>

          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 600,
            color: '#333',
            marginBottom: '1.5rem',
            paddingBottom: '0.75rem',
            borderBottom: '2px solid var(--color-blue)'
          }}>
            関連学会（国外）のサイト
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
            marginBottom: '3rem'
          }}>
            {internationalLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  padding: '1rem 1.5rem',
                  backgroundColor: 'var(--color-blue)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer',
                  lineHeight: '1.6'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#003d82'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-blue)'}
              >
                <div>{link.name_jp}</div>
                <div style={{ fontSize: '0.85rem', marginTop: '0.25rem', opacity: 0.9 }}>
                  {link.name}
                </div>
              </a>
            ))}
          </div>

          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: 600,
            color: '#333',
            marginBottom: '1.5rem',
            paddingBottom: '0.75rem',
            borderBottom: '2px solid var(--color-blue)'
          }}>
            情報資源/文献検索
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem'
          }}>
            {resourceLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  padding: '1rem 1.5rem',
                  backgroundColor: 'var(--color-blue)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  fontSize: '0.95rem',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#003d82'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-blue)'}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
