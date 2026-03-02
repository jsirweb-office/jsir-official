import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import { useAuth } from '../../lib/AuthContext';
import styles from '../../styles/Mypage.module.css';

const PdfThumbnail = dynamic(() => import('../../components/PdfThumbnail'), {
  ssr: false,
  loading: () => <div style={{ minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>読み込み中...</div>
});

export default function Dashboard() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const [activeSection, setActiveSection] = useState('journals');
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({});

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/membership/login');
    }
    if (user) {
      setEditedData(user);
    }
  }, [user, authLoading, router]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditedData(user);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData(user);
  };

  const handleSave = async () => {
    // TODO: API Route for updating member info
    alert('会員情報の更新機能は準備中です');
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditedData({
      ...editedData,
      [field]: value
    });
  };

  const journals = [
    { id: 1, title: '学会誌 Vol.1', url: '/pdf/学会誌.pdf' },
  ];

  const fees = [
    { year: '2025年度', amount: '10,000円', status: 'unpaid', dueDate: '2025年4月30日' },
    { year: '2024年度', amount: '10,000円', status: 'paid', dueDate: '2024年4月30日' },
    { year: '2023年度', amount: '10,000円', status: 'paid', dueDate: '2023年4月30日' },
  ];

  if (authLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>読み込み中...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <>
      <Head>
        <title>マイページ | 日本生殖免疫学会</title>
      </Head>

      <div className={styles.pageLayout}>
        <div className={styles.mainContent}>
          {/* ログイン情報表示 */}
          <div className={styles.loginInfo}>
            <div className={styles.loginName}>
              {user.last_name} {user.first_name} さん
            </div>
            <button className={styles.logoutBtn} onClick={logout}>
              ログアウト
            </button>
          </div>

          {/* 学術刊行雑誌セクション */}
          {activeSection === 'journals' && (
            <div className={styles.contentSection}>
              <h2 className={styles.sectionTitle}>学術刊行雑誌</h2>
              <div className={styles.journalGrid}>
                {journals.map((journal) => (
                  <a
                    key={journal.id}
                    href={journal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.journalItem}
                  >
                    <div className={styles.journalCover}>
                      <PdfThumbnail pdfUrl={journal.url} />
                    </div>
                    <div className={styles.journalTitle}>{journal.title}</div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* 会員情報セクション */}
          {activeSection === 'member-info' && (
            <div className={styles.contentSection}>
              <h2 className={styles.sectionTitle}>会員情報</h2>
              <div className={styles.memberInfo}>
                <div className={styles.infoGrid}>
                  <div className={styles.infoRow}>
                    <div className={styles.infoLabel}>氏名</div>
                    <div className={styles.infoValue}>
                      {isEditing ? (
                        <>
                          <input
                            type="text"
                            value={editedData.last_name || ''}
                            onChange={(e) => handleInputChange('last_name', e.target.value)}
                            placeholder="姓"
                            style={{ width: 'calc(50% - 0.5rem)', marginRight: '1rem' }}
                          />
                          <input
                            type="text"
                            value={editedData.first_name || ''}
                            onChange={(e) => handleInputChange('first_name', e.target.value)}
                            placeholder="名"
                            style={{ width: 'calc(50% - 0.5rem)' }}
                          />
                        </>
                      ) : (
                        <>
                          {user.last_name} {user.first_name}
                          {user.last_name_kana && user.first_name_kana && (
                            <span className={styles.kana}>
                              ({user.last_name_kana} {user.first_name_kana})
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div className={styles.infoRow}>
                      <div className={styles.infoLabel}>氏名(カナ)</div>
                      <div className={styles.infoValue}>
                        <input
                          type="text"
                          value={editedData.last_name_kana || ''}
                          onChange={(e) => handleInputChange('last_name_kana', e.target.value)}
                          placeholder="セイ"
                          style={{ width: 'calc(50% - 0.5rem)', marginRight: '1rem' }}
                        />
                        <input
                          type="text"
                          value={editedData.first_name_kana || ''}
                          onChange={(e) => handleInputChange('first_name_kana', e.target.value)}
                          placeholder="メイ"
                          style={{ width: 'calc(50% - 0.5rem)' }}
                        />
                      </div>
                    </div>
                  )}

                  <div className={styles.infoRow}>
                    <div className={styles.infoLabel}>所属機関</div>
                    <div className={styles.infoValue}>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedData.affiliation || ''}
                          onChange={(e) => handleInputChange('affiliation', e.target.value)}
                        />
                      ) : (
                        user.affiliation || '未登録'
                      )}
                    </div>
                  </div>

                  <div className={styles.infoRow}>
                    <div className={styles.infoLabel}>診療科・部署</div>
                    <div className={styles.infoValue}>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedData.department || ''}
                          onChange={(e) => handleInputChange('department', e.target.value)}
                        />
                      ) : (
                        user.department || '未登録'
                      )}
                    </div>
                  </div>

                  <div className={styles.infoRow}>
                    <div className={styles.infoLabel}>役職</div>
                    <div className={styles.infoValue}>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedData.position || ''}
                          onChange={(e) => handleInputChange('position', e.target.value)}
                        />
                      ) : (
                        user.position || '未登録'
                      )}
                    </div>
                  </div>

                  <div className={styles.infoRow}>
                    <div className={styles.infoLabel}>メールアドレス</div>
                    <div className={styles.infoValue}>{user.email || '未登録'}</div>
                  </div>

                  <div className={styles.infoRow}>
                    <div className={styles.infoLabel}>電話番号</div>
                    <div className={styles.infoValue}>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={editedData.phone || ''}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                        />
                      ) : (
                        user.phone || '未登録'
                      )}
                    </div>
                  </div>

                  <div className={styles.infoRow}>
                    <div className={styles.infoLabel}>会員ステータス</div>
                    <div className={styles.infoValue}>
                      <span className={`${styles.statusBadge} ${styles[user.status]}`}>
                        {user.status === 'active' && '承認済み'}
                        {user.status === 'pending' && '承認待ち'}
                        {user.status === 'suspended' && '停止中'}
                      </span>
                    </div>
                  </div>

                  <div className={styles.infoRow}>
                    <div className={styles.infoLabel}>サブスクリプション</div>
                    <div className={styles.infoValue}>
                      <span className={`${styles.statusBadge} ${styles[user.subscription_status]}`}>
                        {user.subscription_status === 'active' && '有効'}
                        {user.subscription_status === 'canceled' && '解約済み'}
                        {user.subscription_status === 'none' && '未加入'}
                        {!['active', 'canceled', 'none'].includes(user.subscription_status) && (user.subscription_status || '未加入')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={styles.buttonGroup}>
                  {isEditing ? (
                    <>
                      <button className={styles.cancelBtn} onClick={handleCancel}>
                        キャンセル
                      </button>
                      <button className={styles.saveBtn} onClick={handleSave}>
                        保存
                      </button>
                    </>
                  ) : (
                    <button className={styles.editBtn} onClick={handleEdit}>
                      編集
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 学会年会費セクション */}
          {activeSection === 'fees' && (
            <div className={styles.contentSection}>
              <h2 className={styles.sectionTitle}>学会年会費</h2>
              <table className={styles.feesTable}>
                <thead>
                  <tr>
                    <th>年度</th>
                    <th>金額</th>
                    <th>支払期限</th>
                    <th>状態</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map((fee, index) => (
                    <tr key={index}>
                      <td>{fee.year}</td>
                      <td>{fee.amount}</td>
                      <td>{fee.dueDate}</td>
                      <td>
                        <span className={`${styles.paymentStatus} ${styles[fee.status]}`}>
                          {fee.status === 'paid' ? '支払済' : '未払い'}
                        </span>
                      </td>
                      <td>
                        {fee.status === 'unpaid' ? (
                          <button
                            className={styles.payBtn}
                            onClick={() => router.push('/membership/checkout')}
                          >
                            支払う
                          </button>
                        ) : (
                          <button className={styles.payBtn} disabled>
                            支払済
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* サイドバー */}
        <aside className={styles.sidebar}>
          {user && (
            <div className={styles.sidebarHeader}>
              <div className={styles.sidebarUserName}>
                ログイン：{user.last_name} {user.first_name}
              </div>
            </div>
          )}
          <ul className={styles.sidebarNav}>
            <li className={styles.sidebarNavItem}>
              <button
                className={`${styles.sidebarNavButton} ${activeSection === 'journals' ? styles.active : ''}`}
                onClick={() => setActiveSection('journals')}
              >
                学術刊行雑誌
              </button>
            </li>
            <li className={styles.sidebarNavItem}>
              <button
                className={`${styles.sidebarNavButton} ${activeSection === 'member-info' ? styles.active : ''}`}
                onClick={() => setActiveSection('member-info')}
              >
                会員情報
              </button>
            </li>
            <li className={styles.sidebarNavItem}>
              <button
                className={`${styles.sidebarNavButton} ${activeSection === 'fees' ? styles.active : ''}`}
                onClick={() => setActiveSection('fees')}
              >
                学会年会費
              </button>
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}
