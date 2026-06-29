# PersistIQ — Full-Stack Build Prompt for Jules

> **Project Name:** PersistIQ  
> **Stack:** React + Vite + Tailwind CSS (frontend) · Firebase (auth + storage + Firestore) · Gemini 2.5 Flash API (AI) · Google Custom Search API (internet resources) · jsPDF (PDF generation)  
> **Deployment Target:** Vercel (free tier)  
> **Theme:** White glassmorphism + Obsidian Blue — professional, clean, polished

---

## 0. Repository & Project Structure

```
persistiq/
├── public/
│   └── persistiq-logo.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/               # Reusable UI primitives
│   │   ├── layout/           # Navbar, Footer, PageWrapper
│   │   ├── landing/          # Landing page sections
│   │   ├── auth/             # Auth forms and providers
│   │   ├── dashboard/        # Dashboard home (choose tool)
│   │   ├── article/          # Article Generator feature
│   │   └── roadmap/          # Learning Roadmap feature
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── AuthPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ArticleGeneratorPage.jsx
│   │   └── LearningRoadmapPage.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useGemini.js
│   │   └── useRoadmap.js
│   ├── services/
│   │   ├── firebase.js
│   │   ├── geminiService.js
│   │   ├── searchService.js
│   │   └── pdfService.js
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env                      # actual env (gitignored)
├── example_env.md            # env template with instructions
├── README.md
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 1. Design System

### Color Palette
```css
/* globals in index.css and tailwind.config.js */
--obsidian-dark:   #0A0F1E   /* page bg, deepest surfaces */
--obsidian-mid:    #121929   /* card bg */
--obsidian-blue:   #1B3A6B   /* primary brand blue */
--obsidian-accent: #2563EB   /* interactive blue */
--glass-white:     rgba(255,255,255,0.06)  /* glass card bg */
--glass-border:    rgba(255,255,255,0.12)  /* glass card border */
--text-primary:    #F0F4FF
--text-secondary:  #94A3B8
--text-muted:      #475569
--success:         #10B981
--warning:         #F59E0B
--error:           #EF4444
```

### Typography
- **Display:** `Inter` (700–900 weight) for headings
- **Body:** `Inter` (400–500) for all body text
- **Mono:** `JetBrains Mono` for code/API snippets

### Glass Card Mixin (reusable class)
```css
.glass-card {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 16px;
}
```

### Tailwind Config Extensions
Extend `tailwind.config.js` with the above colors, blur utilities, and animation keyframes listed below.

---

## 2. Global Animations

Define these keyframes in `index.css`:

```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-12px); }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(37,99,235,0.3); }
  50%       { box-shadow: 0 0 40px rgba(37,99,235,0.6); }
}

@keyframes gradient-shift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes particle-drift {
  0%   { transform: translateY(0) translateX(0) rotate(0deg); opacity: 0.6; }
  100% { transform: translateY(-100vh) translateX(20px) rotate(360deg); opacity: 0; }
}
```

---

## 3. Page 1 — Landing Page (`/`)

### Layout Sections (top → bottom)

#### 3.1 Navbar
- Fixed top, glass-card style with blur
- Left: `PersistIQ` logo + wordmark in white
- Right: `Sign In` button (obsidian-accent outline) + `Get Started` button (filled blue)
- On scroll: add shadow and increase blur

#### 3.2 Hero Section
- Full-viewport height
- **Background:** animated radial gradient in obsidian-dark/obsidian-blue shifting slowly; 30–40 tiny floating white particle dots (CSS `@keyframes particle-drift` applied to absolutely positioned `<span>` elements with staggered `animation-delay`)
- **Center content (slide-up animation on load):**
  - Eyebrow label: `AI-Powered Research & Learning`  (small caps, obsidian-accent color)
  - H1: `Persist. Learn. Create.` (Inter 900, 64–80px, white, gradient text on "Create" word using obsidian-accent → blue-400)
  - Subheadline: `Generate deep-dive articles and personalized learning roadmaps, powered by Gemini 2.5 and real-time internet research.`
  - Two CTA buttons: `Start for Free →` (filled) · `See How It Works` (ghost)
  - Below CTAs: Three trust badges in a row: `🔒 Free Forever` · `⚡ Gemini 2.5` · `🌐 Live Web Search`

#### 3.3 Feature Cards (3-column grid)
- Glass cards with `float` animation staggered (0s, 0.3s, 0.6s delay)
- Card 1 — Article Generator:
  - Icon: document with sparkle (SVG)
  - Title: `AI Article Generator`
  - Body: Generate multi-page, research-backed PDF articles with real internet citations and a custom PersistIQ cover page.
- Card 2 — Learning Roadmap:
  - Icon: map/path SVG
  - Title: `Learning Roadmap`
  - Body: Choose 1–7 days or 1–4 weeks. Get a broken-down roadmap with curated resource links, milestone tracking, and progress markers.
- Card 3 — Smart Research:
  - Icon: magnifying glass + brain SVG
  - Title: `Live Web Research`
  - Body: Every output is powered by real-time internet search. No hallucinated citations — only verified links.

#### 3.4 How It Works (3-step timeline)
- Horizontal on desktop, vertical on mobile
- Step 1: Choose your tool
- Step 2: Enter your topic + preferences
- Step 3: Get a PDF article or interactive roadmap

#### 3.5 CTA Banner
- Glass card spanning full width
- Text: `Ready to build something that persists?`
- Button: `Create Your Account — It's Free`

