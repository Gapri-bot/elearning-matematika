const L=[[21,4],[32,3],[43,2],[15,4],[27,3],[38,5]];let lat={started:0};
function startLat(){lat={started:1,i:0,s:0,stars:0};drawLat()}
function drawLat(){if(lat.i>=L.length){$("#lat").innerHTML=`<div class="fs-3">🎉 Hebat! Semua soal selesai.<br>⭐ ${lat.stars} dari ${L.length}</div><div><button class="btn btn-outline-primary mt-2" id="lre">Ulangi Latihan</button></div>`;$("#lre").onclick=startLat;confetti();return}
const[a,b]=L[lat.i],k=calc(a,b);lat.s=0;
$("#lat").innerHTML=`<h5>Soal ${lat.i+1} dari ${L.length} · ⭐ ${lat.stars}</h5><table class="grid"><tr><td></td><td>${k.c?'<input id="ic" class="in cr" inputmode="numeric" maxlength="1" aria-label="simpan">':""}</td><td></td></tr><tr><td></td><td>${k.t}</td><td>${k.u}</td></tr><tr><td>×</td><td></td><td>${b}</td></tr><tr class="ln"><td colspan="2"><input id="ip" class="in" inputmode="numeric" maxlength="2" disabled aria-label="hasil puluhan"></td><td><input id="iu" class="in" inputmode="numeric" maxlength="1" aria-label="hasil satuan"></td></tr></table><div class="my-2"><button class="btn btn-primary btn-lg" id="lck">Periksa Langkah</button> <button class="btn btn-outline-secondary btn-lg" id="lhn">💡 Petunjuk</button></div><div id="lfb"></div>`;
const hint=()=>lat.s===0?`Coba hitung ${k.u} × ${b} = ${k.p}. Tulis angka satuannya${k.c?", simpan angka puluhannya di lingkaran":""}.`:`Hitung ${k.t} × ${b}${k.c?`, lalu tambah simpanan ${k.c}`:""}.`;
$("#lhn").onclick=()=>fb($("#lfb"),0,"💡 "+hint());
$("#lck").onclick=()=>{const v=id=>$(id).value.trim();
if(lat.s===0){const ok=v("#iu")!==""&&+v("#iu")===k.d&&(!k.c||(v("#ic")!==""&&+v("#ic")===k.c));
if(ok){lat.s=1;$("#iu").disabled=true;if(k.c)$("#ic").disabled=true;$("#ip").disabled=false;$("#ip").focus();fb($("#lfb"),1,"👍 Benar! Sekarang kalikan puluhan"+(k.c?" lalu tambah simpanan.":"."))}else fb($("#lfb"),0,"Belum tepat. "+hint())}
else if(v("#ip")!==""&&+v("#ip")===k.q){lat.stars++;$("#lck").hidden=$("#lhn").hidden=true;fb($("#lfb"),1,`🎉 Hebat! ${a} × ${b} = ${a*b}<br><button class="btn btn-success mt-2" id="lnx">${lat.i===L.length-1?"Selesai":"Soal Berikutnya →"}</button>`);$("#lnx").onclick=()=>{lat.i++;drawLat()}}
else fb($("#lfb"),0,"Belum tepat. "+hint())}}
const P=[["12 × 3",36],["21 × 4",84],["15 × 2",30],["32 × 3",96]],C=[["Ada 4 kotak, setiap kotak berisi 12 pensil. Berapa pensil semuanya?",12,4],["Ada 5 rak, setiap rak berisi 14 buku. Berapa buku semuanya?",14,5],["Ada 3 keranjang, setiap keranjang berisi 25 buah. Berapa buah semuanya?",25,3]];
let gm={started:0};
function startGame(){gm={started:1,sel:null,done:0};
$("#pair").innerHTML=`<div class="row g-2"><div class="col-6">${P.map((p,i)=>`<button class="btn btn-outline-primary btn-lg w-100 mb-2 pc" data-l="${i}">${p[0]}</button>`).join("")}</div><div class="col-6">${[2,0,3,1].map(i=>`<button class="btn btn-outline-success btn-lg w-100 mb-2 pc" data-r="${i}">${P[i][1]}</button>`).join("")}</div></div><div id="pfb"></div>`;
$$(".pc").forEach(b=>b.onclick=()=>{if(b.disabled)return;
if(b.dataset.l!==undefined){$$("[data-l]").forEach(x=>x.classList.remove("active"));gm.sel=b.dataset.l;b.classList.add("active")}
else if(gm.sel===null)fb($("#pfb"),0,"Tekan kartu soal di kiri dulu.");
else if(b.dataset.r===gm.sel){[$(`[data-l="${gm.sel}"]`),b].forEach(x=>{x.disabled=true;x.className="btn btn-success btn-lg w-100 mb-2"});gm.sel=null;fb($("#pfb"),1,++gm.done===4?(confetti(),"🌟 Semua pasangan benar!"):"✅ Cocok!")}
else{b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),500);fb($("#pfb"),0,"Belum cocok. Hitung lagi lalu coba hasil lain!")}});
$("#cer").innerHTML=C.map((c,i)=>`<div class="card p-3 mb-2"><p>${i+1}. ${c[0]}</p><div class="d-flex gap-2 flex-wrap"><input class="in w3" inputmode="numeric" id="ca${i}" aria-label="jawaban"><button class="btn btn-primary" data-c="${i}">Periksa</button><button class="btn btn-outline-secondary" data-h="${i}">Butuh Bantuan?</button></div><div id="cf${i}"></div></div>`).join("");
$$("[data-c]").forEach(b=>b.onclick=()=>{const i=+b.dataset.c,[,x,y]=C[i],v=$("#ca"+i).value.trim();
v!==""&&+v===x*y?fb($("#cf"+i),1,`🎉 Benar! ${x} × ${y} = ${x*y}`):fb($("#cf"+i),0,`Belum tepat. Kalimat perkaliannya ${x} × ${y}. Susun, lalu kalikan satuan dulu.`)});
$$("[data-h]").forEach(b=>b.onclick=()=>{const i=+b.dataset.h,[,x,y]=C[i];fb($("#cf"+i),0,`💡 Ada ${y} kelompok, tiap kelompok ${x}. Tulis ${x} × ${y}, kalikan satuan ${x%10} × ${y} dulu.`)})}
