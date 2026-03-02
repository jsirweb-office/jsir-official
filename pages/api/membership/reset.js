import { query } from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'メールアドレスを入力してください' });
  }

  try {
    const users = await query('SELECT id FROM membership_users WHERE email = ?', [email]);

    // セキュリティ上、ユーザーが存在しなくても同じレスポンスを返す
    return res.status(200).json({
      message: 'パスワードリセットのメールを送信しました。メールをご確認ください。',
    });

    // TODO: メール送信実装
    // if (users.length > 0) {
    //   const resetToken = generateResetToken(users[0].id);
    //   await sendResetEmail(email, resetToken);
    // }
  } catch (error) {
    console.error('Reset error:', error);
    return res.status(500).json({ error: 'サーバーエラーが発生しました' });
  }
}
