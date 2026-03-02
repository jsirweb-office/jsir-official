import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useAuth } from '../../lib/AuthContext';
import LoginBackground from '../../components/LoginBackground';
import styles from '../../styles/Login.module.css';

export default function Login() {
  const router = useRouter();
  const { user, login } = useAuth();
  const [loginMethod, setLoginMethod] = useState('email');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // 既にログイン済みならdashboardへ
  useEffect(() => {
    if (user) {
      router.push('/membership/dashboard');
    }
  }, [user, router]);

  // メール認証用
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 電話認証用
  const [phoneInput, setPhoneInput] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // メール認証でログイン
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login({ email, password });
      handleSubscriptionRedirect(data.subscription_status);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 電話番号+パスワードでログイン
  const handlePhoneLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // 電話番号を整形（数字のみ抽出）
    const phone = phoneInput.replace(/[^\d+]/g, '');

    try {
      const data = await login({ phone, password });
      handleSubscriptionRedirect(data.subscription_status);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Stripe状態によるリダイレクト
  const handleSubscriptionRedirect = (status) => {
    switch (status) {
      case 'active':
        router.push('/membership/dashboard');
        break;
      case 'expired':
        alert('会員期限が切れています。更新手続きを行ってください。');
        router.push('/membership/checkout');
        break;
      case 'canceled':
        alert('会員が解約されています。再加入手続きを行ってください。');
        router.push('/membership/checkout');
        break;
      case 'none':
      default:
        router.push('/membership/checkout');
        break;
    }
  };

  // パスワードリセット
  const handlePasswordReset = async () => {
    if (!email) {
      setError('パスワードリセットにはメールアドレスを入力してください');
      return;
    }
    try {
      const res = await fetch('/api/membership/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      alert(data.message);
    } catch {
      setError('パスワードリセットに失敗しました');
    }
  };

  return (
    <>
      <Head>
        <title>JSIR会員ログイン | 日本生殖免疫学会</title>
        <style>{`
          html, body {
            height: 100%;
            overflow: hidden;
            margin: 0;
            padding: 0;
          }
        `}</style>
      </Head>

      <LoginBackground />
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.loginBox}>
          <h1 className={styles.title}>JSIR会員ログイン</h1>

          {/* ログイン方法選択 */}
          <div className={styles.methodSelector}>
            <button
              className={`${styles.methodBtn} ${loginMethod === 'email' ? styles.active : ''}`}
              onClick={() => setLoginMethod('email')}
            >
              メールアドレス
            </button>
            <button
              className={`${styles.methodBtn} ${loginMethod === 'phone' ? styles.active : ''}`}
              onClick={() => setLoginMethod('phone')}
            >
              電話番号
            </button>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          {/* メール認証フォーム */}
          {loginMethod === 'email' && (
            <form onSubmit={handleEmailLogin} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="email">メールアドレス</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="example@email.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="password">パスワード</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="パスワードを入力（8文字以上）"
                />
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? 'ログイン中...' : 'ログイン'}
              </button>

              <button
                type="button"
                className={styles.forgotBtn}
                onClick={handlePasswordReset}
              >
                パスワードをお忘れの方
              </button>
            </form>
          )}

          {/* 電話番号+パスワード認証フォーム */}
          {loginMethod === 'phone' && (
            <form onSubmit={handlePhoneLogin} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="phone">電話番号</label>
                <input
                  type="tel"
                  id="phone"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  required
                  placeholder="090-1234-5678"
                />
                <small className={styles.helpText}>
                  ※ハイフンあり・なしどちらでも入力可
                </small>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone-password">パスワード</label>
                <input
                  type="password"
                  id="phone-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  placeholder="パスワードを入力（8文字以上）"
                />
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? 'ログイン中...' : 'ログイン'}
              </button>
            </form>
          )}

          {/* 入会手続き */}
          <div className={styles.newMemberSection}>
            <div className={styles.buttonGroup}>
              <button
                className={styles.linkBtn}
                onClick={() => router.push('/membership/link')}
              >
                JSIR連携
              </button>
              <button
                className={styles.registerBtn}
                onClick={() => router.push('/membership/register')}
              >
                新規入会
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
