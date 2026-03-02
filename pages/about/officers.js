import Head from 'next/head';
import PageWithSidebar from '../../components/PageWithSidebar';
import styles from '../../styles/Page.module.css';

export default function Officers() {
  const officersGrouped = {
    '理事長': [
      { name: '永松 健', affiliation: '国際医療福祉大学医学部' }
    ],
    '副理事長': [
      { name: '瀧澤 俊広', affiliation: '日本医科大学', role: '学術' }
    ],
    '常任理事': [
      { name: '中島 彰俊', affiliation: '富山大学医学部', role: '庶務' },
      { name: '谷村 憲司', affiliation: '神戸大学医学部', role: '会計' },
      { name: '福井 淳史', affiliation: '兵庫医科大学医学部', role: '編集' },
      { name: '根岸 靖幸', affiliation: '日本医科大学', role: '渉外' },
      { name: '伊川 正人', affiliation: '大阪大学微生物病研究所', role: '広報' },
      { name: '杉浦 真弓', affiliation: '名古屋市立大学大学院医学研究科', role: '倫理' }
    ],
    '理事': [
      { name: '相澤 志保子', affiliation: '日本大学医学部' },
      { name: '伊藤 理廣', affiliation: '社会保険群馬中央総合病院' },
      { name: '大須賀 穣', affiliation: '東京大学医学部附属病院' },
      { name: '大道 正英', affiliation: '大阪医科薬科大学' },
      { name: '尾畑 やよい', affiliation: '東京農業大学' },
      { name: '川名 敬', affiliation: '日本大学医学部' },
      { name: '木村 正', affiliation: '大阪大学大学院医学系研究科' },
      { name: '木村 直子', affiliation: '山形大学大学院農学研究科' },
      { name: '工藤 美樹', affiliation: '広島大学医学部' },
      { name: '甲賀 かをり', affiliation: '千葉大学大学院医学研究院' },
      { name: '島田 昌之', affiliation: '広島大学大学院' },
      { name: '下屋 浩一郎', affiliation: '川崎医科大学' },
      { name: '白砂 孔明', affiliation: '東京農業大学' },
      { name: '杉 俊隆', affiliation: '杉ウイメンズクリニック' },
      { name: '杉野 法広', affiliation: '山口大学医学部' },
      { name: '高橋 宏典', affiliation: '自治医科大学' },
      { name: '田中 宏幸', affiliation: '兵庫医科大学 医学部' },
      { name: '出口 雅士', affiliation: '神戸大学大学院医学研究科' },
      { name: '寺田 幸弘', affiliation: '秋田大学大学院医学系研究科医学専攻' },
      { name: '中塚 幹也', affiliation: '岡山大学大学院保健学研究科' },
      { name: '奈須 家栄', affiliation: '大分大学' },
      { name: '成瀬 勝彦', affiliation: '獨協医科大学' },
      { name: '原田 省', affiliation: '鳥取大学医学部' },
      { name: '平井 宗一', affiliation: '日本大学医学部' },
      { name: '藤原 浩', affiliation: '金沢大学 医薬保健研究域医学系分子移植学' },
      { name: '前田 長正', affiliation: '高知大学' },
      { name: '吉野 修', affiliation: '北里大学' },
      { name: '若山 友彦', affiliation: '熊本大学大学院生命科学研究部' }
    ],
    '監事': [
      { name: '柴原 浩章', affiliation: '英ウィメンズクリニック' },
      { name: '伊藤 正裕', affiliation: '東京医科大学人体構造学分野' }
    ],
    '評議員': [
      { name: '荒木 慶彦', affiliation: '順天堂大学大学院医学研究科' },
      { name: '石橋 宰', affiliation: '大阪府立大学大学院生命環境科学研究科 応用生命科学専攻' },
      { name: '泉谷 知明', affiliation: '高知大学' },
      { name: '市川 剛', affiliation: '日本医大北総病院' },
      { name: '入山 高行', affiliation: '東京大学医学部附属病院' },
      { name: '蝦名 康彦', affiliation: '北海道大学大学院保健科学研究院' },
      { name: '太田 邦明', affiliation: '那須赤十字病院' },
      { name: '岡田 弘', affiliation: '獨協医科大学越谷病院' },
      { name: '小川 夕輝', affiliation: '東京医科大学' },
      { name: '沖 利通', affiliation: '鹿児島大学病院' },
      { name: '尾崎 康彦', affiliation: '名古屋市立大学大学院医学研究科' },
      { name: 'カーン カレク', affiliation: '京都府立医科大学 産婦人科教室' },
      { name: '片野 衣江', affiliation: '産婦人科かたのクリニック' },
      { name: '鎌田 泰彦', affiliation: '岡山大学大学院医歯学総合研究科' },
      { name: '上浦 祥司', affiliation: '大阪府立病院機構大阪国際がんセンター' },
      { name: '河野 康志', affiliation: '大分大学医学部' },
      { name: '木村 文則', affiliation: '奈良県立医科大学' },
      { name: '曲 寧', affiliation: '東海大学医学部基礎医学系' },
      { name: '日下部 健', affiliation: '山口大学農学部獣医学科' },
      { name: '熊澤 惠一', affiliation: '東京大学医学部附属病院' },
      { name: '黒田 惠司', affiliation: '杉山産婦人科 新宿' },
      { name: '桑原 慶充', affiliation: '日本医科大学' },
      { name: '小林 護', affiliation: '木場公園クリニック' },
      { name: '坂本 泰樹', affiliation: 'カノヤトラベルメディカ' },
      { name: '佐々木 泰', affiliation: '厚生連高岡病院' },
      { name: '里見 操緒', affiliation: '東府中病院' },
      { name: '島 友子', affiliation: '富山大学医学部', role: '庶務幹事' },
      { name: '島田 茂樹', affiliation: '医療法人マミーズクリニック' },
      { name: '髙田 和秀', affiliation: '日本大学医学部病態病理学系微生物学分野', role: '庶務幹事' },
      { name: '高見澤 聡', affiliation: '杉山産婦人科 新宿' },
      { name: '谷井 一郎', affiliation: '富山大学大学院' },
      { name: '千島 史尚', affiliation: '日本大学医学部' },
      { name: '筒井 建紀', affiliation: 'JCHO大阪病院' },
      { name: '寺山 隼人', affiliation: '東海大学医学部' },
      { name: '徳永 葉', affiliation: '徳永医院' },
      { name: '内藤 宗和', affiliation: '愛知医科大学医学部' },
      { name: '中川 浩次', affiliation: '杉山産婦人科 新宿' },
      { name: '鍋田 基生', affiliation: '医療法人ヒューマンリプロダクション つばきウイメンズクリニック' },
      { name: '藤井 俊策', affiliation: 'エフ.クリニック' },
      { name: '松林 秀彦', affiliation: 'リプロダクションクリニック大阪' },
      { name: '松本 浩道', affiliation: '宇都宮大学農学部' },
      { name: '三室 卓久', affiliation: 'みむろウィメンズクリニック' },
      { name: '本村 健一郎', affiliation: '国立成育医療研究センター' },
      { name: '柳 由紀', affiliation: '西砂川病院' },
      { name: '山下 隆博', affiliation: '総合母子保健センター愛育病院' },
      { name: '山本 哲史', affiliation: '徳島市民病院' },
      { name: '山谷 文乃', affiliation: '兵庫医科大学 医学部', role: '編集幹事' },
      { name: '吉武 洋', affiliation: '順天堂大学大学院' },
      { name: '脇本 裕', affiliation: '兵庫医科大学 医学部' },
      { name: '李 忠連', affiliation: '東京医科大学 人体構造学分野' }
    ],
    '名誉会員': [
      { name: '入谷 明', affiliation: '和泉市立総合医療センター' },
      { name: '毛利 秀雄', affiliation: '' },
      { name: '谷澤 修', affiliation: '防衛医科大学校' },
      { name: '友田 豊', affiliation: '大阪医科大学' },
      { name: '園田 俊郎', affiliation: '' },
      { name: '森 純一', affiliation: '名古屋大学' },
      { name: '柏木 登', affiliation: '関西医科大学' },
      { name: '三河 春樹', affiliation: '' },
      { name: '永田 行博', affiliation: '近畿大学' },
      { name: '村松 喬', affiliation: '' },
      { name: '牧野 恒久', affiliation: '愛寿会同仁病院内' },
      { name: '星 元紀', affiliation: '' },
      { name: '久保 春海', affiliation: 'フィオーレ第一病院' },
      { name: '森 庸厚', affiliation: '鹿児島大学医学部' },
      { name: '佐治 文隆', affiliation: '放送大学' },
      { name: '梅咲 直彦', affiliation: '大阪大学微生物病研究所' },
      { name: '神崎 秀陽', affiliation: '市立芦屋病院' },
      { name: '田中 憲一', affiliation: '春日部市立医療センター' },
      { name: '石塚 文平', affiliation: '医療法人社団 ローズレディースクリニック' },
      { name: '藤野 敏則', affiliation: '' },
      { name: '平松 祐司', affiliation: '岡山市立市民病院' },
      { name: '岡部 勝', affiliation: '公立学校共済組合四国中央病院' },
      { name: '鎌田 正晴', affiliation: '' },
      { name: '苛原 稔', affiliation: '徳島大学大学院' },
      { name: '金山 尚裕', affiliation: '九州栄養福祉大学' },
      { name: '木曽 康郎', affiliation: '' },
      { name: '古谷 健一', affiliation: '防衛医科大学校病院' },
      { name: '山本 樹生', affiliation: '地方独立行政法人 岡山市立総合医療センター' },
      { name: '大槻 勝紀', affiliation: '静岡医療科学専門大学校' },
      { name: '片淵 秀隆', affiliation: 'くまもと森都総合病院' },
      { name: '小林 浩', affiliation: '' },
      { name: '古山 将康', affiliation: '医療法人藤井会 石切生喜病院' },
      { name: '高桑 好一', affiliation: '新潟県厚生連新潟医療センター' },
      { name: '齋藤 滋', affiliation: '国立大学法人富山大学' },
      { name: '竹下 俊行', affiliation: '竹下レディスクリニック' },
      { name: '楢原 久司', affiliation: '大分大学医学部' },
      { name: '藤井 知行', affiliation: '山王病院産婦人科女性医療センター' },
      { name: '山田 秀人', affiliation: '医療法人渓仁会手稲渓仁会病院' },
      { name: '早川 智', affiliation: '日本大学医学部病態病理学系微生物学分野' }
    ]
  };

  const pastPresidents = [
    { period: '2001年～2004年', name: '香山 浩二' },
    { period: '2005年～2006年', name: '牧野 恒久' },
    { period: '2007年～2008年', name: '佐藤 嘉平' },
    { period: '2009年～2012年', name: '山本 樹生' },
    { period: '2013年～2016年', name: '齋藤 滋' },
    { period: '2017年～2020年', name: '柴原 浩章' },
    { period: '2021年～2022年', name: '伊藤 正裕' },
    { period: '2022年11月～2023年1月', name: '前田 長正' },
    { period: '2023年1月～2023年11月', name: '前田 長正（代理 柴原 浩章）' },
    { period: '2023年11月～', name: '永松 健' }
  ];

  return (
    <>
      <Head>
        <title>役員紹介 - 日本生殖免疫学会</title>
      </Head>

      <PageWithSidebar>
        <h1 className={styles.pageTitle}>役員紹介</h1>

        <div className={styles.content}>
          <p style={{ margin: '0 0 1.5rem', lineHeight: '1.8', color: '#666' }}>
            日本生殖免疫学会の役員をご紹介します。
          </p>

          {Object.entries(officersGrouped).map(([position, members], groupIndex) => (
            <div key={groupIndex} style={{ marginBottom: '2rem' }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 600,
                color: '#333',
                marginBottom: '1rem',
                paddingBottom: '0.5rem',
                borderBottom: '2px solid var(--color-blue)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                {position}
                <span style={{ fontSize: '0.875rem', fontWeight: 400, color: '#999' }}>
                  （{members.length}名）
                </span>
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '0.75rem 1rem'
              }}>
                {members.map((member, index) => (
                  <div key={index} style={{
                    padding: '0.5rem 0'
                  }}>
                    <div style={{
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      color: '#333',
                      marginBottom: '0.3rem'
                    }}>
                      {member.name}
                      {member.role && (
                        <span style={{
                          fontSize: '0.875rem',
                          fontWeight: 400,
                          color: '#666',
                          marginLeft: '0.5rem'
                        }}>
                          （{member.role}）
                        </span>
                      )}
                    </div>
                    {member.affiliation && (
                      <div style={{
                        fontSize: '0.9rem',
                        color: '#666',
                        lineHeight: 1.5
                      }}>
                        {member.affiliation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div style={{ marginTop: '2rem' }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: 600,
              color: '#333',
              marginBottom: '1rem',
              paddingBottom: '0.5rem',
              borderBottom: '2px solid var(--color-blue)'
            }}>
              歴代理事長
            </h2>

            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '0.95rem'
            }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{
                    padding: '0.75rem',
                    textAlign: 'left',
                    fontWeight: 600,
                    color: '#333',
                    backgroundColor: '#f9f9f9'
                  }}>
                    名前
                  </th>
                  <th style={{
                    padding: '0.75rem',
                    textAlign: 'left',
                    fontWeight: 600,
                    color: '#333',
                    backgroundColor: '#f9f9f9'
                  }}>
                    任期
                  </th>
                </tr>
              </thead>
              <tbody>
                {pastPresidents.map((president, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{
                      padding: '0.75rem',
                      color: '#333'
                    }}>
                      {president.name}
                    </td>
                    <td style={{
                      padding: '0.75rem',
                      color: '#666'
                    }}>
                      {president.period}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageWithSidebar>
    </>
  );
}
