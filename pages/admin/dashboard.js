import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useAuth } from '../../lib/AuthContext';
import styles from '../../styles/Admin.module.css';

export default function AdminDashboard() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const [members, setMembers] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, active: 0, pending: 0, suspended: 0 });

  // 管理者チェック
  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push('/admin/login');
    }
  }, [user, authLoading, router]);

  const fetchMembers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 20,
        status: statusFilter,
      });
      if (search) params.append('search', search);

      const res = await fetch(`/api/admin/members?${params}`);
      if (res.ok) {
        const data = await res.json();
        setMembers(data.members);
        setTotal(data.total);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.error('Failed to fetch members:', error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, statusFilter, search]);

  // 統計情報を取得
  const fetchStats = useCallback(async () => {
    try {
      const statuses = ['all', 'active', 'pending', 'suspended'];
      const results = {};
      for (const s of statuses) {
        const res = await fetch(`/api/admin/members?status=${s}&limit=1`);
        if (res.ok) {
          const data = await res.json();
          results[s] = data.total;
        }
      }
      setStats({
        total: results.all || 0,
        active: results.active || 0,
        pending: results.pending || 0,
        suspended: results.suspended || 0,
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  }, []);

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchMembers();
    }
  }, [user, fetchMembers]);

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchStats();
    }
  }, [user, fetchStats]);

  // 会員ステータス変更
  const handleStatusChange = async (id, newStatus) => {
    if (!confirm(`この会員のステータスを「${newStatus}」に変更しますか？`)) return;

    try {
      const res = await fetch('/api/admin/members', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        fetchMembers();
        fetchStats();
      }
    } catch (error) {
      alert('更新に失敗しました');
    }
  };

  // 会員削除
  const handleDelete = async (id, name) => {
    if (!confirm(`「${name}」を削除しますか？この操作は取り消せません。`)) return;

    try {
      const res = await fetch(`/api/admin/members?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchMembers();
        fetchStats();
      }
    } catch (error) {
      alert('削除に失敗しました');
    }
  };

  // 検索
  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchMembers();
  };

  const getStatusBadge = (status) => {
    const map = {
      active: { class: styles.badgeActive, label: '承認済み' },
      pending: { class: styles.badgePending, label: '承認待ち' },
      suspended: { class: styles.badgeSuspended, label: '停止中' },
    };
    const info = map[status] || { class: styles.badgeNone, label: status || '不明' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getSubscriptionBadge = (status) => {
    const map = {
      active: { class: styles.badgeActive, label: '有効' },
      canceled: { class: styles.badgeCanceled, label: '解約済み' },
      none: { class: styles.badgeNone, label: '未加入' },
    };
    const info = map[status] || { class: styles.badgeNone, label: status || '未加入' };
    return <span className={`${styles.badge} ${info.class}`}>{info.label}</span>;
  };

  const getRoleBadge = (role) => {
    if (role === 'admin') {
      return <span className={`${styles.badge} ${styles.badgeAdmin}`}>管理者</span>;
    }
    return null;
  };

  if (authLoading) {
    return <div className={styles.loading}>読み込み中...</div>;
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <>
      <Head>
        <title>管理者ダッシュボード | JSIR</title>
      </Head>

      <div className={styles.dashboard}>
        {/* ヘッダー */}
        <div className={styles.dashboardHeader}>
          <div className={styles.dashboardTitle}>JSIR 管理者ダッシュボード</div>
          <div className={styles.headerRight}>
            <span className={styles.adminEmail}>{user.email}</span>
            <button className={styles.logoutBtn} onClick={logout}>
              ログアウト
            </button>
          </div>
        </div>

        <div className={styles.dashboardContent}>
          {/* 統計カード */}
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>総会員数</div>
              <div className={styles.statValue}>{stats.total}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>承認済み</div>
              <div className={styles.statValue}>{stats.active}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>承認待ち</div>
              <div className={styles.statValue}>{stats.pending}</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>停止中</div>
              <div className={styles.statValue}>{stats.suspended}</div>
            </div>
          </div>

          {/* 会員一覧 */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>会員一覧</h2>
              <span className={styles.pageInfo}>{total}件</span>
            </div>

            {/* ツールバー */}
            <form onSubmit={handleSearch} className={styles.toolbar}>
              <input
                type="text"
                className={styles.searchInput}
                placeholder="名前・メール・所属で検索..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className={styles.filterSelect}
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="all">全てのステータス</option>
                <option value="active">承認済み</option>
                <option value="pending">承認待ち</option>
                <option value="suspended">停止中</option>
              </select>
            </form>

            {/* テーブル */}
            {loading ? (
              <div className={styles.noData}>読み込み中...</div>
            ) : members.length === 0 ? (
              <div className={styles.noData}>該当する会員が見つかりません</div>
            ) : (
              <>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>氏名</th>
                      <th>メール / 電話</th>
                      <th>所属</th>
                      <th>ステータス</th>
                      <th>サブスク</th>
                      <th>登録日</th>
                      <th>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((member) => (
                      <tr key={member.id}>
                        <td>{member.id} {getRoleBadge(member.role)}</td>
                        <td>{member.last_name} {member.first_name}</td>
                        <td>{member.email || member.phone || '-'}</td>
                        <td>{member.affiliation || '-'}</td>
                        <td>{getStatusBadge(member.status)}</td>
                        <td>{getSubscriptionBadge(member.subscription_status)}</td>
                        <td>{member.created_at ? new Date(member.created_at).toLocaleDateString('ja-JP') : '-'}</td>
                        <td>
                          {member.role !== 'admin' && (
                            <>
                              {member.status === 'pending' && (
                                <button
                                  className={`${styles.actionBtn} ${styles.actionBtnSuccess}`}
                                  onClick={() => handleStatusChange(member.id, 'active')}
                                >
                                  承認
                                </button>
                              )}
                              {member.status === 'active' && (
                                <button
                                  className={styles.actionBtn}
                                  onClick={() => handleStatusChange(member.id, 'suspended')}
                                >
                                  停止
                                </button>
                              )}
                              {member.status === 'suspended' && (
                                <button
                                  className={`${styles.actionBtn} ${styles.actionBtnSuccess}`}
                                  onClick={() => handleStatusChange(member.id, 'active')}
                                >
                                  復帰
                                </button>
                              )}
                              <button
                                className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                                onClick={() => handleDelete(member.id, `${member.last_name} ${member.first_name}`)}
                              >
                                削除
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* ページネーション */}
                {totalPages > 1 && (
                  <div className={styles.pagination}>
                    <button
                      className={styles.pageBtn}
                      disabled={currentPage <= 1}
                      onClick={() => setCurrentPage(currentPage - 1)}
                    >
                      前へ
                    </button>
                    <span className={styles.pageInfo}>
                      {currentPage} / {totalPages}
                    </span>
                    <button
                      className={styles.pageBtn}
                      disabled={currentPage >= totalPages}
                      onClick={() => setCurrentPage(currentPage + 1)}
                    >
                      次へ
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
