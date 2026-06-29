# PersistIQ

> AI-powered Article Generator and Learning Roadmap builder using Gemini 2.5 + live web research.

---

## How to Obtain API Keys

### 1. Firebase (Auth, Firestore, Storage)

1. Go to https://console.firebase.google.com
2. Click **Add Project** → name it `persistiq` → Continue
3. Disable Google Analytics (optional) → Create Project
4. In the dashboard, click the **Web** icon (`</>`) → Register app → copy the config object values into `.env`
5. In the left sidebar:
   - **Authentication → Sign-in method:** Enable **Email/Password**, **Google**, and **GitHub**
   - For GitHub: you need a GitHub OAuth App (see below)
   - **Firestore Database → Create database** → Start in **test mode** (change rules before production)
   - **Storage → Get started** → default rules are fine for development

### 2. GitHub OAuth App (for GitHub login in Firebase)

1. Go to https://github.com/settings/developers → **New OAuth App**
2. Application name: `PersistIQ`
3. Homepage URL: `http://localhost:5173`
4. Authorization callback URL: `https://your_project_id.firebaseapp.com/__/auth/handler`
5. Copy **Client ID** and **Client Secret** → paste into Firebase Console → Authentication → Sign-in method → GitHub

### 3. Gemini API Key

1. Go to https://aistudio.google.com/app/apikey
2. Sign in with a Google account
3. Click **Create API Key** → copy the key into `.env` as `VITE_GEMINI_API_KEY`
4. The **Gemini 2.5 Flash** model is free within generous daily quotas

### 4. Web Search (DuckDuckGo)

1. DuckDuckGo is used for free real-time web search.
2. No API key or environment variables required — works out of the box!

---

## Local Development

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/persistiq.git
cd persistiq

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp example_env.md .env
# Edit .env and fill in all keys

# 4. Start the dev server
npm run dev

# Open http://localhost:5173
```

---

## Deployment (Vercel — Free Tier)

### Method A: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
# Follow prompts: framework = Vite, output dir = dist
```

### Method B: Vercel Dashboard (recommended)

1. Push your repo to GitHub
2. Go to https://vercel.com/new
3. Import the `persistiq` repository
4. **Framework Preset:** Vite
5. **Build Command:** `npm run build`
6. **Output Directory:** `dist`
7. Under **Environment Variables**, add every key from your `.env` file
8. Click **Deploy**

### Post-Deploy Firebase Setup

After deployment, go to **Firebase Console → Authentication → Settings → Authorized domains** and add your Vercel domain (e.g. `persistiq.vercel.app`).

---

## Project Structure

See `JULES_BUILD_PROMPT.md` for the full architecture reference.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| Auth | Firebase Authentication (Email, Google, GitHub, Guest) |
| Database | Firebase Firestore |
| Storage | Firebase Storage (PDF sharing) |
| AI | Gemini 2.5 Flash API |
| Web Search | Google Custom Search API |
| PDF | jsPDF |
| Deployment | Vercel (free tier) |

---

## License

MIT
