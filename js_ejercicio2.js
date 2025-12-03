let clicks = 0;
const countEl = document.getElementById("count");
document.getElementById("countBtn").addEventListener("click", () => {
  clicks += 1;
  countEl.textContent = String(clicks);
});
document.getElementById("resetBtn").addEventListener("click", () => {
  clicks = 0;
  countEl.textContent = "0";
});