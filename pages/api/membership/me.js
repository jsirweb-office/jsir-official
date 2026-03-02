import { getAuthUser } from '../../../lib/auth';
import { query } from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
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

    const { password_hash, ...safeUser } = users[0];
    return res.status(200).json({ user: safeUser });
  } catch (error) {
    console.error('Me error:', error);
    return res.status(500).json({ error: 'サーバーエラーが発生しました' });
  }
}
