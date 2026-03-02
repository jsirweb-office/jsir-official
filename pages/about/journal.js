import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import {
  signInWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../../lib/firebase';
import PageWithSidebar from '../../components/PageWithSidebar';
import styles from '../../styles/Page.module.css';
import loginStyles from '../../styles/Login.module.css';

const PdfThumbnail = dynamic(() => import('../../components/PdfThumbnail'), {
  ssr: false,
  loading: () => <div style={{ minHeight: '400px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>読み込み中...</div>
});

export default function Journal() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginMethod, setLoginMethod] = useState('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('+81');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [showVerificationInput, setShowVerificationInput] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthChecked(true);
    });
    return () => unsubscribe();
  }, []);

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container-journal', {
        size: 'invisible',
        callback: () => {}
      });
      try {
        window.recaptchaVerifier.render().catch(() => {});
      } catch (e) {}
    }
  };

  const convertToInternationalFormat = (input) => {
    if (!input) return '';
    const trimmed = input.trim();
    if (trimmed.startsWith('+')) {
      return trimmed.replace(/[^+\d]/g, '');
    }
    const digits = trimmed.replace(/\D/g, '');
    if (digits.startsWith('0')) {
      return '+81' + digits.substring(1);
    }
    return '+81' + digits;
  };

  const handlePhoneInputChange = (value) => {
    setPhoneInput(value);
    setPhoneNumber(convertToInternationalFormat(value));
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError('ログインに失敗しました。メールアドレスとパスワードを確認してください。');
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneSendCode = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      setupRecaptcha();
      const appVerifier = window.recaptchaVerifier;
      const confirmation = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      setConfirmationResult(confirmation);
      setShowVerificationInput(true);
    } catch (err) {
      setError('SMS送信に失敗しました。電話番号を確認してください。');
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneVerifyCode = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await confirmationResult.confirm(verificationCode);
    } catch (err) {
      setError('認証コードが正しくありません。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>学術刊行雑誌 - 日本生殖免疫学会</title>
      </Head>

      <PageWithSidebar>
        <h1 className={styles.pageTitle}>学術刊行雑誌</h1>

        <div className={styles.content}>
          {/* PDFプレビュー */}
          <div style={{ marginBottom: '2rem', maxWidth: '360px' }}>
            <a
              href={user ? '/pdf/学会誌.pdf' : undefined}
              target={user ? '_blank' : undefined}
              rel={user ? 'noopener noreferrer' : undefined}
              style={{ display: 'block', cursor: user ? 'pointer' : 'default' }}
            >
              <PdfThumbnail
                pdfUrl="/pdf/学会誌.pdf"
                style={{ width: '100%' }}
              />
            </a>
          </div>

          {/* 認証チェック後に表示 */}
          {authChecked && !user && (
            <div style={{ maxWidth: '400px' }}>
              <p style={{ margin: '0 0 1.5rem', lineHeight: '1.8', color: '#666', fontSize: '0.9rem' }}>
                学術刊行雑誌の閲覧には会員ログインが必要です。
              </p>

              <div className={loginStyles.loginBox} style={{ background: '#f9f9f9', border: '1px solid #e0e0e0' }}>
                <h2 className={loginStyles.title}>会員ログイン</h2>

                <div className={loginStyles.methodSelector}>
                  <button
                    className={`${loginStyles.methodBtn} ${loginMethod === 'email' ? loginStyles.active : ''}`}
                    onClick={() => setLoginMethod('email')}
                  >
                    メールアドレス
                  </button>
                  <button
                    className={`${loginStyles.methodBtn} ${loginMethod === 'phone' ? loginStyles.active : ''}`}
                    onClick={() => setLoginMethod('phone')}
                  >
                    電話番号
                  </button>
                </div>

                {error && <div className={loginStyles.error}>{error}</div>}

                {loginMethod === 'email' && (
                  <form onSubmit={handleEmailLogin} className={loginStyles.form}>
                    <div className={loginStyles.formGroup}>
                      <label htmlFor="journal-email">メールアドレス</label>
                      <input
                        type="email"
                        id="journal-email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="example@email.com"
                      />
                    </div>
                    <div className={loginStyles.formGroup}>
                      <label htmlFor="journal-password">パスワード</label>
                      <input
                        type="password"
                        id="journal-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="パスワードを入力"
                      />
                    </div>
                    <button type="submit" className={loginStyles.submitBtn} disabled={loading}>
                      {loading ? 'ログイン中...' : 'ログイン'}
                    </button>
                  </form>
                )}

                {loginMethod === 'phone' && (
                  <>
                    {!showVerificationInput ? (
                      <form onSubmit={handlePhoneSendCode} className={loginStyles.form}>
                        <div className={loginStyles.formGroup}>
                          <label htmlFor="journal-phone">電話番号</label>
                          <input
                            type="tel"
                            id="journal-phone"
                            value={phoneInput}
                            onChange={(e) => handlePhoneInputChange(e.target.value)}
                            required
                            placeholder="090-1234-5678"
                          />
                        </div>
                        <button type="submit" className={loginStyles.submitBtn} disabled={loading}>
                          {loading ? '送信中...' : '認証コードを送信'}
                        </button>
                      </form>
                    ) : (
                      <form onSubmit={handlePhoneVerifyCode} className={loginStyles.form}>
                        <div className={loginStyles.formGroup}>
                          <label htmlFor="journal-code">認証コード</label>
                          <input
                            type="text"
                            id="journal-code"
                            value={verificationCode}
                            onChange={(e) => setVerificationCode(e.target.value)}
                            required
                            placeholder="6桁の認証コード"
                            maxLength="6"
                          />
                        </div>
                        <button type="submit" className={loginStyles.submitBtn} disabled={loading}>
                          {loading ? '確認中...' : 'ログイン'}
                        </button>
                        <button
                          type="button"
                          className={loginStyles.backBtn}
                          onClick={() => {
                            setShowVerificationInput(false);
                            setVerificationCode('');
                          }}
                        >
                          戻る
                        </button>
                      </form>
                    )}
                  </>
                )}

                <div id="recaptcha-container-journal"></div>
              </div>
            </div>
          )}

          {authChecked && user && (
            <div>
              <p style={{ margin: '0 0 1rem', lineHeight: '1.8', color: '#333' }}>
                ログイン済みです。上のサムネイルをクリックするとPDFを閲覧できます。
              </p>
            </div>
          )}
        </div>
      </PageWithSidebar>
    </>
  );
}
