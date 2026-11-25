const button = document.querySelector("#click-button");
const message = document.querySelector("#message");
const countKey = "simple-button-app-click-count";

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
