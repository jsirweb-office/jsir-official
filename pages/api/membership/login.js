import bcrypt from 'bcryptjs';
import { query } from '../../../lib/db';
import { generateToken, setAuthCookie } from '../../../lib/auth';

// メモリベースのログイン試行制限
const loginAttempts = new Map();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15分

function checkRateLimit(identifier) {
  const now = Date.now();
  const attempts = loginAttempts.get(identifier) || [];
  const recentAttempts = attempts.filter((t) => now - t < WINDOW_MS);
  loginAttempts.set(identifier, recentAttempts);
  return recentAttempts.length < MAX_ATTEMPTS;
}

function recordAttempt(identifier) {
  const attempts = loginAttempts.get(identifier) || [];
  attempts.push(Date.now());
  loginAttempts.set(identifier, attempts);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, phone, password } = req.body;

  // バリデーション
  if (!email && !phone) {
    return res.status(400).json({ error: 'メールアドレスまたは電話番号を入力してください' });
  }
  if (!password || password.length < 8) {
    return res.status(400).json({ error: 'パスワードは8文字以上で入力してください' });
  }

  // email形式チェック
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'メールアドレスの形式が正しくありません' });
  }

  // phone数字チェック
  if (phone && !/^[\d+\-]+$/.test(phone)) {
    return res.status(400).json({ error: '電話番号の形式が正しくありません' });
  }

  const identifier = email || phone;

  // ログイン試行制限
  if (!checkRateLimit(identifier)) {
    return res.status(429).json({
      error: 'ログイン試行回数が上限に達しました。15分後に再度お試しください',
    });
  }

  try {
    // ユーザー取得（email優先）
    let users;
    if (email) {
      users = await query('SELECT * FROM membership_users WHERE email = ?', [email]);
    } else {
      users = await query('SELECT * FROM membership_users WHERE phone = ?', [phone]);
    }

    if (!users || users.length === 0) {
      recordAttempt(identifier);
      return res.status(401).json({ error: '認証に失敗しました' });
    }

    const user = users[0];

    // パスワード照合
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      recordAttempt(identifier);
      return res.status(401).json({ error: '認証に失敗しました' });
    }

    // 会員状態チェック
    let subscriptionResult = 'active';
    const now = new Date();

    if (!user.subscription_status || user.subscription_status === 'none') {
      subscriptionResult = 'none';
    } else if (user.subscription_status === 'canceled') {
      subscriptionResult = 'canceled';
    } else if (user.subscription_status === 'active') {
      if (user.current_period_end && new Date(user.current_period_end) < now) {
        subscriptionResult = 'expired';
      } else {
        subscriptionResult = 'active';
      }
    } else {
      subscriptionResult = 'expired';
    }

    // JWT発行
    const token = generateToken(user);
    setAuthCookie(res, token);

    // パスワード以外のユーザー情報を返却
    const { password_hash, ...safeUser } = user;

    return res.status(200).json({
      user: safeUser,
      subscription_status: subscriptionResult,
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'サーバーエラーが発生しました' });
  }
}
