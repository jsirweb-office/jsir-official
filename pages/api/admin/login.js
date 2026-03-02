import bcrypt from 'bcryptjs';
import { query } from '../../../lib/db';
import { generateToken, setAuthCookie } from '../../../lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'メールアドレスとパスワードを入力してください' });
  }

  try {
    const users = await query(
      'SELECT * FROM membership_users WHERE email = ? AND role = ?',
      [email, 'admin']
    );

    if (!users || users.length === 0) {
      return res.status(401).json({ error: '管理者アカウントが見つかりません' });
    }

    const user = users[0];

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ error: '認証に失敗しました' });
    }

    const token = generateToken(user);
    setAuthCookie(res, token);

    const { password_hash, ...safeUser } = user;
    return res.status(200).json({ user: safeUser });
  } catch (error) {
    console.error('Admin login error:', error);
    return res.status(500).json({ error: 'サーバーエラーが発生しました' });
  }
}
