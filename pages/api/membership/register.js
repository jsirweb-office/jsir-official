import bcrypt from 'bcryptjs';
import { query } from '../../../lib/db';
import { generateToken, setAuthCookie } from '../../../lib/auth';
import stripe from '../../../lib/stripe';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    email,
    phone,
    password,
    lastName,
    firstName,
    lastNameKana,
    firstNameKana,
    affiliation,
    department,
    position,
    postalCode,
    address,
    tel,
  } = req.body;

  // バリデーション
  if (!email && !phone) {
    return res.status(400).json({ error: 'メールアドレスまたは電話番号を入力してください' });
  }
  if (!password || password.length < 8) {
    return res.status(400).json({ error: 'パスワードは8文字以上で入力してください' });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'メールアドレスの形式が正しくありません' });
  }

  try {
    // 重複チェック
    if (email) {
      const existing = await query('SELECT id FROM membership_users WHERE email = ?', [email]);
      if (existing.length > 0) {
        return res.status(409).json({ error: 'このメールアドレスは既に登録されています' });
      }
    }
    if (phone) {
      const existing = await query('SELECT id FROM membership_users WHERE phone = ?', [phone]);
      if (existing.length > 0) {
        return res.status(409).json({ error: 'この電話番号は既に登録されています' });
      }
    }

    // パスワードハッシュ
    const passwordHash = await bcrypt.hash(password, 10);

    // Stripe Customer 作成
    const customer = await stripe.customers.create({
      email: email || undefined,
      phone: phone || undefined,
      name: `${lastName || ''} ${firstName || ''}`.trim() || undefined,
      metadata: {
        source: 'jsir_membership',
      },
    });

    // DBに保存
    const result = await query(
      `INSERT INTO membership_users
        (email, phone, password_hash, last_name, first_name, last_name_kana, first_name_kana,
         affiliation, department, position, postal_code, address, tel,
         stripe_customer_id, login_type, status, subscription_status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'none')`,
      [
        email || null,
        phone || null,
        passwordHash,
        lastName || '',
        firstName || '',
        lastNameKana || '',
        firstNameKana || '',
        affiliation || '',
        department || '',
        position || '',
        postalCode || '',
        address || '',
        tel || '',
        customer.id,
        email ? 'email' : 'phone',
      ]
    );

    const newUser = {
      id: result.insertId,
      email,
      phone,
      subscription_status: 'none',
      stripe_customer_id: customer.id,
    };

    // JWT発行
    const token = generateToken(newUser);
    setAuthCookie(res, token);

    return res.status(201).json({
      user: newUser,
      message: '会員登録が完了しました',
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ error: 'サーバーエラーが発生しました' });
  }
}
