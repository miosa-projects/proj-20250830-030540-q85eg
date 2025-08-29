const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    const { username, email, password } = userData;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [result] = await pool.execute(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, hashedPassword]
    );
    
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, username, email, avatar_url, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async updateLastSeen(userId) {
    await pool.execute(
      'UPDATE users SET last_seen = NOW() WHERE id = ?',
      [userId]
    );
  }

  static async getOnlineUsers() {
    const [rows] = await pool.execute(`
      SELECT id, username, email, avatar_url 
      FROM users 
      WHERE last_seen > DATE_SUB(NOW(), INTERVAL 5 MINUTE)
    `);
    return rows;
  }

  static async validatePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = User;