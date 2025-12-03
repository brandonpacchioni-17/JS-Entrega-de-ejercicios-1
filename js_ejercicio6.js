let seconds = 0;
let timerId = null;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function fmt(n){ return String(n).padStart(2,"0"); }
function update(){
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  display.textContent = `${fmt(h)}:${fmt(m)}:${fmt(s)}`;
}

startBtn.addEventListener("click", ()=>{
  if(timerId !== null) return;
  timerId = setInterval(()=>{ seconds += 1; update(); }, 1000);
});

pauseBtn.addEventListener("click", ()=>{
  clearInterval(timerId);
  timerId = null;
});

resetBtn.addEventListener("click", ()=>{
  clearInterval(timerId);
  timerId = null;
  seconds = 0;
  update();
});

update();