const { pool } = require('../config/database');

class Room {
  static async create(roomData) {
    const { name, type = 'direct', createdBy } = roomData;
    
    const [result] = await pool.execute(
      'INSERT INTO rooms (name, type, created_by) VALUES (?, ?, ?)',
      [name, type, createdBy]
    );
    
    return result.insertId;
  }

  static async findById(roomId) {
    const [rows] = await pool.execute(`
      SELECT r.*, u.username as creator_name 
      FROM rooms r
      JOIN users u ON r.created_by = u.id
      WHERE r.id = ?
    `, [roomId]);
    
    return rows[0];
  }

  static async findByUserId(userId) {
    const [rows] = await pool.execute(`
      SELECT DISTINCT r.*, 
             (SELECT COUNT(*) FROM messages WHERE room_id = r.id) as message_count,
             (SELECT MAX(created_at) FROM messages WHERE room_id = r.id) as last_message_at
      FROM rooms r
      JOIN room_participants rp ON r.id = rp.room_id
      WHERE rp.user_id = ?
      ORDER BY last_message_at DESC
    `, [userId]);
    
    return rows;
  }

  static async addParticipant(roomId, userId) {
    await pool.execute(
      'INSERT IGNORE INTO room_participants (room_id, user_id) VALUES (?, ?)',
      [roomId, userId]
    );
  }

  static async removeParticipant(roomId, userId) {
    await pool.execute(
      'DELETE FROM room_participants WHERE room_id = ? AND user_id = ?',
      [roomId, userId]
    );
  }

  static async getParticipants(roomId) {
    const [rows] = await pool.execute(`
      SELECT u.id, u.username, u.email, u.avatar_url, u.last_seen
      FROM users u
      JOIN room_participants rp ON u.id = rp.user_id
      WHERE rp.room_id = ?
    `, [roomId]);
    
    return rows;
  }

  static async findDirectRoom(userId1, userId2) {
    const [rows] = await pool.execute(`
      SELECT r.* 
      FROM rooms r
      JOIN room_participants rp1 ON r.id = rp1.room_id
      JOIN room_participants rp2 ON r.id = rp2.room_id
      WHERE r.type = 'direct'
        AND rp1.user_id = ?
        AND rp2.user_id = ?
    `, [userId1, userId2]);
    
    return rows[0];
  }
}

module.exports = Room;