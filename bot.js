import { TikTokLiveConnection, WebcastEvent } from "tiktok-live-connector";
import "dotenv/config";
import { startSpotifyAuthServer } from "./modules/spotifyAuth.js";
import {
  searchSpotifyTrack,
  playSpotifyTrack,
} from "./modules/spotifyQueue.js";
const tiktokUsername = `${process.env.TT_USERNAME}`;

const userCooldowns = new Map();
const COMMAND_COOLDOWN = 80 * 1000;

const connection = new TikTokLiveConnection(tiktokUsername, {
  signApiKey: process.env.EULER_APIKEY,
  processInitialData: false,
});
const botname = "[SQZ-BOT]";
const command_user = [];

const connectStartTime = Date.now();

try {
  startSpotifyAuthServer();
} catch (error) {
  console.err("Auth spotify failed");
}

connection
  .connect()
  .then(() => {
    console.log(`--- Starting ${botname}  connection ---`);
    console.log(`Connected to ${connection.roomId}`);
    console.log("--- --- --- --- ---");
  })
  .catch((err) => {
    console.error(`Connection failed ${err}`);
    return;
  });

// Buat handle command chat
connection.on(WebcastEvent.CHAT, async (data) => {
  // TikTok createTime dalam detik, ubah ke ms
  const messageTime = data.common.createTime;

  // Skip chat yang muncul sebelum bot start
  if (messageTime > connectStartTime) {
    if (data.comment.charAt(0) === "!") {
      // get command
      const command_trim = data.comment
        .toLowerCase()
        .split(" ")[0]
        .substring(1);

      // cari sender
      const sender = data.user.uniqueId;

      // check cooldown
      const now = Date.now();
      const lastCommandTime = userCooldowns.get(sender) || 0;
      if (now - lastCommandTime < COMMAND_COOLDOWN) {
        console.log(
          `${botname} -- ${sender} is on cooldown. Ignoring command.`
        );
        return;
      }

      // Update last command time
      userCooldowns.set(sender, now);

      switch (command_trim) {
        case "hello":
          console.log(`===================================`);
          console.log(`${botname} -- Triggered 'hello' command by ${sender}`);
          console.log(`===================================`);
          break;

        case "req":
          console.log(`===================================`);
          console.log(`${botname} -- Triggered 'req' command by ${sender}`);
          const payload = data.comment
            .toLowerCase()
            .split(" ")
            .slice(1)
            .join(" ");
          if (payload.length > 0) {
            console.log(`${botname} -- ${sender} requested '${payload}'`);
            const track = await searchSpotifyTrack(payload);

            if (track) {
              console.log(`🎧 Found: ${track.title} - ${track.artist}`);
              await playSpotifyTrack(track.uri);
            } else {
              console.log(`❌ No results found for '${query}'`);
            }
          } else {
            console.log("No payload provided for !req");
          }
          console.log(`===================================`);
          break;

        default:
          console.log(`===================================`);
          console.log(
            `${botname} -- Unknown command '${command_trim}' by ${sender}`
          );
          console.log(`===================================`);
          break;
      }
    }
  }
});
