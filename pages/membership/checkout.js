import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { loadStripe } from '@stripe/stripe-js';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { useAuth } from '../../lib/AuthContext';
import styles from '../../styles/Login.module.css';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export default function CheckoutPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/membership/login');
    }
  }, [user, authLoading, router]);

  const fetchClientSecret = useCallback(async () => {
    const res = await fetch('/api/membership/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || 'チェックアウトの作成に失敗しました');
    }

    const data = await res.json();
    return data.clientSecret;
  }, []);

  if (authLoading || !user) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>読み込み中...</p>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>会費お支払い | 日本生殖免疫学会</title>
      </Head>

      <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-text)' }}>
          会費お支払い
        </h1>
        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '2rem' }}>
          以下のフォームから会費のお支払いを完了してください。
        </p>

        {error && <div className={styles.error}>{error}</div>}

        <div id="checkout">
          <EmbeddedCheckoutProvider
            stripe={stripePromise}
            options={{ fetchClientSecret }}
          >
            <EmbeddedCheckout />
          </EmbeddedCheckoutProvider>
        </div>
      </div>
    </>
  );
}
