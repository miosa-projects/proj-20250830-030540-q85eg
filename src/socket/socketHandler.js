const Message = require('../models/Message');
const User = require('../models/User');
const Room = require('../models/Room');

const connectedUsers = new Map();

function handleSocketConnection(socket) {
  console.log(`User ${socket.userId} connected`);
  
  connectedUsers.set(socket.userId, socket.id);
  
  // Update last seen
  User.updateLastSeen(socket.userId);
  
  // Join room
  socket.on('join-room', async (roomId) => {
    socket.join(roomId);
    socket.currentRoom = roomId;
    
    // Notify others in room
    socket.to(roomId).emit('user-joined', {
      userId: socket.userId,
      timestamp: new Date()
    });
    
    // Send online users
    const onlineUsers = await User.getOnlineUsers();
    io.emit('online-users', onlineUsers);
  });

  // Leave room
  socket.on('leave-room', (roomId) => {
    socket.leave(roomId);
    socket.to(roomId).emit('user-left', {
      userId: socket.userId,
      timestamp: new Date()
    });
  });

  // Send message
  socket.on('send-message', async (data) => {
    try {
      const { roomId, content, type = 'text' } = data;
      
      const messageId = await Message.create({
        senderId: socket.userId,
        roomId,
        content,
        type
      });
      
      const message = {
        id: messageId,
        senderId: socket.userId,
        roomId,
        content,
        type,
        createdAt: new Date(),
        username: socket.username
      };
      
      io.to(roomId).emit('new-message', message);
    } catch (error) {
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  // Typing indicator
  socket.on('typing', (data) => {
    socket.to(data.roomId).emit('user-typing', {
      userId: socket.userId,
      username: socket.username
    });
  });

  socket.on('stop-typing', (data) => {
    socket.to(data.roomId).emit('user-stop-typing', {
      userId: socket.userId
    });
  });

  // Add reaction
  socket.on('add-reaction', async (data) => {
    try {
      const { messageId, emoji } = data;
      await Message.addReaction(messageId, socket.userId, emoji);
      
      const reactions = await Message.getReactions(messageId);
      io.emit('message-reaction', { messageId, reactions });
    } catch (error) {
      socket.emit('error', { message: 'Failed to add reaction' });
    }
  });

  // Remove reaction
  socket.on('remove-reaction', async (data) => {
    try {
      const { messageId } = data;
      await Message.removeReaction(messageId, socket.userId);
      
      const reactions = await Message.getReactions(messageId);
      io.emit('message-reaction', { messageId, reactions });
    } catch (error) {
      socket.emit('error', { message: 'Failed to remove reaction' });
    }
  });

  // Disconnect
  socket.on('disconnect', () => {
    console.log(`User ${socket.userId} disconnected`);
    connectedUsers.delete(socket.userId);
    
    // Send updated online users
    User.getOnlineUsers().then(onlineUsers => {
      io.emit('online-users', onlineUsers);
    });
  });
}

module.exports = { handleSocketConnection };