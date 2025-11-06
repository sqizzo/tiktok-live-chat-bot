import SpotifyWebApi from "spotify-web-api-node";
import express from "express";
import open from "open";
import "dotenv/config";

const app = express();

const spotifyApi = new SpotifyWebApi({
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  redirectUri: process.env.SPOTIFY_REDIRECT_URI,
});

const scopes = [
  "user-read-playback-state",
  "user-modify-playback-state",
  "user-read-currently-playing",
];

app.get("/login", (req, res) => {
  const authorizeURL = spotifyApi.createAuthorizeURL(scopes);
  res.redirect(authorizeURL);
});

app.get("/callback", async (req, res) => {
  const code = req.query.code;
  const data = await spotifyApi.authorizationCodeGrant(code);
  spotifyApi.setAccessToken(data.body.access_token);
  spotifyApi.setRefreshToken(data.body.refresh_token);

  console.log("✅ Spotify Authenticated");
  res.send("✅ Spotify Authenticated, you can close this tab.");

  setInterval(async () => {
    const refreshed = await spotifyApi.refreshAccessToken();
    spotifyApi.setAccessToken(refreshed.body.access_token);
  }, 1000 * 60 * 30);
});

export function startSpotifyAuthServer() {
  app.listen(8000, () => {
    console.log("🌐 Spotify Auth Server running on http://127.0.0.1:8000");
    console.log("Login at: http://127.0.0.1:8000/login");
    open("http://127.0.0.1:8000/login");
  });
}

export default spotifyApi;
