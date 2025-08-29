# Real-time Chat Application

A full-featured real-time chat application built with Node.js, Express, Socket.io, and MySQL.

## Features

- **Real-time messaging** with WebSocket support
- **User authentication** with JWT tokens
- **Message history** with pagination
- **Typing indicators** to show when users are typing
- **Online presence** tracking
- **File sharing** with support for images and documents
- **Emoji reactions** on messages
- **Direct messages** and group chats
- **RESTful API** for all operations

## Tech Stack

- **Backend**: Node.js, Express.js
- **Real-time**: Socket.io
- **Database**: MySQL
- **Authentication**: JWT
- **File Upload**: Multer
- **Testing**: Jest, Supertest
- **Containerization**: Docker

## Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- Docker (optional)

## Installation

### Local Development

1. Clone the repository:
```bash
git clone <repository-url>
cd realtime-chat
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Set up the database:
```bash
mysql -u root -p < schema.sql
```

5. Start the development server:
```bash
npm run dev
```

### Docker Setup

1. Build and run with Docker Compose:
```bash
docker-compose up --build
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Chat
- `GET /api/chat/rooms` - Get user's rooms
- `POST /api/chat/rooms` - Create new room
- `GET /api/chat/rooms/:roomId/messages` - Get room messages
- `POST /api/chat/direct` - Create direct message room

### File Upload
- `POST /api/file/upload` - Upload file

## WebSocket Events

### Client to Server
- `join-room` - Join a chat room
- `leave-room` - Leave a chat room
- `send-message` - Send a message
- `typing` - Start typing indicator
- `stop-typing` - Stop typing indicator
- `add-reaction` - Add emoji reaction
- `remove-reaction` - Remove emoji reaction

### Server to Client
- `new-message` - New message received
- `user-joined` - User joined room
- `user-left` - User left room
- `user-typing` - User is typing
- `user-stop-typing` - User stopped typing
- `online-users` - List of online users
- `message-reaction` - Message reaction updated

## Testing

Run the test suite:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test -- --coverage
```

## Project Structure

```
realtime-chat/
├── src/
│   ├── app.js              # Main application file
│   ├── config/            # Configuration files
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Express middleware
│   ├── socket/            # Socket.io handlers
│   ├── utils/             # Utility functions
│   └── uploads/           # File uploads directory
├── tests/                 # Test files
├── schema.sql            # Database schema
├── docker-compose.yml    # Docker configuration
├── Dockerfile            # Docker image
└── package.json          # Dependencies
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| DB_HOST | Database host | localhost |
| DB_USER | Database user | root |
| DB_PASSWORD | Database password | - |
| DB_NAME | Database name | chat_app |
| JWT_SECRET | JWT secret key | - |
| FRONTEND_URL | Frontend URL | http://localhost:3000 |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.