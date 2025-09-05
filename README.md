# Tic-Tac-Toe Backend

This is a simple Node.js backend for a real-time Tic-Tac-Toe game using Express and Socket.IO.

## Features

- Real-time multiplayer communication via WebSockets
- Room-based game sessions
- Game restart functionality

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)

### Installation

```sh
npm install
```

### Running the Server

For development (with auto-restart on changes):

```sh
npm run dev
```

Or to run normally:

```sh
node index.js
```

The server will start on port `3001`.

## API & Socket Events

### REST API

- No REST endpoints currently implemented.

### Socket.IO Events

- `join_room`: Join a game room.
- `send_position`: Send a move to the opponent.
- `restart_trigger`: Request a game restart.
- `receive_position`: Receive a move from the opponent.
- `restart_game`: Receive a restart signal.

## Project Structure

```
index.js         # Main server file
package.json     # Project metadata and dependencies
.gitignore       # Node modules ignored
```

## License

ISC