const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const DATA_FILE = path.join(__dirname, "data.json");

app.use(cors());
app.use(express.json());

// ---- simple JSON-file storage (enough for a hackathon demo) ----
function readData() {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function todayStr() {
  return new Date().toISOString().split("T")[0]; // YYYY-MM-DD
}

function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

// ---- routes ----

// GET dashboard summary (total saved, streak, goal, ledger entries)
app.get("/api/dashboard", (req, res) => {
  const data = readData();
  res.json(data);
});

// POST a skipped order -> updates wallet, streak, ledger
app.post("/api/skip", (req, res) => {
  const { item, amount } = req.body;

  if (!item || typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({ error: "item and a positive amount are required" });
  }

  const data = readData();
  const today = todayStr();

  // streak logic: same day = no change, consecutive day = +1, gap = reset to 1
  if (data.lastSkipDate === today) {
    // already counted today, streak stays the same
  } else if (data.lastSkipDate === yesterdayStr()) {
    data.streak += 1;
  } else {
    data.streak = 1;
  }
  data.lastSkipDate = today;

  data.totalSaved += amount;
  data.entries.push({
    item,
    amount,
    date: today,
    time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
  });

  writeData(data);
  res.json(data);
});

// Optional: update savings goal
app.post("/api/goal", (req, res) => {
  const { goal } = req.body;
  if (typeof goal !== "number" || goal <= 0) {
    return res.status(400).json({ error: "goal must be a positive number" });
  }
  const data = readData();
  data.goal = goal;
  writeData(data);
  res.json(data);
});

// Optional: reset everything (handy when rehearsing the demo)
app.post("/api/reset", (req, res) => {
  const data = {
    totalSaved: 0,
    goal: 5000,
    streak: 0,
    lastSkipDate: null,
    entries: [],
  };
  writeData(data);
  res.json(data);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`SkipSave backend running on http://localhost:${PORT}`);
});
