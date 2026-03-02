import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  port: parseInt(process.env.MYSQL_PORT || '3306'),
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

let tableInitialized = false;

export async function initializeTable() {
  if (tableInitialized) return;

  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS membership_users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) UNIQUE NULL,
      phone VARCHAR(20) UNIQUE NULL,
      password_hash VARCHAR(255) NOT NULL,
      last_name VARCHAR(100) DEFAULT '',
      first_name VARCHAR(100) DEFAULT '',
      last_name_kana VARCHAR(100) DEFAULT '',
      first_name_kana VARCHAR(100) DEFAULT '',
      affiliation VARCHAR(255) DEFAULT '',
      department VARCHAR(255) DEFAULT '',
      position VARCHAR(255) DEFAULT '',
      postal_code VARCHAR(20) DEFAULT '',
      address TEXT,
      tel VARCHAR(20) DEFAULT '',
      stripe_customer_id VARCHAR(255),
      stripe_subscription_id VARCHAR(255),
      subscription_status VARCHAR(50) DEFAULT 'none',
      current_period_end DATETIME,
      role VARCHAR(20) DEFAULT 'member',
      login_type VARCHAR(20) DEFAULT 'email',
      status VARCHAR(20) DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;

  await pool.execute(createTableSQL);

  // ログイン試行制限用テーブル
  const createLoginAttemptsSQL = `
    CREATE TABLE IF NOT EXISTS login_attempts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      identifier VARCHAR(255) NOT NULL,
      attempted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_identifier_time (identifier, attempted_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;

  await pool.execute(createLoginAttemptsSQL);

  tableInitialized = true;
}

export async function query(sql, params = []) {
  await initializeTable();
  const [rows] = await pool.execute(sql, params);
  return rows;
}

export default pool;
