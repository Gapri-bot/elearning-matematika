const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let nama="";
const fb=(el,ok,h)=>{el.className="alert mt-2 "+(ok?"alert-success":"alert-warning");el.innerHTML=h};
const calc=(a,b)=>{const t=a/10|0,u=a%10,p=u*b,c=p/10|0;return{t,u,p,c,d:p%10,q:t*b+c}};
const OWL=w=>`<svg viewBox="0 0 120 120" width="${w}" height="${w}" class="owl" role="img" aria-label="Maskot burung hantu"><ellipse cx="60" cy="70" rx="40" ry="42" fill="#a5743a"/><ellipse cx="60" cy="82" rx="26" ry="26" fill="#f3d9a4"/><path d="M24 40q-8 20 4 34M96 40q8 20-4 34" stroke="#8a5a26" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="44" cy="54" r="14" fill="#fff"/><circle cx="76" cy="54" r="14" fill="#fff"/><circle cx="46" cy="55" r="6" fill="#222"/><circle cx="74" cy="55" r="6" fill="#222"/><path d="M54 62l6 11 6-11z" fill="#ff922b"/><path d="M60 8L18 26l42 16 42-16z" fill="#212529"/><path d="M96 28v22" stroke="#ffd43b" stroke-width="4"/><circle cx="96" cy="52" r="4" fill="#ffd43b"/></svg>`;
const ST={get(){try{return JSON.parse(localStorage.getItem("kalisusun"))||{}}catch(e){return{}}},set(o){try{localStorage.setItem("kalisusun",JSON.stringify({...ST.get(),...o}))}catch(e){}}};
function confetti(){for(let i=0;i<40;i++){const c=document.createElement("i");c.className="cf";c.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*360},90%,60%);animation-delay:${Math.random()}s`;document.body.appendChild(c);setTimeout(()=>c.remove(),3800)}}
const HOOK={1:()=>{const s=ST.get();if(s.nama&&!$("#nama").value)$("#nama").value=s.nama;$("#best").textContent=s.best!=null?"🏅 Skor terbaikmu: "+s.best:"";$("#lastbtn").hidden=!s.last},3:()=>{bags=3;drawBags()},4:()=>{ex=0;st=0;drawEx()},5:()=>{if(!lat.started)startLat()},6:()=>{if(!gm.started)startGame()},7:()=>initKuis(),8:()=>initHasil()};
function go(n){if(n===8&&!kz.done)return go(7);if(n===2||n===1){nama=$("#nama").value.trim();if(n===2)ST.set({nama})}
$$(".scene").forEach((e,i)=>e.hidden=i+1!==n);$("#pb").style.width=n*12.5+"%";$("#lbl").textContent="Adegan "+n+"/8";HOOK[n]&&HOOK[n]();scrollTo(0,0)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(+b.dataset.go)});
$("#mas").innerHTML=OWL(150);$$(".tip").forEach(t=>t.innerHTML=OWL(60)+'<div class="bubble">'+t.dataset.tip+"</div>");
$("#lastbtn").onclick=()=>{kz={started:1,done:1,i:9,a:ST.get().last,sel:null,chk:0};go(8)};
$("#clr").onclick=()=>{try{localStorage.removeItem("kalisusun")}catch(e){}$("#nama").value="";go(1)};
