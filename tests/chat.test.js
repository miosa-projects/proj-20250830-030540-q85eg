const request = require('supertest');
const { app } = require('../src/app');
const Room = require('../src/models/Room');
const Message = require('../src/models/Message');

jest.mock('../src/models/Room');
jest.mock('../src/models/Message');

describe('Chat Routes', () => {
  let authToken;

  beforeAll(() => {
    authToken = 'valid-jwt-token';
  });

  describe('GET /api/chat/rooms', () => {
    it('should get user rooms', async () => {
      Room.findByUserId.mockResolvedValue([{ id: 1, name: 'Test Room' }]);

      const res = await request(app)
        .get('/api/chat/rooms')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveLength(1);
    });
  });

  describe('POST /api/chat/rooms', () => {
    it('should create a new room', async () => {
      Room.create.mockResolvedValue(1);

      const res = await request(app)
        .post('/api/chat/rooms')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'New Room', type: 'group' });

      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('roomId', 1);
    });
  });

  describe('GET /api/chat/rooms/:roomId/messages', () => {
    it('should get room messages', async () => {
      Message.findByRoomId.mockResolvedValue([{ id: 1, content: 'Hello' }]);

      const res = await request(app)
        .get('/api/chat/rooms/1/messages')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveLength(1);
    });
  });
});