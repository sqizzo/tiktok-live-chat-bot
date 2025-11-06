# Sqizzo TikTok Live Chat Bot

A TikTok live chat bot that allows viewers to interact with Spotify through chat commands.

## Features

- Connects to TikTok live chat
- Handles chat commands with cooldown system
- Integrates with Spotify for music requests
- Auto-refreshing Spotify authentication

## Prerequisites

- Node.js installed
- Spotify Developer account
- TikTok account
- Euler API key for TikTok live connection

## Setup

1. Clone the repository
2. Install dependencies:

```sh
npm install
```

3. Copy `.env.example` to `.env` and fill in your credentials:

```env
TT_USERNAME='yourtiktokusername'
EULER_APIKEY=your_euler_api_key
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
SPOTIFY_REDIRECT_URI=http://127.0.0.1:8000/callback
```

## Running the Bot

Development mode with auto-restart:

```sh
npm run dev
```

Test Spotify integration:

```sh
npm test
```

## Available Commands

The bot responds to the following chat commands:

| Command  | Description                                | Example                        |
| -------- | ------------------------------------------ | ------------------------------ |
| `!hello` | Test command to check if bot is responsive | `!hello`                       |
| `!req`   | Request a song to play/queue on Spotify    | `!req never gonna give you up` |

### Command Cooldown

- Each user has a 80-second cooldown between commands
- Commands sent during cooldown period will be ignored

## Technical Details

- Built with Node.js
- Uses `tiktok-live-connector` for TikTok live chat connection
- Integrates with Spotify Web API for music control
- Express server for Spotify authentication
