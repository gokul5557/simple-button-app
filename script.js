const button = document.querySelector("#click-button");
const message = document.querySelector("#message");
let clicks = 0;

button.addEventListener("click", () => {
  clicks += 1;
  message.textContent = `You clicked the button ${clicks} ${clicks === 1 ? "time" : "times"}!`;
});
