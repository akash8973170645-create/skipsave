# SkipSave

Skip the order, keep the money — a savings passbook that turns impulse food-delivery cravings into a visible, growing savings habit.

## How it works
- Tap **Skip & Save** on a food card instead of ordering it.
- The amount gets stamped into your virtual **Savings Passbook** (right panel).
- Track your streak (days in a row you've skipped at least one order) and progress toward your savings goal.

## Folder structure
```
skipsave/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── backend/
    ├── server.js
    ├── package.json
    └── data.json   (acts as the storage — auto-updates as you use the app)
```

## Run it locally

### 1. Start the backend
```bash
cd backend
npm install
node server.js
```
You should see: `SkipSave backend running on http://localhost:3000`

### 2. Open the frontend
Just open `frontend/index.html` in your browser (or use VS Code's Live Server extension).
The frontend is already pointed at `http://localhost:3000` — make sure the backend is running first.

## API endpoints
| Method | Route | Body | Description |
|---|---|---|---|
| GET | `/api/dashboard` | — | Returns total saved, streak, goal, and ledger entries |
| POST | `/api/skip` | `{ "item": "Pizza", "amount": 250 }` | Records a skip, updates wallet + streak |
| POST | `/api/goal` | `{ "goal": 5000 }` | Updates the savings goal |
| POST | `/api/reset` | — | Resets all data (useful before a demo rehearsal) |

## Deploying for the hackathon
- **Backend** → Render or Railway (free tier, deploys straight from GitHub)
- **Frontend** → Vercel, Netlify, or GitHub Pages
- Once deployed, update `API_URL` at the top of `frontend/script.js` from `http://localhost:3000` to your live backend URL.

## Roadmap (mention in pitch, not built yet)
- Real bank/UPI Autopay integration to actually transfer skipped amounts
- Optional "investing mode" via a broker API for users who want to invest instead of save
- ML-based detection of personal spending patterns to suggest a personalized goal
