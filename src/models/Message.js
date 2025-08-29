const { pool } = require('../config/database');

class Message {
  static async create(messageData) {
    const { senderId, roomId, content, type = 'text' } = messageData;
    
    const [result] = await pool.execute(
      'INSERT INTO messages (sender_id, room_id, content, type) VALUES (?, ?, ?, ?)',
      [senderId, roomId, content, type]
    );
    
    return result.insertId;
  }

  static async findByRoomId(roomId, limit = 50, offset = 0) {
    const [rows] = await pool.execute(`
      SELECT m.*, u.username, u.avatar_url 
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE m.room_id = ?
      ORDER BY m.created_at DESC
      LIMIT ? OFFSET ?
    `, [roomId, limit, offset]);
    
    return rows.reverse();
  }

  static async addReaction(messageId, userId, emoji) {
    const [result] = await pool.execute(
      'INSERT INTO message_reactions (message_id, user_id, emoji) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE emoji = ?',
      [messageId, userId, emoji, emoji]
    );
    return result;
  }

  static async removeReaction(messageId, userId) {
    await pool.execute(
      'DELETE FROM message_reactions WHERE message_id = ? AND user_id = ?',
      [messageId, userId]
    );
  }

  static async getReactions(messageId) {
    const [rows] = await pool.execute(`
      SELECT mr.*, u.username 
      FROM message_reactions mr
      JOIN users u ON mr.user_id = u.id
      WHERE mr.message_id = ?
    `, [messageId]);
    
    return rows;
  }
}

module.exports = Message;