// Change this if your backend is deployed elsewhere (e.g. Render URL)
const API_URL = "http://localhost:3000";

const FOOD_ITEMS = [
  { name: "Pizza",    price: 250, emoji: "🍕" },
  { name: "Burger",   price: 150, emoji: "🍔" },
  { name: "Biryani",  price: 220, emoji: "🍛" },
  { name: "Momos",    price: 120, emoji: "🥟" },
  { name: "Fries",    price: 100, emoji: "🍟" },
  { name: "Coffee",   price: 80,  emoji: "☕" },
  { name: "Shawarma", price: 180, emoji: "🌯" },
  { name: "Noodles",  price: 160, emoji: "🍜" },
];

const foodGrid = document.getElementById("foodGrid");
const totalAmountEl = document.getElementById("totalAmount");
const streakCountEl = document.getElementById("streakCount");
const goalTextEl = document.getElementById("goalText");
const goalFillEl = document.getElementById("goalFill");
const goalCoinEl = document.getElementById("goalCoin");
const ledgerList = document.getElementById("ledgerList");
const ledgerEmpty = document.getElementById("ledgerEmpty");
const toastEl = document.getElementById("toast");

function renderFoodGrid() {
  foodGrid.innerHTML = "";
  FOOD_ITEMS.forEach((item) => {
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML = `
      <span class="food-emoji">${item.emoji}</span>
      <span class="food-name">${item.name}</span>
      <span class="food-price">₹${item.price}</span>
      <button class="skip-btn" data-name="${item.name}" data-price="${item.price}">
        Skip &amp; Save ₹${item.price}
      </button>
    `;
    foodGrid.appendChild(card);
  });

  document.querySelectorAll(".skip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const price = Number(btn.getAttribute("data-price"));
      handleSkip(name, price);
    });
  });
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function renderDashboard(data) {
  totalAmountEl.textContent = `₹${data.totalSaved}`;
  streakCountEl.textContent = data.streak;

  const goal = data.goal || 5000;
  const pct = Math.min(100, Math.round((data.totalSaved / goal) * 100));
  goalTextEl.textContent = `₹${data.totalSaved} / ₹${goal}`;
  goalFillEl.style.width = `${pct}%`;
  goalCoinEl.style.left = `${pct}%`;

  ledgerList.innerHTML = "";
  if (!data.entries || data.entries.length === 0) {
    ledgerList.appendChild(ledgerEmpty);
    return;
  }

  // most recent first
  [...data.entries].reverse().forEach((entry) => {
    const li = document.createElement("li");
    li.className = "ledger-entry";
    li.innerHTML = `
      <span>
        <span class="entry-item">${entry.item}</span>
        <span class="entry-date">${entry.date}</span>
      </span>
      <span class="entry-amount">+₹${entry.amount}</span>
    `;
    ledgerList.appendChild(li);
  });
}

async function loadDashboard() {
  try {
    const res = await fetch(`${API_URL}/api/dashboard`);
    const data = await res.json();
    renderDashboard(data);
  } catch (err) {
    console.error("Could not load dashboard:", err);
    showToast("Can't reach the backend — is server.js running?");
  }
}

async function handleSkip(name, price) {
  try {
    const res = await fetch(`${API_URL}/api/skip`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ item: name, amount: price }),
    });
    const data = await res.json();
    renderDashboard(data);
    showToast(`You skipped ${name} and saved ₹${price}!`);
  } catch (err) {
    console.error("Skip failed:", err);
    showToast("Couldn't save that — check the backend is running.");
  }
}

renderFoodGrid();
loadDashboard();
