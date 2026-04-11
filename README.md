# 🚀 IdeaSpark AI — Startup Idea Validator

> An AI-powered full-stack application that gives founders an instant, data-backed analysis of their startup ideas.

Built with **Next.js 16**, **Google Gemini AI**, and **Supabase** as part of the Schmooze Media Technical Screening Assignment.

---

## ✨ Features

- **AI Validation Engine** — Submits startup ideas to Gemini AI and receives structured, expert-quality analysis.
- **Profitability Score** — An integer score (0–100) with justification, rendered in a dynamic UI.
- **Risk Assessment** — Classifies risk as Low / Medium / High with visual icons and badge styling.
- **Competitor Analysis** — Identifies 3 real-world competitors with one-line differentiators each.
- **Tech Stack Recommendations** — Suggests 4–6 practical technologies for building the MVP.
- **Market & Customer Insights** — Generates a customer persona and market overview.
- **History Dashboard** — Displays past validation reports fetched from Supabase.
- **Premium UI** — Glassmorphism cards, animated gradients, Framer Motion transitions, and a fully responsive layout.

---

## 🛠️ Tech Stack

| Layer       | Technology                    |
|-------------|-------------------------------|
| Framework   | Next.js 16 (App Router)       |
| Language    | TypeScript                    |
| AI Model    | Google Gemini 2.5 Flash-Lite  |
| Database    | Supabase (PostgreSQL)         |
| Animations  | Framer Motion                 |
| Icons       | Lucide React                  |
| Styling     | Vanilla CSS (CSS Modules)     |

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or later
- A [Google AI Studio](https://aistudio.google.com/app/apikey) API Key (Gemini)
- A [Supabase](https://supabase.com/) project (optional, for history dashboard)

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd startup-validator
npm install
```

### 2. Configure Environment Variables

Copy the example file and fill in your credentials:

```bash
cp .env.example .env
```

Open `.env` and set:

```env
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: for history persistence
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Set Up Supabase (Optional)

Run the following SQL in your Supabase SQL editor to create the reports table:

```sql
CREATE TABLE reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  title TEXT NOT NULL,
  description TEXT,
  problem TEXT,
  customer TEXT,
  market TEXT,
  competitor JSONB,
  tech_stack JSONB,
  risk_level TEXT,
  profitability_score INTEGER,
  justification TEXT
);
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── validate/
│   │       └── route.ts        # Gemini AI integration & Supabase write
│   ├── dashboard/
│   │   └── page.tsx            # History dashboard
│   ├── globals.css             # Global styles & design tokens
│   └── page.tsx                # Main landing page
├── components/
│   ├── IdeaForm.tsx            # Input form component
│   ├── ValidationReport.tsx    # Report display component
│   └── ui/
│       ├── Button.tsx          # Reusable button
│       └── Card.tsx            # Glassmorphism card
└── lib/
    └── supabase.ts             # Supabase client
```

---

## 🔌 API Reference

### `POST /api/validate`

Validates a startup idea using Gemini AI.

**Request Body:**

```json
{
  "title": "AI-Powered Pet Groomer",
  "description": "An automated grooming system using computer vision..."
}
```

**Response:**

```json
{
  "id": "abc123",
  "title": "AI-Powered Pet Groomer",
  "problem": "Pet owners struggle to find affordable, consistent grooming services.",
  "customer": "Urban millennials with pets who value convenience.",
  "market": "The global pet care market is valued at $232 billion.",
  "competitor": [
    { "name": "Rover", "differentiation": "Rover connects pet owners with human groomers; our AI eliminates the human bottleneck." }
  ],
  "tech_stack": ["Next.js", "TensorFlow.js", "Python", "AWS Rekognition"],
  "risk_level": "Medium",
  "profitability_score": 74,
  "justification": "Strong market demand but high hardware and adoption costs.",
  "timestamp": "2026-04-09T00:00:00.000Z"
}
```

---

## 🎨 Design System

The application uses a **Neon-Glass** design language:

- **Colors**: HSL-tuned primary (`hsl(245, 85%, 65%)`), accent (`hsl(265, 85%, 60%)`), and cyan secondary (`hsl(190, 90%, 50%)`) tokens.
- **Glassmorphism**: `backdrop-filter: blur(16px)` panels with multi-layered shadows.
- **Gradient Mesh**: Four-point radial gradient background for depth.
- **Motion**: Framer Motion fade/slide transitions, staggered card animations.

---

## 🛠️ Uptime & Supabase Persistence

To prevent the Supabase free tier from pausing due to inactivity, this project includes a health check endpoint.

### Health Check Endpoint
- **URL**: `https://<your-domain>/api/health`
- **Method**: `GET`
- **Response**: `{ "status": "ok" }`

### Automated Monitoring
It is recommended to hit this endpoint every **24 hours** to ensure the project remains active. You can use free services such as:
- [UptimeRobot](https://uptimerobot.com/)
- [cron-job.org](https://cron-job.org/)
- [Vercel Cron Jobs](https://vercel.com/docs/cron-jobs)

### Vercel Deployment
This solution is fully compatible with Vercel. Once deployed, simply point your monitoring service to your production URL's `/api/health` path.

---

## 📜 License

MIT — built for educational and screening purposes.
