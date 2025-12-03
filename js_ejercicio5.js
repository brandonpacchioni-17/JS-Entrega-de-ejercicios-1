const n1 = document.getElementById("n1");
const n2 = document.getElementById("n2");
const out = document.getElementById("output");

function parse(val){
  const num = Number(val);
  return Number.isFinite(num) ? num : null;
}

function show(msg){
  out.textContent = "Resultado: " + msg;
}

function calc(op){
  const a = parse(n1.value);
  const b = parse(n2.value);
  if(a === null || b === null){
    show("Error: ambos campos deben ser números");
    return;
  }
  if(op === "dividir" && b === 0){
    show("Error: división por cero no permitida");
    return;
  }
  const ops = {
    sumar: a + b,
    restar: a - b,
    multiplicar: a * b,
    dividir: a / b
  };
  show(String(ops[op]));
}

document.querySelectorAll("button[data-op]").forEach(btn=>{
  btn.addEventListener("click", ()=> calc(btn.dataset.op));
});