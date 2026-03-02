import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { useAuth } from '../../lib/AuthContext';

export default function CheckoutReturn() {
  const router = useRouter();
  const { session_id } = router.query;
  const { refreshUser } = useAuth();
  const [status, setStatus] = useState('loading');
  const [customerEmail, setCustomerEmail] = useState('');

  useEffect(() => {
    if (!session_id) return;

    fetch(`/api/membership/checkout-status?session_id=${session_id}`)
      .then((res) => res.json())
      .then((data) => {
        setStatus(data.status);
        setCustomerEmail(data.customer_email || '');
        if (data.status === 'complete') {
          refreshUser();
        }
      })
      .catch(() => {
        setStatus('error');
      });
  }, [session_id, refreshUser]);

  if (status === 'loading') {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <p>処理中...</p>
      </div>
    );
  }

  if (status === 'open') {
    router.push('/membership/checkout');
    return null;
  }

  if (status === 'complete') {
    return (
      <>
        <Head>
          <title>お支払い完了 | 日本生殖免疫学会</title>
        </Head>
        <div style={{ maxWidth: '600px', margin: '4rem auto', padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>&#10003;</div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-text)' }}>
            お支払いが完了しました
          </h1>
          <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.5rem' }}>
            会員登録が正常に完了しました。
          </p>
          {customerEmail && (
            <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '2rem' }}>
              確認メールを {customerEmail} に送信しました。
            </p>
          )}
          <Link
            href="/membership/dashboard"
            style={{
              display: 'inline-block',
              padding: '0.75rem 2rem',
              backgroundColor: 'var(--color-primary)',
              color: 'white',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.9rem',
            }}
          >
            マイページへ
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>エラー | 日本生殖免疫学会</title>
      </Head>
      <div style={{ maxWidth: '600px', margin: '4rem auto', padding: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#c33' }}>
          エラーが発生しました
        </h1>
        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '2rem' }}>
          お支払い処理中にエラーが発生しました。再度お試しください。
        </p>
        <Link
          href="/membership/checkout"
          style={{
            display: 'inline-block',
            padding: '0.75rem 2rem',
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          再度お支払い
        </Link>
      </div>
    </>
  );
}
