# 🎮 Roblox → Website Leaderboard

A real-time leaderboard that syncs player stats from a **Roblox game** to a **live website** using Supabase as the backend.

---

## 🔧 How It Works

```
Roblox Game → Supabase REST API → React Website
```

1. A player clicks the in-game block
2. Their points increment and are sent to Supabase via HTTP POST
3. The React frontend fetches and displays all players ranked by points

---

## 📁 Project Structure

```
├── frontend/
│   ├── src/
│   │   └── App.jsx        # Leaderboard UI
│   ├── .env               # Supabase credentials (never commit this!)
│   └── .gitignore
└── roblox/
    ├── script.lua         # Main click handler + Supabase sender
    └── env.lua            # Roblox-side credentials
```

---

## 🗄️ Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Create a table called `Leaderboard` with the following columns:

| Column | Type | Notes |
|---|---|---|
| `playerName` | text | Primary / unique key |
| `points` | int8 | Default: 0 |

3. Enable **Row Level Security** and add the following policies:

| Policy Name | Command | Using/Check |
|---|---|---|
| Allow anonymous reads | `SELECT` | `true` |
| Allow anonymous inserts | `INSERT` | `true` |
| Allow anonymous updates | `UPDATE` | `true` |

> Roblox uses an **upsert** (`on_conflict=playerName`) so all three policies are required.

---

## 🤖 Roblox Setup

1. Place `script.lua` inside a Script in your game
2. Place `env.lua` as a sibling ModuleScript and fill in your credentials:

```lua
return {
    SUPABASE_URL = "https://your-project.supabase.co",
    SUPABASE_KEY = "your-anon-key",
    TABLE_NAME = "Leaderboard"
}
```

3. Enable **HTTP Requests** in Game Settings → Security

---

## 💻 Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Then run:

```bash
npm run dev
```

---

## 🚀 Deployment

The frontend can be deployed to **Vercel** or **Netlify** in one click. Just add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in the dashboard.

---

## ⚠️ Security Notes

- **Never commit your `.env` file** — make sure `.env` is listed in `.gitignore`
- The Supabase **anon key** is safe to use on the frontend for reads
- For write operations from Roblox, consider using Row Level Security policies to restrict inserts
- Rotate any keys that have already been committed to a public repo
