# Board Game Platform — Architecture & Stack (Firestore Edition)

A Rally the Troops-inspired async-first board game platform for playing with friends, powered by Firebase.

## Core Philosophy

- **Database-first**: Game state lives in Firestore, always. No in-memory game sessions.
- **Async by default**: Games can sit idle for hours or days between moves with zero server overhead.
- **Real-time via listeners**: Firestore `onSnapshot` pushes updates to connected clients instantly — no polling needed.
- **Serverless infrastructure**: No servers to manage. Cloud Functions handle logic, Firestore handles state.

## Tech Stack

### Backend (Serverless)

| Layer | Technology | Why |
|---|---|---|
| Database | **Cloud Firestore** | Real-time sync, document model fits game state naturally, generous free tier |
| Auth | **Firebase Auth** | Google sign-in, magic links, email/password — zero config |
| Server Logic | **Cloud Functions (2nd gen)** | Move validation, notification dispatch, game lifecycle — no server to manage |
| Notifications | **Resend** (email) + **discord.js** (Discord) | Triggered from Cloud Functions on each move |

### Frontend

| Layer | Technology | Why |
|---|---|---|
| Framework | **Next.js** on Vercel (or Firebase Hosting) | SSR, fast deploys, pairs well with Firebase client SDK |
| Real-time | **Firestore `onSnapshot`** | Automatic UI updates when game state changes — replaces polling entirely |
| Game Rendering | HTML/CSS + positioned images (RTT style) or Canvas/SVG | Board state as DOM elements, no game engine needed |
| Auth UI | **FirebaseUI** or custom with Firebase Auth SDK | Drop-in sign-in flows |

### Hosting & Deployment

| Concern | Solution |
|---|---|
| Frontend | **Vercel** (Next.js) or **Firebase Hosting** (if going all-in on Firebase) |
| Backend | **Cloud Functions** — auto-scales, no infra to manage |
| Database | **Firestore** — fully managed, automatic backups |
| Cost | Free tier covers a friend group easily. Blaze plan (pay-as-you-go) if you grow. |

## Architecture Overview

```
Client (Next.js)
  │
  ├── onSnapshot(/games/:id) ◄──── Firestore pushes real-time updates
  ├── calls Cloud Function ──────► validateAndApplyMove()
  └── Firebase Auth ─────────────► Google sign-in / magic links
  │
  ▼
Cloud Functions
  │
  ├── Validates move using game module logic
  ├── Writes new state ──────────► Firestore (triggers onSnapshot for all clients)
  │
  └── Sends notifications
      ├──► Discord bot (post to channel/thread)
      └──► Resend (send "your turn" email)
```

## Firestore Data Model

```
/users/{userId}
  ├── username: "alice"
  ├── email: "alice@example.com"
  ├── discordId: "123456789"
  ├── notificationPrefs: { email: true, discord: true }
  └── createdAt: timestamp

/games/{gameId}
  ├── gameType: "chess"
  ├── status: "active" | "finished" | "abandoned"
  ├── players: ["userId1", "userId2"]       // array for array-contains queries
  ├── activePlayerId: "userId1"             // whose turn it is
  ├── winnerId: null
  ├── moveCount: 42
  ├── state: { ... }                        // full game state blob (JSON)
  ├── createdAt: timestamp
  └── updatedAt: timestamp

/games/{gameId}/moves/{moveId}
  ├── playerId: "userId1"
  ├── action: { type: "place", x: 3, y: 5 }
  ├── stateSnapshot: { ... }                // optional: state after this move (for replays)
  └── createdAt: timestamp

/games/{gameId}/chat/{messageId}            // optional: in-game chat
  ├── playerId: "userId1"
  ├── text: "Good move!"
  └── createdAt: timestamp
```

### Key Indexes (Composite)

```
games: players (array-contains) + status + updatedAt (desc)
  → "all my active games, most recent first"

games: players (array-contains) + activePlayerId + status
  → "all games where it's my turn"

games: gameType + status + createdAt (desc)
  → "open chess games looking for players"
```

## Game Module Pattern

Each game is a self-contained module that plugs into the core framework:

```
/games-modules
  /chess
    rules.js        # Game logic: legal moves, win conditions, state transitions
    setup.js         # Initial board state
    view.js          # What each player can see (handles hidden information)
    actions.js       # Available actions for current player
  /catan
    rules.js
    setup.js
    view.js
    actions.js
```

### Game Module Interface

Every game module exports:

- **`setup(options)`** — Returns initial game state
- **`actions(state, player)`** — Returns list of legal actions for a player
- **`move(state, player, action)`** — Validates and applies a move, returns new state
- **`view(state, player)`** — Returns the state filtered for what this player can see
- **`status(state)`** — Returns game status: whose turn, is it over, who won

These functions are pure and stateless — they run inside Cloud Functions with no side effects.

## Cloud Functions

### `createGame`

