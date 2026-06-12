import Redis from "ioredis";
import express from "express";
import {leaderboardUpdate} from "./leaderboardupdate.js";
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
app.use(express.json());

// we use redis sorted set concept

// LIVE LEADERBOARD CONCEPT

// BUILD A PUB/SUB TO NOTIFY CLIENT ABOUT LEADERBOARD UPDATES


app.listen(3000, () => {
  console.log("Server is running");
  console.log("Redis Server is running");
});


app.post("/leaderboard/score", async (req, res) => {
  try {
    const { playerId, score } = req.body;
    await redis.zincrby(`leaderboard`, score, playerId);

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


    publisher.publish("leaderboardUpdates", JSON.stringify(topPlayers));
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