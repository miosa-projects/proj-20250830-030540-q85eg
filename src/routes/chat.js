const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const Room = require('../models/Room');
const Message = require('../models/Message');
const router = express.Router();

// Get user's rooms
router.get('/rooms', authenticateToken, async (req, res) => {
  try {
    const rooms = await Room.findByUserId(req.user.userId);
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create room
router.post('/rooms', authenticateToken, async (req, res) => {
  try {
    const { name, type = 'group' } = req.body;
    
    const roomId = await Room.create({ name, type, createdBy: req.user.userId });
    await Room.addParticipant(roomId, req.user.userId);
    
    res.status(201).json({ roomId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get room messages
router.get('/rooms/:roomId/messages', authenticateToken, async (req, res) => {
  try {
    const { roomId } = req.params;
    const { limit = 50, offset = 0 } = req.query;
    
    const messages = await Message.findByRoomId(roomId, parseInt(limit), parseInt(offset));
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create direct room
router.post('/direct', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.body;
    
    let room = await Room.findDirectRoom(req.user.userId, userId);
    
    if (!room) {
      const roomId = await Room.create({ 
        name: `Direct-${req.user.userId}-${userId}`, 
        type: 'direct', 
        createdBy: req.user.userId 
      });
      
      await Room.addParticipant(roomId, req.user.userId);
      await Room.addParticipant(roomId, userId);
      
      room = await Room.findById(roomId);
    }
    
    res.json(room);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;