# Live Leaderboard

A real-time leaderboard system built with Node.js, Express, and Redis. This application enables live score tracking and ranking updates using Redis sorted sets and pub/sub messaging.

## Features

- **Real-time Score Updates**: Submit and track player scores with instant leaderboard updates
- **Top Players Ranking**: Fetch the top 3 players with their scores
- **Player Ranking**: Get individual player rankings by ID
- **Pub/Sub Notifications**: Real-time notifications for leaderboard updates using Redis pub/sub
- **Scheduled Updates**: Automated leaderboard updates every minute via cron job
- **Redis Sorted Sets**: Efficient storage and retrieval of ranked data

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for building REST APIs
- **Redis** - In-memory data store with pub/sub support
- **node-cron** - Scheduler for automated tasks
- **ioredis** - Redis client for Node.js

## Prerequisites

- Node.js (v14 or higher)
- Redis server running on localhost:6379

## Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the server:
```bash
npm test
```

The server will start on `http://localhost:3000` and connect to Redis at `localhost:6379`.

## API Endpoints

### Submit a Score
**POST** `/leaderboard/score`

Submit a new score for a player.

**Request Body:**
```json
{
  "playerId": "player123",
  "score": 150
}
```

**Response:**
```json
{
  "message": "Score submitted successfully",
  "data": {
    "playerId": "player123",
    "score": 150
  }
}
```

### Get Top Players
**GET** `/leaderboard/top`

Fetch the top 3 players with their scores.

**Response:**
```json
{
  "players": [
    "player123",
    350,
    "player456",
    280,
    "player789",
    210
  ]
}
```

### Get Player Rank
**GET** `/leaderboard/rank/:playerId`

Get the rank of a specific player.

**Response:**
```json
{
  "Rank": 1
}
```

## Architecture

### Data Storage
- **Redis Sorted Sets**: The leaderboard uses Redis sorted sets (`ZSET`) where:
  - Member: Player ID
  - Score: Player's score value
  - This allows for efficient ranking and retrieval

### Real-time Updates
- **Publisher**: Publishes leaderboard updates to the `leaderboardUpdates` channel
- **Subscriber**: Listens for updates on the channel and logs them
- **Cron Job**: Runs every minute to fetch top players and publish updates

### Event Flow
1. Player submits a score via POST endpoint
2. Score is incremented in Redis sorted set
3. Top players endpoint fetches current top 3
4. Update is published to all subscribers
5. Cron job periodically publishes top players every minute

## File Structure

```
live_leaderboard/
├── src/
│   ├── app.js                 # Main Express server and API endpoints
│   └── leaderboardupdate.js   # Pub/sub and cron job logic
├── package.json               # Project dependencies
└── Readme.md                  # This file
```

## Environment Configuration

The application is configured to connect to Redis at:
- **Host**: localhost
- **Port**: 6379

To modify Redis connection settings, edit the connection objects in [src/app.js](src/app.js).

## Error Handling

- Graceful Redis connection error handling with console logging
- Validation for empty leaderboards
- HTTP error responses with status codes and messages

## Future Enhancements

- Database persistence layer
- User authentication
- Configurable Redis connection via environment variables
- WebSocket support for real-time client updates
- Admin endpoints for leaderboard management
- Player statistics and history tracking

## License

ISC
