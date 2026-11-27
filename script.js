const button = document.querySelector("#click-button");
const resetButton = document.querySelector("#reset-button");
const themeToggle = document.querySelector("#theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const message = document.querySelector("#message");
const publicIp = document.querySelector("#public-ip");
const currentTime = document.querySelector("#current-time");
const currentDate = document.querySelector("#current-date");
const countKey = "simple-button-app-click-count";
const themeKey = "simple-button-app-theme";
const deploymentTime = document.querySelector("#deployment-time");
const deploymentAge = document.querySelector("#deployment-age");

let clicks = Number(localStorage.getItem(countKey)) || 0;

function applyTheme(theme) {
  const isLight = theme === "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  themeToggle.textContent = isLight ? "🌙" : "☀️";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeToggle.setAttribute("title", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeColor.setAttribute("content", isLight ? "#eef6ff" : "#101827");
}

applyTheme(localStorage.getItem(themeKey) || "dark");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem(themeKey, nextTheme);
  applyTheme(nextTheme);
});

function displayCount() {
  message.textContent = `You clicked the button ${clicks} ${clicks === 1 ? "time" : "times"}!`;
}

displayCount();

button.addEventListener("click", () => {
  clicks += 1;
  localStorage.setItem(countKey, String(clicks));
  displayCount();
});

resetButton.addEventListener("click", () => {
  clicks = 0;
  localStorage.setItem(countKey, "0");
  displayCount();
});

function updateClock() {
  const now = new Date();
  currentTime.dateTime = now.toISOString();
  currentTime.textContent = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(now);
  currentDate.textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(now);
}

updateClock();
setInterval(updateClock, 1000);

async function showPublicIp() {
  try {
    const response = await fetch("https://api.ipify.org?format=json", { cache: "no-store" });
    if (!response.ok) throw new Error("IP lookup failed");

    const data = await response.json();
    if (typeof data.ip !== "string" || !data.ip.trim()) throw new Error("Invalid IP response");
    publicIp.textContent = data.ip;
  } catch {
    publicIp.textContent = "Public IP unavailable. Check your connection and try again.";
  }
}

function formatAge(milliseconds) {
  const totalMinutes = Math.floor(milliseconds / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  if (days) return `${days}d ${hours}h ${minutes}m ago`;
  if (hours) return `${hours}h ${minutes}m ago`;
  return `${minutes}m ago`;
}

async function showBuildTime() {
  try {
    const response = await fetch(`/deployment.json?nocache=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Build time unavailable");

    const data = await response.json();
    const builtAt = new Date(data.builtAt);
    if (Number.isNaN(builtAt.getTime())) throw new Error("Invalid build time");

    deploymentTime.textContent = `Image built ${builtAt.toLocaleString()}`;
    const updateAge = () => {
      deploymentAge.textContent = `${formatAge(Date.now() - builtAt.getTime())} (estimated)`;
    };
    updateAge();
    setInterval(updateAge, 60000);
  } catch {
    deploymentTime.textContent = "Build time unavailable. Redeploy the latest commit in Coolify.";
  }
}

showPublicIp();
showBuildTime();
