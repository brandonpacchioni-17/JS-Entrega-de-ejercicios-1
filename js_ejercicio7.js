const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{};:,.?/";
const lenEl = document.getElementById("len");
const pwdEl = document.getElementById("pwd");
const btn = document.getElementById("genBtn");

function generate(len){
  let out = "";
  for(let i=0;i<len;i++){
    const idx = Math.floor(Math.random() * charset.length);
    out += charset[idx];
  }
  return out;
}

btn.addEventListener("click", ()=>{
  const n = Number(lenEl.value);
  if(!Number.isFinite(n) || n < 4){
    pwdEl.textContent = "Error: la longitud debe ser >= 4";
    return;
  }
  pwdEl.textContent = generate(n);
});