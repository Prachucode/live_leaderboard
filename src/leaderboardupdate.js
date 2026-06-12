import nodeCron from 'node-cron';
import { redis } from './app.js';
import { publisher } from './app.js';
import {subscriber} from './app.js'
// making a promise instead of callback for better error handling and readability
const channel = "leaderboardUpdates";
export const leaderboardUpdate = () => {
     // Subscribe to leaderboard updates once (outside the cron job)
     subscriber.subscribe(channel, (err) => {
        if (err) {
            console.error('Error subscribing to channel:', err);
        } else {
            console.log('Subscribed to leaderboard updates channel');
        }
     });
// once subscribed no need to subscribe in every listen

// .on event listener works automatically as new message is published
     subscriber.on('message', (chan, data) => {
        if (chan === channel) {
            const payload = JSON.parse(data);
            console.log("Received leaderboard update: ", payload);
        }
     });

     // Schedule the leaderboard update to run every minute
     nodeCron.schedule('* * * * *', async () => { 
        console.log('Updating leaderboard...');
 
        const topPlayers = await redis.zrevrange(`leaderboard`, 0, 2, "WITHSCORES");
        console.log('Top players:', topPlayers);
        if(!topPlayers || topPlayers.length === 0) {
            console.log("No players found in the leaderboard");
            return;
        }
        const payload = {
            topPlayers: JSON.stringify(topPlayers),
            sentAt: new Date().toISOString()
        }
        console.log('Publishing payload:', payload);
        publisher.publish(channel, JSON.stringify(payload));
        
     });
    }