```
Input:  { gameType, options }
Action: Calls setup(), writes initial state to Firestore, adds creator as first player
Output: { gameId }
```

### `joinGame`

```
Input:  { gameId }
Action: Adds player to game, starts game if all seats filled
Output: { success }
```

### `submitMove`

```
Input:  { gameId, action }
Action:
  1. Read current game state from Firestore
  2. Verify it's this player's turn
  3. Call game.move(state, player, action) — validate & apply
  4. Call game.status(newState) — check if game over
  5. Write new state + move record (batched write)
  6. Trigger notification for next active player
Output: { newState (filtered via view()) }
```

### `onMoveWritten` (Firestore trigger)

```
Trigger: New document in /games/{gameId}/moves
Action:
  1. Look up next active player's notification preferences
  2. Send Discord message via bot if enabled
  3. Send email via Resend if enabled
```

## Client-Side Real-Time Integration

```javascript
// Listen to game state changes
const unsubscribe = onSnapshot(
  doc(db, "games", gameId),
  (snapshot) => {
    const game = snapshot.data();
    // Filter state through view() for this player
    const visibleState = gameModule.view(game.state, myPlayerId);
    updateUI(visibleState);
  }
);

// Listen to move history
const unsubMoves = onSnapshot(
  query(
    collection(db, "games", gameId, "moves"),
    orderBy("createdAt", "asc")
  ),
  (snapshot) => {
    const moves = snapshot.docs.map(d => d.data());
    updateMoveLog(moves);
  }
);
```

## Notification Flow

```
1. Player submits a move via Cloud Function
2. Cloud Function writes move to /games/{gameId}/moves
3. Firestore trigger (onMoveWritten) fires
4. Trigger function checks next player's notification prefs:

   Discord enabled?
   └──► POST to Discord channel via bot
        "🎲 It's your turn in Chess Game #42!"
        [Play Now](https://yourgame.app/games/42)

   Email enabled?
   └──► Send via Resend API
        Subject: "Your turn in Chess Game #42"
        Body: Link to game + last move summary
```

## Security Rules

Firestore security rules enforce access control without a backend:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Users can only read/write their own profile
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }

    // Games: any authenticated user can read games they're in
    match /games/{gameId} {
      allow read: if request.auth != null
                  && request.auth.uid in resource.data.players;
      // Writes only through Cloud Functions (no direct client writes)
      allow write: if false;
    }

    // Moves: readable by game players, writable only via Cloud Functions
    match /games/{gameId}/moves/{moveId} {
      allow read: if request.auth != null
                  && request.auth.uid in get(/databases/$(database)/documents/games/$(gameId)).data.players;
      allow write: if false;
    }

    // Chat: players can read and write to their game's chat
    match /games/{gameId}/chat/{messageId} {
      allow read, write: if request.auth != null
                         && request.auth.uid in get(/databases/$(database)/documents/games/$(gameId)).data.players;
    }
  }
}
```

## Key API Endpoints (Cloud Functions)

```
POST   /createGame          # Create a new game
POST   /joinGame             # Join an open game
POST   /submitMove           # Submit a move (validated server-side)
GET    /myGames              # All my active games (or use client-side query)
GET    /openGames            # Public games waiting for players
```

Most reads happen directly from the client via Firestore queries + listeners, not through Cloud Functions. Cloud Functions are only needed for writes that require server-side validation.

## Free Tier Budget (Friend Group)

| Resource | Free Daily Quota | Your Usage (est.) | Verdict |
|---|---|---|---|
| Firestore reads | 50,000/day | ~500–2,000 (listeners + queries) | Well within limits |
| Firestore writes | 20,000/day | ~50–200 (moves + state updates) | Well within limits |
| Firestore storage | 1 GiB | A few MB at most | Negligible |
| Cloud Functions invocations | 2M/month | ~1,000–5,000/month | Well within limits |
| Firebase Auth | Unlimited (email/Google) | A handful of users | Free |

For a friend group, you're unlikely to ever pay anything.

## Why This Stack Works

- **Zero infrastructure**: No servers, no databases to manage, no backups to configure.
- **Real-time for free**: Firestore listeners replace all polling logic.
- **Instant async**: Games sit in Firestore indefinitely. No processes to keep alive.
- **Fast to build**: Firebase Auth + Firestore + Cloud Functions = less plumbing, more game logic.
- **Free to run**: A friend group stays well within the Spark plan free tier.
- **Extensible**: Adding a new game means adding a new module folder — no framework changes needed.

## Tradeoffs to Know

- **Vendor lock-in**: Migrating off Firebase later is painful. Your data model, auth, and real-time logic are all coupled to Google's platform.
- **Limited querying**: No joins, no aggregations. Complex stats or leaderboards require maintaining separate aggregation documents manually.
- **Debugging**: No local database file to inspect. You're working through the Firebase console or the local emulator suite.
- **Cold starts**: Cloud Functions can have 1–3s cold start latency on the first invocation after idle. Not a problem for async games, but noticeable during live play.
