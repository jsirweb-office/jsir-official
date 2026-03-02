import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import {
  createUserWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from 'firebase/auth';
import { doc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { auth, db } from '../../lib/firebase';
import styles from '../../styles/Link.module.css';

export default function Link() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1: 会員情報確認, 2: 認証方法選択, 3: 完了
  const [authMethod, setAuthMethod] = useState('email'); // 'email' or 'phone'

  // 会員情報確認用
  const [membershipId, setMembershipId] = useState('');
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [verifiedMember, setVerifiedMember] = useState(null);

  // メール認証用のstate
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // 電話認証用のstate
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [showVerificationInput, setShowVerificationInput] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // reCAPTCHAの初期化
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: () => {
          // reCAPTCHA solved
        }
      });
    }
  };

  // 会員情報を確認
  const handleVerifyMember = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Firestoreから旧会員情報を検索
      const membersRef = collection(db, 'old_members');
      const q = query(
        membersRef,
        where('membershipId', '==', membershipId),
        where('lastName', '==', lastName),
        where('firstName', '==', firstName)
      );
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setError('会員情報が見つかりませんでした。入力内容を確認してください。');
        setLoading(false);
        return;
      }

      if (querySnapshot.docs[0].data().linked) {
        setError('この会員情報は既に紐づけ済みです。');
        setLoading(false);
        return;
      }

      setVerifiedMember({
        id: querySnapshot.docs[0].id,
        ...querySnapshot.docs[0].data()
      });
      setStep(2);
    } catch (err) {
      setError('会員情報の確認に失敗しました。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // メールアドレスで新規登録
  const handleEmailRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('パスワードが一致しません。');
      return;
    }

    if (password.length < 6) {
      setError('パスワードは6文字以上で入力してください。');
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // 会員情報と紐づけ
      await linkMembershipData(userCredential.user.uid);
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('このメールアドレスは既に使用されています。');
      } else {
        setError('登録に失敗しました。もう一度お試しください。');
      }
      console.error(err);
      setLoading(false);
    }
  };

  // 電話番号でSMS送信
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
      setError('');
    } catch (err) {
      setError('SMS送信に失敗しました。電話番号を確認してください。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 認証コードで確認
  const handlePhoneVerifyCode = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await confirmationResult.confirm(verificationCode);

      // 会員情報と紐づけ
      await linkMembershipData(result.user.uid);
    } catch (err) {
      setError('認証コードが正しくありません。');
      console.error(err);
      setLoading(false);
    }
  };

  // 会員情報と紐づけ
  const linkMembershipData = async (userId) => {
    try {
      // 新しい会員データを作成
      await setDoc(doc(db, 'members', userId), {
        ...verifiedMember,
        email: email || '',
        phoneNumber: phoneNumber || '',
        linkedAt: new Date(),
        status: 'active',
      });

      // 旧会員データを更新（紐づけ済みフラグ）
      await setDoc(doc(db, 'old_members', verifiedMember.id), {
        ...verifiedMember,
        linked: true,
        linkedUserId: userId,
        linkedAt: new Date(),
      });

      setStep(3);
      setLoading(false);
    } catch (err) {
      setError('紐づけに失敗しました。');
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>会員情報の紐づけ | 日本生殖免疫学会</title>
      </Head>

      <div className={styles.container}>
        <div className={styles.linkBox}>
          <h1 className={styles.title}>会員情報の紐づけ</h1>

          {/* ステップインジケーター */}
          <div className={styles.stepIndicator}>
            <div className={`${styles.stepItem} ${step >= 1 ? styles.active : ''}`}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepLabel}>会員確認</div>
            </div>
            <div className={styles.stepLine}></div>
            <div className={`${styles.stepItem} ${step >= 2 ? styles.active : ''}`}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepLabel}>認証設定</div>
            </div>
            <div className={styles.stepLine}></div>
            <div className={`${styles.stepItem} ${step >= 3 ? styles.active : ''}`}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepLabel}>完了</div>
            </div>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          {/* ステップ1: 会員情報確認 */}
          {step === 1 && (
            <>
              <div className={styles.description}>
                <p>
                  旧サイトで登録された会員情報を確認します。<br />
                  以下の情報を入力してください。
                </p>
              </div>

              <form onSubmit={handleVerifyMember} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="membershipId">会員番号</label>
                  <input
                    type="text"
                    id="membershipId"
                    value={membershipId}
                    onChange={(e) => setMembershipId(e.target.value)}
                    required
                    placeholder="例: M12345"
                  />
                  <small className={styles.helpText}>
                    ※旧サイトで発行された会員番号を入力してください
                  </small>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="lastName">姓</label>
                    <input
                      type="text"
                      id="lastName"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      placeholder="山田"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="firstName">名</label>
                    <input
                      type="text"
                      id="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      placeholder="太郎"
                    />
                  </div>
                </div>

                <button type="submit" className={styles.submitBtn} disabled={loading}>
                  {loading ? '確認中...' : '会員情報を確認'}
                </button>

                <button
                  type="button"
                  className={styles.backBtn}
                  onClick={() => router.push('/membership/login')}
                >
                  ログインページに戻る
                </button>
              </form>
            </>
          )}

          {/* ステップ2: 認証方法選択 */}
          {step === 2 && (
            <>
              <div className={styles.memberInfoBox}>
                <h3 className={styles.memberInfoTitle}>確認された会員情報</h3>
                <div className={styles.memberInfoContent}>
                  <p><strong>氏名:</strong> {verifiedMember?.lastName} {verifiedMember?.firstName}</p>
                  <p><strong>所属:</strong> {verifiedMember?.affiliation}</p>
                  <p><strong>会員番号:</strong> {verifiedMember?.membershipId}</p>
                </div>
              </div>

              <div className={styles.description}>
                <p>ログイン用の認証方法を設定してください。</p>
              </div>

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

              {/* メール認証フォーム */}
              {authMethod === 'email' && (
                <form onSubmit={handleEmailRegister} className={styles.form}>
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
                      placeholder="6文字以上"
                      minLength="6"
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
                    {loading ? '登録中...' : '紐づけを完了'}
                  </button>
                </form>
              )}

              {/* 電話認証フォーム */}
              {authMethod === 'phone' && (
                <>
                  {!showVerificationInput ? (
                    <form onSubmit={handlePhoneSendCode} className={styles.form}>
                      <div className={styles.formGroup}>
                        <label htmlFor="phone">電話番号</label>
                        <input
                          type="tel"
                          id="phone"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          required
                          placeholder="+81 90-1234-5678"
                        />
                        <small className={styles.helpText}>
                          ※国際形式で入力してください（例: +81 90-1234-5678）
                        </small>
                      </div>

                      <button type="submit" className={styles.submitBtn} disabled={loading}>
                        {loading ? '送信中...' : '認証コードを送信'}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handlePhoneVerifyCode} className={styles.form}>
                      <div className={styles.formGroup}>
                        <label htmlFor="code">認証コード</label>
                        <input
                          type="text"
                          id="code"
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value)}
                          required
                          placeholder="6桁の認証コード"
                          maxLength="6"
                        />
                        <small className={styles.helpText}>
                          ※SMSで送信された6桁のコードを入力してください
                        </small>
                      </div>

                      <button type="submit" className={styles.submitBtn} disabled={loading}>
                        {loading ? '確認中...' : '紐づけを完了'}
                      </button>

                      <button
                        type="button"
                        className={styles.backBtn}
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

              <div id="recaptcha-container"></div>

              <button
                type="button"
                className={styles.backBtn}
                onClick={() => setStep(1)}
              >
                会員情報の確認に戻る
              </button>
            </>
          )}

          {/* ステップ3: 完了 */}
          {step === 3 && (
            <div className={styles.completionMessage}>
              <div className={styles.successIcon}>✓</div>
              <h2 className={styles.completionTitle}>紐づけが完了しました</h2>
              <p className={styles.completionText}>
                会員情報の紐づけが正常に完了しました。<br />
                今後は設定した認証方法でログインできます。
              </p>
              <button
                className={styles.homeBtn}
                onClick={() => router.push('/membership/dashboard')}
              >
                マイページへ
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
