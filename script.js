const button = document.querySelector("#click-button");
const resetButton = document.querySelector("#reset-button");
const message = document.querySelector("#message");
const countKey = "simple-button-app-click-count";
const deploymentTime = document.querySelector("#deployment-time");
const deploymentAge = document.querySelector("#deployment-age");

let clicks = Number(localStorage.getItem(countKey)) || 0;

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

showBuildTime();