#### 3.6 Footer
- Logo left, links center (Privacy, Terms, GitHub), social icons right
- Subtle top border (glass-border color)

---

## 4. Page 2 — Auth Page (`/auth`)

### Layout
- Full viewport, same animated background as landing (particle drift + radial gradient)
- Center: a single large glass card (max-w-md, centered)

### Card Contents
- Top: PersistIQ logo + `Welcome Back` / `Create Account` (toggle)
- **Sign In mode:**
  - Email input
  - Password input (with show/hide toggle)
  - `Forgot password?` link (right aligned)
  - `Sign In` primary button (full width, pulse-glow on hover)
  - Divider: `— or continue with —`
  - Google OAuth button (white glass style, Google icon)
  - GitHub OAuth button (white glass style, GitHub icon)
  - `Continue as Guest` button (text style, muted color)
  - Footer link: `Don't have an account? Create one →`

- **Create Account mode:**
  - Full Name input
  - Email input
  - Password input
  - Confirm Password input
  - `Create Account` primary button
  - Same OAuth options (Google, GitHub)
  - Footer link: `Already have an account? Sign in →`

### Validation
- Real-time inline error messages (red text below each field)
- Disable button while submitting; show spinner inside button

### Firebase Auth Setup (in `services/firebase.js`)
```js
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInAnonymously,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey:             process.env.VITE_FIREBASE_API_KEY,
  authDomain:         process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:          process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:      process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId:  process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:              process.env.VITE_FIREBASE_APP_ID,
};

const app  = initializeApp(firebaseConfig);
export const auth    = getAuth(app);
export const db      = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
```

---

## 5. Page 3 — Dashboard (`/dashboard`)

- Protected route (redirect to `/auth` if not logged in)
- Navbar: logo left, user avatar + display name right, Sign Out link
- Center: `What would you like to do today?` heading
- Two large glass cards side by side (stack on mobile):

  **Card A — Article Generator**
  - Icon + title + description
  - `Generate Article →` button

  **Card B — Learning Roadmap**
  - Icon + title + description
  - `Build Roadmap →` button

- Hover: cards lift (translate-y -4px) with blue glow

---

## 6. Page 4 — Article Generator (`/article`)

### Step 1: Input Form (glass card)
Fields:
- **Topic** (text input, required) — e.g. `Quantum Computing Explained`
- **Article Length** — dropdown: `2 pages`, `4 pages`, `6 pages`, `8 pages`, `10 pages`
- **Page Size** — dropdown: `A4`, `Letter (US)`, `A3`
- **Style** — dropdown: `Academic`, `Beginner Friendly`, `Technical Deep Dive`, `News Article`
- `Generate Article` button (full width, fills obsidian-accent)

### Step 2: Generation Progress (shown after submit)
- Animated stepper (4 steps):
  1. 🔍 Searching the web for latest sources…
  2. 🧠 Analyzing content with Gemini 2.5…
  3. ✍️ Writing your article…
  4. 📄 Building your PDF…
