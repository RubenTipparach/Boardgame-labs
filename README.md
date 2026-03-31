# Board Game Labs

An async-first board game platform for playing with friends, powered by Firebase. Inspired by [Rally the Troops](https://rally-the-troops.com/).

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- Firebase CLI (`npm install -g firebase-tools`)
- A Firebase project with Firestore and Authentication enabled
- A Vercel account (for frontend hosting)

### Local Development

```bash
npm install
cp .env.local.example .env.local   # fill in your Firebase config
npm run dev                        # http://localhost:3000
```

### Run Tests

```bash
npm test           # run once
npm run test:watch # watch mode
npm run typecheck  # TypeScript check
```

## Required Secrets & Environment Variables

### Vercel (Frontend)

Set these in your **Vercel project settings** under Settings > Environment Variables:

| Variable | Description | Where to find |
|---|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Web API key | Firebase Console > Project Settings > General > Web API Key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain | `<project-id>.firebaseapp.com` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID | Firebase Console > Project Settings > General |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Cloud Storage bucket | `<project-id>.appspot.com` (or `.firebasestorage.app`) |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | FCM sender ID | Firebase Console > Project Settings > Cloud Messaging |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase app ID | Firebase Console > Project Settings > General > Your Apps |

> **Note**: `NEXT_PUBLIC_` variables are embedded in the client bundle. Firebase client config is designed to be public — security is enforced by Firestore rules and server-side validation in Cloud Functions.

### GitHub Actions Secrets

Set these in your **GitHub repo** under Settings > Secrets and variables > Actions:

| Secret | Description | How to get it |
|---|---|---|
| `VERCEL_TOKEN` | Vercel API token for deployments | [Vercel Tokens](https://vercel.com/account/tokens) — create a new token |
| `VERCEL_ORG_ID` | Vercel team/org ID | Run `vercel link` locally, then check `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | Vercel project ID | Run `vercel link` locally, then check `.vercel/project.json` |
| `FIREBASE_SERVICE_ACCOUNT` | Firebase service account JSON (base64) | Firebase Console > Project Settings > Service Accounts > Generate New Private Key, then `base64 -w0 key.json` |
| `FIREBASE_PROJECT_ID` | Firebase project ID | Same as `NEXT_PUBLIC_FIREBASE_PROJECT_ID` |

#### Firebase env vars for GitHub Actions (set as repository variables or secrets):

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Same as Vercel — needed at build time |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Same as Vercel |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Same as Vercel |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Same as Vercel |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Same as Vercel |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Same as Vercel |

### Firebase Cloud Functions

Environment config for Cloud Functions (set via `firebase functions:config:set` or as Cloud Function secrets):

| Variable | Description | Required |
|---|---|---|
| `RESEND_API_KEY` | Resend API key for email notifications | When enabling email notifications |
| `DISCORD_BOT_TOKEN` | Discord bot token for move notifications | When enabling Discord notifications |
| `DISCORD_CHANNEL_ID` | Discord channel ID for game notifications | When enabling Discord notifications |

```bash
# Example: set Cloud Functions config
firebase functions:config:set resend.api_key="re_xxxxx"
firebase functions:config:set discord.bot_token="MTxx..." discord.channel_id="123..."
```

### Resend (Email Notifications)

1. Sign up at [resend.com](https://resend.com)
2. Create an API key under API Keys
3. Verify your sending domain under Domains
4. Add the API key as `RESEND_API_KEY` to Cloud Functions config

### Discord Bot (Discord Notifications)

1. Create a bot at [Discord Developer Portal](https://discord.com/developers/applications)
2. Under Bot, copy the token → `DISCORD_BOT_TOKEN`
3. Enable MESSAGE CONTENT intent
4. Invite the bot to your server with `Send Messages` permission
5. Copy the target channel ID → `DISCORD_CHANNEL_ID`

## CI/CD Pipeline

### GitHub Actions Workflows

| Workflow | Trigger | What it does |
|---|---|---|
| **CI** (`ci.yml`) | Every push & PR | Lint, typecheck, test |
| **Deploy Frontend** (`deploy-vercel.yml`) | Push to `main` | Build & deploy Next.js to Vercel |
| **Deploy Firebase** (`deploy-firebase.yml`) | Push to `main` (changes in `firebase/`) | Deploy Firestore rules, indexes, and Cloud Functions |

### Deployment Flow

```
Push to main
  ├─► CI: lint + typecheck + test
  ├─► Deploy Frontend: build Next.js → Vercel (production)
  └─► Deploy Firebase: rules + indexes + Cloud Functions → Firebase
```

Preview deployments are created automatically on PRs via the Vercel workflow.

## Project Structure

```
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Landing page
│   │   └── games/
│   │       ├── page.tsx        # Game gallery
│   │       └── [gameType]/     # Game detail/lobby
│   ├── components/             # React components
│   ├── lib/
│   │   ├── engine/             # Core game engine types & registry
│   │   └── firebase/           # Firebase client SDK helpers
│   ├── game-modules/           # Game implementations (pure functions)
│   │   └── mlem-space-agency/  # MLEM: Space Agency
│   └── data/                   # Static data (game catalog)
├── firebase/
│   ├── firestore.rules         # Security rules
│   ├── firestore.indexes.json  # Composite indexes
│   └── functions/              # Cloud Functions (2nd gen)
├── __tests__/                  # Test files
└── .github/workflows/          # CI/CD pipelines
```

## Architecture

See [architecture.md](./architecture.md) for the full technical design.

## License

MIT
