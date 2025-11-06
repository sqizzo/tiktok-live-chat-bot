import { startSpotifyAuthServer } from "./modules/spotifyAuth.js";
import {
  searchSpotifyTrack,
  playSpotifyTrack,
  getMyDevice,
} from "./modules/spotifyQueue.js";

try {
  startSpotifyAuthServer();
} catch (error) {
  console.err("Auth spotify failed");
}

async function testFlow(params) {
  console.log("Waiting for Spotify authentication...");
  setTimeout(async () => {
    const device = await getMyDevice();

    console.log(device);
    const track = await searchSpotifyTrack(`${params}`);
    console.log(`🎧 Searching for '${params}`);

    if (track) {
      console.log(`Found: ${track.title} - ${track.artist}`);
      console.log("🎵 Trying to play/queue the track...");
      await playSpotifyTrack(track.uri);
    } else {
      console.log("No track found!");
    }
  }, 10000);
}

testFlow(`Rick Roll`);