- Each step pulses when active, turns green (checkmark) when done

### Step 3: Result Panel (glass card)
- Article title + metadata (word count, pages, generated date)
- Scrollable preview of the article body (first 300 words + `…read more`)
- Sources used (list of links with domain icons)
- **Action Buttons row:**
  - `⬇ Download PDF` — triggers browser download with chosen save location
  - `🔗 Share Link` — generates a Firebase Storage public URL and copies to clipboard; shows toast `Link copied!`
  - `🔄 Regenerate` — resets to Step 1

### Gemini + Search Integration (`services/geminiService.js`)

```js
// Google Custom Search
export async function searchWeb(query) {
  const url = `https://www.googleapis.com/customsearch/v1?key=${import.meta.env.VITE_GOOGLE_SEARCH_API_KEY}&cx=${import.meta.env.VITE_GOOGLE_SEARCH_CX}&q=${encodeURIComponent(query)}&num=8`;
  const res  = await fetch(url);
  const data = await res.json();
  return data.items || [];
}

// Gemini 2.5 Flash article generation
export async function generateArticle({ topic, pages, style, searchResults }) {
  const snippets = searchResults.map((r, i) =>
    `[${i+1}] ${r.title}\n${r.snippet}\nURL: ${r.link}`
  ).join("\n\n");

  const prompt = `
You are an expert writer. Write a ${pages}-page ${style} article about: "${topic}".
Use the following real web search results as your primary sources and cite them inline as [1], [2], etc.

SOURCES:
${snippets}

FORMAT:
- Start with a compelling introduction
- Use clear section headings
- Cite sources inline
- End with a conclusion and References section listing all URLs

Write the full article now.
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 8192 }
      })
    }
  );
  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}
```

### PDF Generation (`services/pdfService.js`)

Use **jsPDF** (`npm install jspdf`).

```js
import jsPDF from "jspdf";

export function buildArticlePDF({ title, content, sources, pageSize = "a4" }) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: pageSize });

  // --- Cover Page ---
  doc.setFillColor(10, 15, 30);            // obsidian-dark
  doc.rect(0, 0, doc.internal.pageSize.width, doc.internal.pageSize.height, "F");

  // Logo text top-left
  doc.setTextColor(37, 99, 235);           // obsidian-accent blue
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text("PersistIQ", 14, 18);

  // Article title centered
  doc.setTextColor(240, 244, 255);
  doc.setFontSize(26);
  doc.setFont("helvetica", "bold");
  const titleLines = doc.splitTextToSize(title, 170);
  doc.text(titleLines, 105, 100, { align: "center" });

  // Generated date
  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184);
  doc.text(`Generated by PersistIQ · ${new Date().toLocaleDateString()}`, 105, 125, { align: "center" });

  // --- Content Pages ---
  doc.addPage();
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, doc.internal.pageSize.width, doc.internal.pageSize.height, "F");
  doc.setTextColor(10, 15, 30);
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");

  const lines = doc.splitTextToSize(content, 180);
  let y = 20;
  const pageH = doc.internal.pageSize.height - 20;
  lines.forEach(line => {
    if (y > pageH) { doc.addPage(); y = 20; }
    doc.text(line, 14, y);
    y += 6;
  });

  // --- Sources Page ---
  doc.addPage();
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.text("References", 14, 20);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  sources.forEach((src, i) => {
    if (y > pageH) { doc.addPage(); y = 20; }
    doc.setTextColor(37, 99, 235);
    doc.text(`[${i+1}] ${src.title} — ${src.link}`, 14, y);
    y += 7;
  });

  return doc;
}

export function downloadPDF(doc, filename) {
  doc.save(filename);
}

export async function uploadPDFToFirebase(doc, filename, storage) {
  const { ref, uploadBytes, getDownloadURL } = await import("firebase/storage");
  const pdfBlob = doc.output("blob");
  const storageRef = ref(storage, `articles/${filename}`);
  await uploadBytes(storageRef, pdfBlob, { contentType: "application/pdf" });
  const url = await getDownloadURL(storageRef);
  return url;
}
```

---

## 7. Page 5 — Learning Roadmap (`/roadmap`)

### Step 1: Input Form (glass card)
Fields:
- **Topic** (text input, required) — e.g. `Machine Learning`, `React.js`, `Data Structures`
- **Learning Period** — two-tab selector:
  - **Short (Days):** radio buttons `1 Day`, `2 Days`, `3 Days`, `4 Days`, `5 Days`, `6 Days`, `7 Days`
  - **Extended (Weeks):** radio buttons `1 Week`, `2 Weeks`, `3 Weeks`, `4 Weeks`
- `Generate Roadmap` button

### Step 2: Generation Progress
- Same 4-step animated stepper as Article Generator

### Step 3: Roadmap Display

Render a vertical timeline of milestone cards. Each card corresponds to a Day or Week period.

**Milestone Card structure:**
```
┌─────────────────────────────────────────────────────────┐
│  📅 Day 1 / Week 1  ·  [Topic chunk heading]           │
│  ─────────────────────────────────────────────────────  │
│  [2–4 sentence summary of what to study]               │
│                                                         │
│  Resources:                                             │
│  • 🔗 Resource Title — domain.com                      │
│  • 🔗 Resource Title — domain.com                      │
│                                                         │
│  [ Todo ]  [ Ongoing ]  [ Completed ]                  │
└─────────────────────────────────────────────────────────┘
```

- **Status buttons** — three side-by-side pill buttons per card:
  - `Todo` (default, muted gray background)
  - `Ongoing` (warning/amber, glowing border when active)
  - `Completed` (success/green, glowing border when active)
  - Clicking one makes it active and updates Firestore for that user + roadmap session

- Status is persisted to Firestore: `roadmaps/{userId}/{roadmapId}/milestones/{milestoneId}`

- At the top of the roadmap: a progress bar (% milestones completed)

### Gemini Roadmap Prompt (`services/geminiService.js`)

```js
export async function generateRoadmap({ topic, period, periodType, searchResults }) {
  const periodLabel = periodType === "days" ? `${period} days` : `${period} weeks`;
  const unitLabel   = periodType === "days" ? "Day" : "Week";
  const count       = period;

  const snippets = searchResults.map((r, i) =>
    `[${i+1}] ${r.title}\n${r.snippet}\nURL: ${r.link}`
  ).join("\n\n");

  const prompt = `
You are an expert learning curriculum designer. Create a structured learning roadmap for: "${topic}".
The learner has ${periodLabel} to complete this.

Use these real web resources:
${snippets}

Return ONLY valid JSON (no markdown, no preamble) in this exact shape:
{
  "title": "Learning Roadmap: ${topic}",
  "totalPeriods": ${count},
  "periodType": "${unitLabel}",
  "milestones": [
    {
      "id": "milestone-1",
      "period": "${unitLabel} 1",
      "heading": "Short descriptive heading",
      "summary": "2-4 sentence overview of what to study in this period.",
      "resources": [
        { "title": "Resource Title", "url": "https://...", "type": "article|video|docs" }
      ]
    }
  ]
}

Generate all ${count} milestone objects. Make the learning progressive and beginner-to-advanced.
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 8192 }
      })
    }
  );
  const data = await response.json();
  const raw  = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
}
```

### Firestore Schema
```
users/{userId}/
roadmaps/{roadmapId}/
  - topic: string
  - period: number
  - periodType: "days" | "weeks"
  - createdAt: timestamp
  - milestones: [
      { id, period, heading, summary, resources[], status: "todo"|"ongoing"|"completed" }
    ]
