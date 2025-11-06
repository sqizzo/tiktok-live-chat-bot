import spotifyApi from "./spotifyAuth.js";

export async function searchSpotifyTrack(query) {
  const res = await spotifyApi.searchTracks(query, { limit: 1 });
  if (res.body.tracks.items.length > 0) {
    const track = res.body.tracks.items[0];
    return {
      uri: track.uri,
      title: track.name,
      artist: track.artists.map((a) => a.name).join(", "),
    };
  }
  return null;
}

export async function queueSpotifyTrack(trackUri) {
  try {
    await spotifyApi.addToQueue(trackUri);
    console.log(`🎶 Added to queue: ${trackUri}`);
  } catch (err) {
    console.error("❌ Failed to queue:", err.message);
  }
}

export async function getMyDevice() {
  try {
    const data = await spotifyApi.getMyDevices();
    const availableDevices = data.body.devices;
    return availableDevices;
  } catch (err) {
    console.log("Something went wrong!", err);
    return [];
  }
}

export async function playSpotifyTrack(trackUri) {
  try {
    const playback = await spotifyApi.getMyCurrentPlaybackState();
    if (playback.body && playback.body.is_playing) {
      await queueSpotifyTrack(trackUri);
    } else {
      await spotifyApi.play({ uris: [trackUri] });
    }
  } catch (err) {
    console.error("❌ Failed to play:", err.message);
  }
}
