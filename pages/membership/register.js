import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import styles from '../../styles/Register.module.css';

export default function Register() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1: 認証方法選択, 2: 会員情報入力, 3: 完了
  const [authMethod, setAuthMethod] = useState('email');

  // メール認証用
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // 電話認証用
  const [phoneInput, setPhoneInput] = useState('');

  // 会員情報
  const [memberInfo, setMemberInfo] = useState({
    lastName: '',
    firstName: '',
    lastNameKana: '',
    firstNameKana: '',
    affiliation: '',
    department: '',
    position: '',
    postalCode: '',
    address: '',
    tel: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // ステップ1: 認証情報の検証後ステップ2へ
  const handleAuthStep = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('パスワードが一致しません。');
      return;
    }

    if (password.length < 8) {
      setError('パスワードは8文字以上で入力してください。');
      return;
    }

    if (authMethod === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('メールアドレスの形式が正しくありません。');
      return;
    }

    setStep(2);
  };

  // ステップ2: 会員情報を保存（API呼び出し）
  const handleSaveMemberInfo = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const phone = phoneInput.replace(/[^\d+]/g, '');

    try {
      const res = await fetch('/api/membership/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: authMethod === 'email' ? email : undefined,
          phone: authMethod === 'phone' ? phone : undefined,
          password,
          ...memberInfo,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || '登録に失敗しました');
        return;
      }

      setStep(3);
    } catch (err) {
      setError('登録に失敗しました。もう一度お試しください。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>新規入会 | 日本生殖免疫学会</title>
      </Head>

      <div className={styles.container}>
        <div className={styles.registerBox}>
          <h1 className={styles.title}>新規入会手続き</h1>

          {/* ステップインジケーター */}
          <div className={styles.stepIndicator}>
            <div className={`${styles.stepItem} ${step >= 1 ? styles.active : ''}`}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepLabel}>認証</div>
            </div>
            <div className={styles.stepLine}></div>
            <div className={`${styles.stepItem} ${step >= 2 ? styles.active : ''}`}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepLabel}>会員情報</div>
            </div>
            <div className={styles.stepLine}></div>
            <div className={`${styles.stepItem} ${step >= 3 ? styles.active : ''}`}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepLabel}>完了</div>
            </div>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          {/* ステップ1: 認証方法選択 */}
          {step === 1 && (
            <>
              <div className={styles.methodSelector}>
                <button
                  className={`${styles.methodBtn} ${authMethod === 'email' ? styles.active : ''}`}
                  onClick={() => setAuthMethod('email')}
                >
                  メールアドレス
                </button>
                <button
                  className={`${styles.methodBtn} ${authMethod === 'phone' ? styles.active : ''}`}
                  onClick={() => setAuthMethod('phone')}
                >
                  電話番号
                </button>
              </div>

              <form onSubmit={handleAuthStep} className={styles.form}>
                {authMethod === 'email' ? (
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
                ) : (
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
                )}

                <div className={styles.formGroup}>
                  <label htmlFor="password">パスワード</label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="8文字以上"
                    minLength="8"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="confirmPassword">パスワード（確認）</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="パスワードを再入力"
                  />
                </div>

                <button type="submit" className={styles.submitBtn} disabled={loading}>
                  次へ
                </button>
              </form>
            </>
          )}

          {/* ステップ2: 会員情報入力 */}
          {step === 2 && (
            <form onSubmit={handleSaveMemberInfo} className={styles.form}>
              <h2 className={styles.sectionTitle}>会員情報を入力してください</h2>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="lastName">姓</label>
                  <input
                    type="text"
                    id="lastName"
                    value={memberInfo.lastName}
                    onChange={(e) => setMemberInfo({ ...memberInfo, lastName: e.target.value })}
                    required
                    placeholder="山田"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="firstName">名</label>
                  <input
                    type="text"
                    id="firstName"
                    value={memberInfo.firstName}
                    onChange={(e) => setMemberInfo({ ...memberInfo, firstName: e.target.value })}
                    required
                    placeholder="太郎"
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="lastNameKana">姓（カナ）</label>
                  <input
                    type="text"
                    id="lastNameKana"
                    value={memberInfo.lastNameKana}
                    onChange={(e) => setMemberInfo({ ...memberInfo, lastNameKana: e.target.value })}
                    required
                    placeholder="ヤマダ"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="firstNameKana">名（カナ）</label>
                  <input
                    type="text"
                    id="firstNameKana"
                    value={memberInfo.firstNameKana}
                    onChange={(e) => setMemberInfo({ ...memberInfo, firstNameKana: e.target.value })}
                    required
                    placeholder="タロウ"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="affiliation">所属機関</label>
                <input
                  type="text"
                  id="affiliation"
                  value={memberInfo.affiliation}
                  onChange={(e) => setMemberInfo({ ...memberInfo, affiliation: e.target.value })}
                  required
                  placeholder="○○大学医学部"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="department">診療科・部署</label>
                <input
                  type="text"
                  id="department"
                  value={memberInfo.department}
                  onChange={(e) => setMemberInfo({ ...memberInfo, department: e.target.value })}
                  placeholder="産婦人科"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="position">役職</label>
                <input
                  type="text"
                  id="position"
                  value={memberInfo.position}
                  onChange={(e) => setMemberInfo({ ...memberInfo, position: e.target.value })}
                  placeholder="教授"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="postalCode">郵便番号</label>
                <input
                  type="text"
                  id="postalCode"
                  value={memberInfo.postalCode}
                  onChange={(e) => setMemberInfo({ ...memberInfo, postalCode: e.target.value })}
                  required
                  placeholder="123-4567"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="address">住所</label>
                <textarea
                  id="address"
                  value={memberInfo.address}
                  onChange={(e) => setMemberInfo({ ...memberInfo, address: e.target.value })}
                  required
                  placeholder="東京都○○区○○町1-2-3"
                  rows="3"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="tel">電話番号</label>
                <input
                  type="tel"
                  id="tel"
                  value={memberInfo.tel}
                  onChange={(e) => setMemberInfo({ ...memberInfo, tel: e.target.value })}
                  required
                  placeholder="03-1234-5678"
                />
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? '送信中...' : '入会申請を送信'}
              </button>

              <button
                type="button"
                className={styles.backBtn}
                onClick={() => setStep(1)}
              >
                戻る
              </button>
            </form>
          )}

          {/* ステップ3: 完了 */}
          {step === 3 && (
            <div className={styles.completionMessage}>
              <div className={styles.successIcon}>&#10003;</div>
              <h2 className={styles.completionTitle}>入会申請を受け付けました</h2>
              <p className={styles.completionText}>
                入会申請ありがとうございます。<br />
                事務局にて審査を行い、承認後にメールにてご連絡いたします。<br />
                今しばらくお待ちください。
              </p>
              <button
                className={styles.homeBtn}
                onClick={() => router.push('/')}
              >
                トップページへ
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
