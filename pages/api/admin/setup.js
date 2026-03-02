import bcrypt from 'bcryptjs';
import { query } from '../../../lib/db';

// 初期管理者アカウント作成（1回のみ使用）
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // 管理者が既に存在するか確認
    const existing = await query('SELECT id FROM membership_users WHERE role = ?', ['admin']);
    if (existing.length > 0) {
      return res.status(400).json({ error: '管理者アカウントは既に存在します' });
    }

    const email = 'jsir.web@gmail.com';
    const password = 'open2000';
    const passwordHash = await bcrypt.hash(password, 10);

    await query(
      `INSERT INTO membership_users (email, password_hash, last_name, first_name, role, status, login_type, subscription_status)
       VALUES (?, ?, ?, ?, 'admin', 'active', 'email', 'active')`,
      [email, passwordHash, '管理者', 'JSIR']
    );

    return res.status(201).json({ message: '管理者アカウントを作成しました', email });
  } catch (error) {
    console.error('Admin setup error:', error);
    return res.status(500).json({ error: 'サーバーエラーが発生しました' });
  }
}
