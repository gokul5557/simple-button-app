const button = document.querySelector("#click-button");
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

function formatAge(milliseconds) {
  const totalMinutes = Math.floor(milliseconds / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  if (days) return `${days}d ${hours}h ${minutes}m ago`;
  if (hours) return `${hours}h ${minutes}m ago`;
  return `${minutes}m ago`;
}

async function showDeploymentTime() {
  try {
    const response = await fetch(`/deployment.json?nocache=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Deployment timestamp unavailable");

    const data = await response.json();
    const startedAt = new Date(data.startedAt);
    if (Number.isNaN(startedAt.getTime())) throw new Error("Invalid timestamp");

    deploymentTime.textContent = `App started ${startedAt.toLocaleString()}`;
    const updateAge = () => {
      deploymentAge.textContent = `${formatAge(Date.now() - startedAt.getTime())} (your browser's estimate)`;
    };
    updateAge();
    setInterval(updateAge, 60000);
  } catch {
    deploymentTime.textContent = "App start time is unavailable.";
  }
}

showDeploymentTime();
