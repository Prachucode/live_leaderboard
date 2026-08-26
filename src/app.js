import Redis from "ioredis";
import express from "express";
import {leaderboardUpdate} from "./leaderboardupdate.js";
import http from 'http'
import { WebSocketServer } from "ws";
import cors from 'cors'
export const redis = new Redis({
  host: "localhost",
  port: 6379,
});

redis.on('error', (err) => {
    console.error('Redis Connection Error:', err);
});

redis.on('ready', () => {
    console.log('Redis is connected and ready');
    leaderboardUpdate();
});
export const subscriber = new Redis({
  host: "localhost",
  port: 6379,
});
export const publisher = new Redis({
  host: "localhost",
  port: 6379,
});
const app = express();
app.use(cors({
  origin: "http://localhost:5173",
}));
app.use(express.json());

// we use redis sorted set concept

// LIVE LEADERBOARD CONCEPT

// BUILD A PUB/SUB TO NOTIFY CLIENT ABOUT LEADERBOARD UPDATES


const server = http.createServer(app);

export const wss = new WebSocketServer({
  server,
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
// connection test of websocket server

wss.on("connection", () => {
  console.log("Websocket connection done")
})

wss.on("close", () => {
  console.log("Connection closed")
})
const leaderboardchannel = 'scoreupdate'
  export async function getLeaderboard() {
  const topPlayers = await redis.zrevrange(
    "leaderboard",
    0,
    9,
    "WITHSCORES"
  );

  const players = [];

  for (let i = 0; i < topPlayers.length; i += 2) {
    players.push({
      playerId: topPlayers[i],
      score: Number(topPlayers[i + 1]),
      rank: i / 2 + 1,
    });
  }

  return players;
}

app.post("/leaderboard/score", async (req, res) => {
  try {
    const { playerId, score } = req.body;
    await redis.zincrby(`leaderboard`, score, playerId);
    await publisher.publish(
      leaderboardchannel,
      JSON.stringify({
        playerId,
        score,
      })
    );
    const data = {
        playerId,
        score
    }
    res.status(200).json({ message: "Score submitted successfully", data });
  } catch (error) {
    console.error("Error submitting score:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/leaderboard/top", async (req, res) => {
  try {
    const topPlayers = await redis.zrevrange(`leaderboard`, 0, 2, "WITHSCORES");
    if(!topPlayers.length) {
        throw new Error("No players found in the leaderboard");
    }
    const players = [];

for (let i = 0; i < topPlayers.length; i += 2) { // making things easier for react to fetch data
  players.push({
    playerId: topPlayers[i],
    score: Number(topPlayers[i + 1]),
    rank: i / 2 + 1,
  });
}
    res.status(200).json({ players: topPlayers });
  } catch (error) {
    console.error("Error fetching top players:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/leaderboard/rank/:playerId", async (req, res) => {
    try{
        const playerId = req.params.playerId;
        const rank = await redis.zrevrank(`leaderboard`, playerId);
        console.log(rank)
        res.status(200).json({ Rank: rank + 1});
    } catch (error) {
        console.error("Error fetching player rank:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});


// subscriber to listen for leaderboard updates

// export const subscribeToLeaderboardUpdates = () => {
//     subscriber.subscribe(channel, (data) => {
//         const payload = JSON.parse(data);
//         console.log("Received leaderboard update: ", payload);
//     });
// }