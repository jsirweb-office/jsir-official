import Head from 'next/head';
import styles from '../styles/Page.module.css';

export default function Awards() {
  const awardsList = [
    {
      year: '2024',
      awards: [
        { title: '子宮内膜組織培養を用いた生体外着床・胚発生システムの新規開発', affiliation: '大阪大学微生物病研究所', name: '平岡　毅大', type: 'JRI賞' },
        { title: '卵巣顆粒膜細胞はTrehalose処理によってAutophagy活性化とRubicon発現抑制が生じ、酸化ストレスに対する細胞生存能が向上する', affiliation: '富山大学', name: '山田　清貴', type: '学会賞' },
        { title: 'トランスフェリン受容体(Tfrc)遺伝子欠損マウスは，精子形成および受精異常を伴う雄性不妊の表現型を示す', affiliation: '麻布大学大学院', name: '植原　紗季', type: '学会賞' }
      ]
    },
    {
      year: '2023',
      awards: [
        { title: 'p62 は子宮頸癌の放射線治療効果の予測マーカーおよび補助治療のターゲットとなりうる', affiliation: '富山大学　産科婦人科教室', name: '吉田 美保子', type: 'JRI賞' },
        { title: '薬剤評価に向けたLDHC ヒト化マウスの作製と解析', affiliation: '大阪大学　微生物病研究所　遺伝子機能解析分野', name: '飯田 理恵', type: '学会賞' },
        { title: '前立腺癌細胞の細胞間輸送体を介した long non-coding RNA の細胞外分泌', affiliation: '日本医科大学　分子解剖学', name: '野口 隼矢', type: '学会賞' }
      ]
    },
    {
      year: '2022',
      awards: [
        { title: 'NLRP3 は精漿免疫応答を制御し妊娠成立を促進させる', affiliation: '東京農業大学大学院 農学研究科', name: '佐野 宙矢', type: 'JRI賞' },
        { title: '精巣分泌因子Ts-1はルミクリンシグナル伝達を介した雄の妊孕性制御に必須である', affiliation: '大阪大学微生物病研究所 遺伝子機能解析分野、科学技術振興機構さきがけ', name: '淨住 大慈', type: '学会賞' },
        { title: '子宮頸管熟化制御における抗炎症性蛋白プログラニュリンの役割', affiliation: '東京大学医学部附属病院 女性診療科・産科', name: '秋葉 直也', type: '学会賞' }
      ]
    },
    {
      year: '2021',
      awards: [
        { title: 'がん微小環境における脂質代謝の制御は、抗腫瘍免疫応答を増強し、抗PD-1抗体の効果を増強する', affiliation: '日本大学 医学部 機能形態学系生体構造医学分野', name: '加藤 侑希', type: 'JRI賞' },
        { title: '妊娠高血圧腎症モデルマウスにおける子宮内での胎仔脳の炎症亢進と出生仔の高次脳機能障害の発生', affiliation: '東京大学 産婦人科', name: '加藤 喜久', type: '学会賞' },
        { title: 'マウス異系妊娠において、抹消誘導性父親抗原特異的Treg細胞は母児境界面で増殖する', affiliation: '富山大学 産婦人科', name: '荒石 康平', type: '学会賞' }
      ]
    },
    {
      year: '2020',
      awards: [
        { title: '母体炎症による胎児ミクログリア動態の変化は生後発達期まで持続する', affiliation: '神戸大学大学院医学研究科外科系講座　産科婦人科学分野', name: '尾崎 可奈', type: 'JRI賞' },
        { title: 'CD206陽性M2 Macrophageは子宮内膜症の増悪因子であり、新たな治療標的である', affiliation: '手稲渓仁会病院　産婦人科', name: '小野 洋輔', type: '学会賞' },
        { title: '妊娠高血圧症候群において酸化ストレスはNrf2シグナルを介してオートタキシンの発現を促す', affiliation: '東京大学大学院医学系研究科　生殖・発達・加齢医学専攻', name: '柳澤 愛実', type: '学会賞' }
      ]
    },
    {
      year: '2019',
      awards: [
        { title: 'Risk factors and outcomes of recurrent pregnancy loss in Japan', affiliation: '富山大学 産科婦人科学講座', name: '森田恵子', type: 'JRI賞' },
        { title: 'miR-675-5p generated from lncRNA H19 accelerates the invasive ability of extravillous trophoblasts', affiliation: '日本医科大学 分子解剖学', name: '小古山 学', type: '学会賞' },
        { title: 'Maternal erythrocyte ENT1-mediated oxygen delivery is necessary for adequate placental oxygenation and fetal growth', affiliation: '東京大学 産科婦人科学教室', name: '佐山 晴亮', type: '学会賞' }
      ]
    },
    {
      year: '2018',
      awards: [
        { title: '免疫寛容を受けていない精巣抗原遺伝子の同定', affiliation: '東京医科大学　人体構造学分野', name: '永堀 健太', type: 'JRI賞' },
        { title: '糖脂質抗原α-galactosylceramideによって活性化された樹状細胞、invariant natural killer T細胞はマウス流産を引き起こす', affiliation: '日本医科大学　微生物学免疫学', name: '根岸 靖幸', type: '学会賞' },
        { title: '娠高血圧症腎症患者で高い発現を示すS100A9は胎盤および臍帯静脈内皮細胞においてNLRP3依存的に IL-1βおよびsEng分泌を促進する', affiliation: '東京農業大学　農学部　家畜繁殖学研究室', name: '尾関 綾衣', type: '学会賞' }
      ]
    },
    {
      year: '2017',
      awards: [
        { title: 'ヒト、マウスにおける無菌性炎症を機転とする流早産の発症と自然免疫の役割', affiliation: '日本医科大学 微生物学・免疫学教室', name: '根岸靖幸', type: 'JRI賞' },
        { title: '妊娠高血圧腎症胎盤におけるオートファジー不全とトランスサイレチン蓄積の関与', affiliation: '富山大学 産科婦人科学教室', name: '中島彰俊', type: '学会賞' },
        { title: '卵胞発育にはM1 macrophageが関与し、着床にはM2 macrophageが必須である', affiliation: '富山大学 産科婦人科', name: '小野洋輔', type: '学会賞' }
      ]
    },
    {
      year: '2016',
      awards: [
        { title: 'NKG2D欠損マウスにおける胎盤形成と組織再生機構の検討', affiliation: '北海道大学 病理学講座分子病理学分野', name: '大塚紀幸', type: 'JRI賞' },
        { title: 'タイムラプスを用いた子宮内膜症腹腔免疫担当細胞の動態評価', affiliation: '高知大学 産科婦人科', name: '泉谷知明', type: '学会賞' },
        { title: 'マウスアロ交配では精漿のプライミングにより免疫寛容誘導性樹状細胞が誘導され父親抗原特異的Treg細胞を増加させる', affiliation: '富山大学 産婦人科', name: '牛島明美', type: '学会賞' }
      ]
    },
    {
      year: '2015',
      awards: [
        { title: '胎盤でのCD73依存的なアデノシンの過剰蓄積とA2Bアデノシン受容体の活性化が妊娠高血圧腎症の発症に関与する', affiliation: '東京大学 産婦人科', name: '入山 高行', type: 'JRI賞' },
        { title: 'β2グリコプロテインⅠ/MHCクラスⅡ複合体が抗リン脂質抗体症候群の病態に関連する', affiliation: '大阪大学 微生物病研究所 免疫化学分野', name: '谷村 憲司', type: '学会賞' },
        { title: '着床における低酸素誘導因子HIFの意義', affiliation: '東京大学 産婦人科', name: '松本玲央奈', type: '学会賞' }
      ]
    },
    {
      year: '2014',
      awards: [
        { title: '分娩後子宮に存在する老化細胞の除去機構と次回妊娠への影響', affiliation: '東京大学産婦人科', name: '江頭 真宏', type: 'JRI賞' },
        { title: 'Bio-nanocapsule(BNC)を用いた子宮局所への新しいdrug delivery systemの構築', affiliation: '大阪大学大学院 医学系研究科産婦人科', name: '小泉 花織', type: '学会賞' },
        { title: 'リゾフォスファチジン酸系は絨毛細胞において血管新生関連因子の発現を誘導する', affiliation: '東京大学 産婦人科', name: '市川麻祐子', type: '学会賞' }
      ]
    },
    {
      year: '2013',
      awards: [
        { title: '精巣内インターロイキン-35の役割', affiliation: '東海大学医学部基礎医学系生体構造機能学', name: '寺山隼人', type: '学会賞' },
        { title: '習慣流産において25(OH)ビタミンDは末梢血NK細胞を抑制する', affiliation: '慶應義塾大学医学部産婦人科', name: '太田邦明', type: '学会賞' },
        { title: '子宮内膜症の発生・進展における腹腔M2マクロファージと子宮内膜間質細胞の細胞間相互作用', affiliation: '熊本大学大学院生命科学研究部　産科婦人科学分野', name: '伊藤史子', type: '学会賞' }
      ]
    },
    {
      year: '2012',
      awards: [
        { title: 'EB13（Epstein-Barr virus-induced gene-3）ノックアウトマウスにおける精巣免疫微小環境について', affiliation: '東京医科大学　人体構造学講座', name: '寺山　隼人', type: '学会賞' },
        { title: '妊娠マウスにおける樹状細胞亜分画変動とIL-12産生', affiliation: '日本医科大学医学部　微生物免疫学教室', name: '根岸　靖幸', type: '学会賞' },
        { title: '生きたマウス精子における受精過程での卵―精子融合必須因子IZUMO1の動態', affiliation: '大阪大学　免疫学フロンティア研究センター', name: '佐藤　裕公', type: '学会賞' }
      ]
    },
    {
      year: '2011',
      awards: [
        { title: '精漿によるプライミングにより着床直前から父親高原特異的制御性T細胞が増加する', affiliation: '富山大学　産婦人科', name: '島　友子', type: '学会賞' },
        { title: 'セルトリ細胞特異的な肝細胞増殖因子受容体欠損による精子形成障害', affiliation: '金沢大学　医薬保健研究域医学系組織発達構築学分野', name: '若山　友彦', type: '学会賞' },
        { title: 'マウスを用いた雌性生殖器内移動から受精にいたる生死のライブイメージング', affiliation: '大阪大学　微生物研究所', name: '室　悠子', type: '学会賞' },
        { title: '反復流産病態における妊娠初期脱落膜中マクロファージのcathepsin Eの役割', affiliation: '名古屋市立大学　産科婦人科', name: '後藤　志信', type: '学会賞' }
      ]
    },
    {
      year: '2010',
      awards: [
        { title: 'Role of Escherichia coli(E.coli) and Toll-like receptor-4 (TLR4) in endometriosis', affiliation: '長崎大学産科婦人科学教室', name: 'Khaleque N Khan', type: '学会賞' },
        { title: 'Placenta specific gene manipulation and its application for the study of preeclampsia', affiliation: '大阪大学　産科婦人科学教室', name: '熊澤恵一', type: '学会賞' },
        { title: 'Kinetics and internal balance of two distinct subsets of murine dendritic cells during pregnancy', affiliation: '日本医科大学　産科婦人科学教室', name: '根岸靖幸', type: '学会賞' }
      ]
    },
    {
      year: '2009',
      awards: [
        { title: '周排卵期のマウス卵巣における、ケモカインCCL11(Eotaxin 1)の発現および局在解析', affiliation: '日本医科大学産科婦人科学教室', name: '桑原慶充', type: '学会賞' },
        { title: '緑色蛍光を発する先体部分と赤色蛍光を発する尾部をもつトランスジェニック精子の作製と先体反応の輸卵管内におけるin vivoイメージング', affiliation: '大阪大学微生物研究所', name: '室　悠子', type: '学会賞' },
        { title: '妊娠子宮には胎児抗原特異的制御性Ｔ細胞が増加する', affiliation: '富山大学医学部産科婦人科学教室', name: '島　友子', type: '学会賞' }
      ]
    },
    {
      year: '2008',
      awards: [
        { title: '絨毛細胞上に存在するリン脂質抗原提示分子「CD1d」を介したb2glycoprotein1依存性抗リン脂質抗体による新規流産メカニズムに関する検討', affiliation: '東京大学産科婦人科学教室', name: '岩澤有希', type: '学会賞' },
        { title: '好中球、単球、Ｔ細胞から産生されるIL-17はTNFaと相乗的に作用し羊膜上皮、間葉系細胞からIL-8産生を亢進させる', affiliation: '富山大学産科婦人科学教室', name: '伊藤実香', type: '学会賞' },
        { title: '子宮内膜におけるP2RY14を介した新たな粘膜防御機構', affiliation: '慶應大学産科婦人科学教室　けいゆう病院', name: '荒瀬　透', type: '学会賞' }
      ]
    },
    {
      year: '2007',
      awards: [
        { title: 'マウス精巣におけるERM(ezrin/radixin/moesin)蛋白質ファミリーの発現局在と機能解析', affiliation: '金沢大学大学院医学系研究科　組織発達構築学', name: '若山友彦', type: '学会賞' },
        { title: '子宮内膜症病巣におけるプロスタグランデインE合成酵素（PEGS）の発現と臨床的パラメータとの関連', affiliation: '日本大学医学部産婦人科学系産婦人科学分野', name: '千島史尚', type: '学会賞' },
        { title: '妊娠初期マウス子宮へのTIMP3遺伝子導入による妊娠中毒症モデルマスス作製の試み', affiliation: '大阪大学大学院　医学系研究科　器官制御外科学（産科婦人科学）', name: '筒井建紀', type: '学会賞' }
      ]
    },
    {
      year: '2006',
      awards: [
        { title: 'ウイルスベクターを用いて胎盤にみえお遺伝子操作する方法の開発とその応用', affiliation: '大阪大学　微生物研究所', name: '岡田裕香', type: '学会賞' },
        { title: '精子先体内部抗原を認識するモノクローナル抗体の受精に及ぼす効果；マウス卵 管内微小注入による解析', affiliation: '宮崎大学医学部解剖学講座分子細胞生物学分野', name: '吉永一也', type: '学会賞' },
        { title: 'オキシトシン受容体（OTR）欠損マウスの分娩における分娩を代償する因子の検討', affiliation: '大阪大学　医学部　産科婦人科学教室', name: '荻田和秀', type: '学会賞' }
      ]
    },
    {
      year: '2005',
      awards: [
        { title: '受精の膜融合に必須な分子Izumoの同定', affiliation: '大阪大学　微生物研究所付属遺伝情報実験センター', name: '井上直和', type: '学会賞' },
        { title: 'LIF下流シグナル活性化不全は脱落膜形成不全を引き起こす', affiliation: '大阪大学大学院医学系研究科産科婦人科学教室', name: '木村正', type: '学会賞' },
        { title: '流産症例において、Granulysin陽性NK細胞はExtravillous trophoblastをアポトーシスに陥らせる', affiliation: '富山医科薬科大学　産科婦人科学教室', name: '中島彰俊', type: '学会賞' }
      ]
    },
    {
      year: '2004',
      awards: [
        { title: 'Androgen receptor のtransition protein 1と2(TP1 TP2)発現への影響に関する検討', affiliation: '兵庫医科大学　産科婦人科学教室', name: '小森慎二', type: '学会賞' },
        { title: 'ヒト妊娠初期におけるNK細胞のサイトカイン産生パターンに関する検討', affiliation: '富山医科薬科大学　産科婦人科学教室', name: '宮崎聡美', type: '学会賞' },
        { title: '不育症患者における第XII因子に対する自己抗体の認識部位の検討', affiliation: '東海大学　医学部　産科婦人科学教室', name: '井面昭文', type: '学会賞' }
      ]
    },
    {
      year: '2003',
      awards: [
        { title: 'マウス着床貴のIGF-I過剰発現は段階的な流産を誘発する', affiliation: '山口大学農学部家畜解剖', name: '中村織江', type: '学会賞' },
        { title: 'ヒト妊娠初期脱落膜におけるNK細胞のサイトカイン産生パターンに関する研究', affiliation: '富山医科薬科大学産婦人科', name: '樋熊須晴', type: '学会賞' },
        { title: 'マウスモデルを用いた抗ラミニン－1自己抗体の妊娠における意義に関する検討', affiliation: '東海大学医学部産婦人科', name: '近藤朱音', type: '学会賞' }
      ]
    },
    {
      year: '2002',
      awards: [
        { title: '着床遅延または分娩遅延マウスにおける子宮NK細胞の分化とアポトーシス', affiliation: '山口大学大学院連合獣医学研究科', name: '國分啓司', type: '学会賞' },
        { title: 'Hemagglutinating Virus of Japan（HVJ）Envelope vectorを用いたマウス子宮に対する一過性遺伝子導入', affiliation: '大阪大学産婦人科', name: '中村仁美', type: '学会賞' },
        { title: 'Membrane cofactor protein（MCP, CD46）欠損マウスの解析', affiliation: '大阪府立成人病センター研究所・免疫', name: '井上直和', type: '学会賞' }
      ]
    },
    {
      year: '2001',
      awards: [
        { title: 'prostaglandin D2に誘導されCRTH2陽性Th2およびTc2細胞が着床部局所に集簇する', affiliation: '富山医科薬科大学産婦人科', name: '佐々木　泰', type: '学会賞' },
        { title: '妊娠カニクイザルに接種したHIV/SIVキメラウイルスの動態', affiliation: '日本大学医学部生', name: '小峯志保子', type: '学会賞' },
        { title: '原因不明習慣流産患者に対する夫リンパ球免疫療法後のT cell receptorクロナリティーの検討', affiliation: '聖マリアンナ医科大学横浜市西部病院産婦人科', name: '苅谷卓昭', type: '学会賞' },
        { title: '子宮マクロファージはIDOを介してアロ抗原特異的T細胞の増殖を抑制する', affiliation: '東京医科歯科大学産婦人科', name: '松本幸恵', type: '学会賞' }
      ]
    }
  ];

  return (
    <>
      <Head>
        <title>表彰実績 - 日本生殖免疫学会</title>
      </Head>

      <div className={styles.container}>
        <h1 className={styles.pageTitle}>表彰実績</h1>

        <div className={styles.content}>
          <h2 className={styles.subtitle}>日本生殖免疫学会 学会賞受賞者一覧</h2>

          <div style={{ marginTop: '2rem' }}>
            {awardsList.map((yearData, yearIndex) => (
              <div key={yearIndex} style={{ marginBottom: '3rem' }}>
                {yearData.awards.map((award, awardIndex) => (
                  <div key={awardIndex} style={{ marginBottom: '2rem' }}>
                    <table style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      border: '1px solid #ddd'
                    }}>
                      <tbody>
                        <tr>
                          <td rowSpan="3" style={{
                            width: '120px',
                            padding: '1rem',
                            borderRight: '1px solid #ddd',
                            fontSize: '1.25rem',
                            fontWeight: 600,
                            color: 'var(--color-blue)',
                            verticalAlign: 'middle',
                            textAlign: 'center'
                          }}>
                            {yearData.year}
                          </td>
                          <td style={{
                            padding: '1rem',
                            borderBottom: '1px solid #ddd',
                            fontSize: '1rem',
                            fontWeight: 600
                          }}>
                            {award.title}
                          </td>
                        </tr>
                        <tr>
                          <td style={{
                            padding: '0.75rem 1rem',
                            borderBottom: '1px solid #ddd',
                            fontSize: '0.95rem'
                          }}>
                            {award.affiliation}　{award.name}
                          </td>
                        </tr>
                        <tr>
                          <td style={{
                            padding: '0.75rem 1rem',
                            fontSize: '0.95rem',
                            color: '#666'
                          }}>
                            {award.type}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
