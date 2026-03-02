import { getAuthUser } from '../../../lib/auth';
import { query } from '../../../lib/db';

export default async function handler(req, res) {
  const decoded = getAuthUser(req);
  if (!decoded || decoded.role !== 'admin') {
    return res.status(403).json({ error: '管理者権限が必要です' });
  }

  if (req.method === 'GET') {
    try {
      const { status, search, page = 1, limit = 20 } = req.query;
      const offset = (parseInt(page) - 1) * parseInt(limit);

      let sql = 'SELECT id, email, phone, last_name, first_name, last_name_kana, first_name_kana, affiliation, department, position, postal_code, address, tel, stripe_customer_id, subscription_status, current_period_end, role, login_type, status, created_at, updated_at FROM membership_users WHERE 1=1';
      const params = [];

      if (status && status !== 'all') {
        sql += ' AND status = ?';
        params.push(status);
      }

      if (search) {
        sql += ' AND (email LIKE ? OR phone LIKE ? OR last_name LIKE ? OR first_name LIKE ? OR affiliation LIKE ?)';
        const searchParam = `%${search}%`;
        params.push(searchParam, searchParam, searchParam, searchParam, searchParam);
      }

      // 総件数
      const countSql = sql.replace(/SELECT .+ FROM/, 'SELECT COUNT(*) as total FROM');
      const countResult = await query(countSql, params);
      const total = countResult[0].total;

      sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
      params.push(parseInt(limit), offset);

      const members = await query(sql, params);

      return res.status(200).json({
        members,
        total,
        page: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
      });
    } catch (error) {
      console.error('Members list error:', error);
      return res.status(500).json({ error: 'サーバーエラーが発生しました' });
    }
  }

  if (req.method === 'PATCH') {
    try {
      const { id, status: newStatus, role: newRole } = req.body;

      if (!id) {
        return res.status(400).json({ error: 'ユーザーIDが必要です' });
      }

      const updates = [];
      const params = [];

      if (newStatus) {
        updates.push('status = ?');
        params.push(newStatus);
      }
      if (newRole) {
        updates.push('role = ?');
        params.push(newRole);
      }

      if (updates.length === 0) {
        return res.status(400).json({ error: '更新する項目がありません' });
      }

      params.push(id);
      await query(`UPDATE membership_users SET ${updates.join(', ')} WHERE id = ?`, params);

      return res.status(200).json({ message: '更新しました' });
    } catch (error) {
      console.error('Member update error:', error);
      return res.status(500).json({ error: 'サーバーエラーが発生しました' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const { id } = req.query;
      if (!id) {
        return res.status(400).json({ error: 'ユーザーIDが必要です' });
      }

      await query('DELETE FROM membership_users WHERE id = ? AND role != ?', [id, 'admin']);
      return res.status(200).json({ message: '削除しました' });
    } catch (error) {
      console.error('Member delete error:', error);
      return res.status(500).json({ error: 'サーバーエラーが発生しました' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
