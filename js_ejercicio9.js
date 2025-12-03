const STORAGE_KEY = "tareas_entrega_1";
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const clearDoneBtn = document.getElementById("clearDoneBtn");
const tasksEl = document.getElementById("tasks");

let tasks = [];

function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function load(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    tasks = raw ? JSON.parse(raw) : [];
    if(!Array.isArray(tasks)) tasks = [];
  }catch{ tasks = []; }
}

function render(){
  tasksEl.innerHTML = "";
  tasks.forEach(t => {
    const li = document.createElement("li");
    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.checked = t.completed;
    chk.addEventListener("change", ()=>{
      t.completed = chk.checked;
      save();
    });
    const span = document.createElement("span");
    span.textContent = " " + t.text;
    if(t.completed) span.style.opacity = "0.7";
    const del = document.createElement("button");
    del.textContent = "Eliminar";
    del.style.marginLeft = "0.5rem";
    del.addEventListener("click", ()=>{
      tasks = tasks.filter(x => x.id !== t.id);
      save(); render();
    });
    li.appendChild(chk);
    li.appendChild(span);
    li.appendChild(del);
    tasksEl.appendChild(li);
  });
}

function addTask(){
  const text = taskInput.value.trim();
  if(!text) return;
  tasks.push({ id: Date.now(), text, completed:false });
  taskInput.value = "";
  save(); render();
}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e)=>{ if(e.key === "Enter") addTask(); });
clearDoneBtn.addEventListener("click", ()=>{
  tasks = tasks.filter(t => !t.completed);
  save(); render();
});

load();
render();