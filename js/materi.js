let bags=3,ex=0,st=0;const EX=[[23,3],[36,4]];
function drawBags(){$("#bags").innerHTML=Array(bags).fill('<div class="bag">👝<br>'+'<i class="m"></i>'.repeat(4)+'</div>').join("");
$("#eq").innerHTML=Array(bags).fill(4).join(" + ")+" = "+4*bags+"<br>"+bags+" × 4 = "+4*bags}
$("#add").onclick=()=>{if(bags<6){bags++;drawBags()}};$("#rst").onclick=()=>{bags=1;drawBags()};
$$("#opt3 button").forEach(b=>b.onclick=()=>{const ok=b.textContent==="12";fb($("#fb3"),ok,ok?"🎉 Benar! 4 + 4 + 4 = 12, atau 3 × 4 = 12.":"Belum tepat. Hitung kantongnya satu per satu: 4 + 4 + 4 = ... Coba lagi!")});
function drawEx(){const[a,b]=EX[ex],k=calc(a,b),h=st>=2&&k.q>9?k.q/10|0:"",tn=st>=2?k.q%10:"",on=st>=1?k.d:"";
const cl=i=>(st===1&&i===2)||(st===2&&i===1)?' class="hl"':"";
$("#exh").textContent=a+" × "+b;
$("#ex").innerHTML=`<table class="grid"><tr><td></td><td>${st>=1&&k.c?`<span class="cr">${k.c}</span>`:""}</td><td></td></tr><tr><td></td><td${cl(1)}>${k.t}</td><td${cl(2)}>${k.u}</td></tr><tr><td>×</td><td></td><td>${b}</td></tr><tr class="ln"><td>${h}</td><td${cl(1)}>${tn}</td><td${cl(2)}>${on}</td></tr></table>`;
const tx=["Susun angka ke bawah: satuan di bawah satuan, puluhan di bawah puluhan.",`Kalikan satuan: ${k.u} × ${b} = ${k.p}. Tulis ${k.d}${k.c?`, simpan ${k.c}`:""}.`,`Kalikan puluhan: ${k.t} × ${b} = ${k.t*b}${k.c?`, tambah simpanan ${k.c} = ${k.q}`:""}. Tulis ${k.q}. Jadi ${a} × ${b} = ${a*b}. 🎉`];
$("#extx").textContent=`Langkah ${st+1}: `+tx[st];$("#exp").disabled=st===0;$("#exn").disabled=st===2;
$$(".tab").forEach((t,i)=>t.className="btn btn-lg tab "+(i===ex?"btn-primary":"btn-outline-primary"))}
$("#exn").onclick=()=>{st++;drawEx()};$("#exp").onclick=()=>{st--;drawEx()};$("#exr").onclick=()=>{st=0;drawEx()};
$$(".tab").forEach(t=>t.onclick=()=>{ex=+t.dataset.ex;st=0;drawEx()});
