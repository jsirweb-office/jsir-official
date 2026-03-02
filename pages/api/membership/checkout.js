import { getAuthUser } from '../../../lib/auth';
import { query } from '../../../lib/db';
import stripe from '../../../lib/stripe';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const decoded = getAuthUser(req);
  if (!decoded) {
    return res.status(401).json({ error: '認証が必要です' });
  }

  try {
    const users = await query('SELECT * FROM membership_users WHERE id = ?', [decoded.id]);
    if (!users || users.length === 0) {
      return res.status(404).json({ error: 'ユーザーが見つかりません' });
    }

    const user = users[0];
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const sessionParams = {
      ui_mode: 'embedded',
      mode: 'subscription',
      line_items: [
        {
          price: process.env.STRIPE_PRICE_ID,
          quantity: 1,
        },
      ],
      return_url: `${baseUrl}/membership/checkout-return?session_id={CHECKOUT_SESSION_ID}`,
    };

    // 既存のStripe Customerがあれば紐づけ
    if (user.stripe_customer_id) {
      sessionParams.customer = user.stripe_customer_id;
    } else {
      sessionParams.customer_email = user.email || undefined;
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    return res.status(200).json({ clientSecret: session.client_secret });
  } catch (error) {
    console.error('Checkout error:', error);
    return res.status(500).json({ error: 'チェックアウトセッションの作成に失敗しました' });
  }
}