```

---

## 8. Routing & Auth Guard

Use `react-router-dom` v6.

```jsx
// App.jsx
<Routes>
  <Route path="/"          element={<LandingPage />} />
  <Route path="/auth"      element={<AuthPage />} />
  <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
  <Route path="/article"   element={<ProtectedRoute><ArticleGeneratorPage /></ProtectedRoute>} />
  <Route path="/roadmap"   element={<ProtectedRoute><LearningRoadmapPage /></ProtectedRoute>} />
</Routes>
```

`ProtectedRoute` checks `useAuth()` — if `user` is null redirect to `/auth`.

Guest users (`signInAnonymously`) are allowed through; show a banner: `You're using PersistIQ as a guest. Sign up to save your work.`

---

## 9. Dependencies (`package.json`)

```json
{
  "dependencies": {
    "firebase": "^10.12.0",
    "jspdf": "^2.5.1",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "react-router-dom": "^6.23.0",
    "react-hot-toast": "^2.4.1",
    "lucide-react": "^0.383.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.3",
    "vite": "^5.2.0"
  }
}
```

---

## 10. `example_env.md`

Create this file at the project root:

```markdown
# PersistIQ — Environment Variables Template

Copy these into a `.env` file at the project root.
Never commit `.env` to git — it is already in `.gitignore`.

---

## Firebase Configuration

\`\`\`env
VITE_FIREBASE_API_KEY=your_firebase_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
VITE_FIREBASE_APP_ID=your_firebase_app_id_here
\`\`\`

## Gemini API

\`\`\`env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
\`\`\`

## Google Custom Search (for real-time web research)

\`\`\`env
VITE_GOOGLE_SEARCH_API_KEY=your_google_api_key_here
VITE_GOOGLE_SEARCH_CX=your_custom_search_engine_id_here
\`\`\`
```

---

## 11. `README.md`

Create this file at the project root:

```markdown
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

### 4. Google Custom Search API (for live web research)

1. Go to https://developers.google.com/custom-search/v1/introduction
2. Click **Get a Key** → create or select a project → copy the API key into `.env` as `VITE_GOOGLE_SEARCH_API_KEY`
3. Go to https://programmablesearchengine.google.com/controlpanel/create
4. Set **Search the entire web** → Create → copy the **Search engine ID** into `.env` as `VITE_GOOGLE_SEARCH_CX`
5. Both are free up to 100 queries/day (more than enough for development)

---

## Local Development

\`\`\`bash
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
\`\`\`

---

## Deployment (Vercel — Free Tier)

### Method A: Vercel CLI

\`\`\`bash
npm install -g vercel
vercel login
vercel
# Follow prompts: framework = Vite, output dir = dist
\`\`\`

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
```

---

## 12. Firebase Security Rules (Firestore)

```
// firestore.rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## 13. Firebase Security Rules (Storage)

```
// storage.rules
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /articles/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## 14. Key Implementation Notes for Jules

1. **No backend server needed** — all API calls go directly from the browser (Vite proxies in dev if CORS is needed).

2. **Gemini 2.5 Flash model string:** `gemini-2.5-flash` (use in all API fetch calls).

3. **PDF Download with file picker:** Use `doc.save(filename)` from jsPDF — modern browsers open the native Save dialog. No backend needed.

4. **Share Link flow:**
   - Upload the jsPDF blob to Firebase Storage
   - Get the public download URL
   - Copy to clipboard using `navigator.clipboard.writeText(url)`
   - Show toast: `Link copied to clipboard!`

5. **Guest users:** `signInAnonymously()` from Firebase Auth — they can use all features but their data won't persist if they clear storage. Show a sticky banner encouraging sign-up.

6. **Responsive design:** All pages must be fully responsive. Use Tailwind's `sm:`, `md:`, `lg:` prefixes throughout.

7. **Error handling:** Wrap all API calls in `try/catch`. Show user-friendly error toasts using `react-hot-toast`.

8. **Loading states:** Every async action (auth, generate, search) must show a loading state — spinner inside the button and/or the animated stepper.

9. **Particle animation on landing:** Generate 30 `<span>` elements with JS in a `useEffect`, each with random `left`, `animation-delay`, and `animation-duration` values for a natural particle drift effect.

10. **Roadmap status persistence:** Save milestone statuses to Firestore on every status button click. Load them back when the page mounts.

---

## 15. Final Checklist Before Marking Complete

- [ ] Landing page fully animated and responsive
- [ ] Auth page: email/password, Google, GitHub, guest all working
- [ ] Dashboard: both tool cards present and linked
- [ ] Article Generator: search → Gemini → PDF with cover page → download + share link
- [ ] Learning Roadmap: search → Gemini JSON → milestone cards → status buttons → Firestore persistence → progress bar
- [ ] All pages use consistent glass card design system
- [ ] `example_env.md` contains all required keys
- [ ] `README.md` explains how to get every key and how to deploy
- [ ] `.env` is in `.gitignore`
- [ ] Vercel deployment config works (`npm run build` → `dist`)
