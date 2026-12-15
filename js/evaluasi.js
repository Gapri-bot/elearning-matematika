const QZ=[
{t:"Ada 4 kantong, setiap kantong berisi 3 kelereng. Penjumlahan berulang yang tepat adalah ...",o:["4 + 4 + 4","3 + 3 + 3 + 3","4 + 3","3 × 3"],a:1,g:0,r:3,e:"4 kantong berisi 3 kelereng, maka 3 + 3 + 3 + 3 = 12, atau 4 × 3 = 12."},
{t:"7 + 7 + 7 + 7 = ...",o:["11","21","28","77"],a:2,g:0,r:3,e:"Ada 4 kali angka 7, jadi 4 × 7 = 28."},
{t:"42 × 2 = ...",o:["44","84","48","82"],a:1,g:1,r:4,e:"Satuan: 2 × 2 = 4. Puluhan: 4 × 2 = 8. Hasilnya 84."},
{t:"31 × 3 = ...",o:["34","91","93","63"],a:2,g:1,r:4,e:"Satuan: 1 × 3 = 3. Puluhan: 3 × 3 = 9. Hasilnya 93."},
{t:"Pada perkalian bersusun, angka yang dikalikan lebih dulu adalah ...",o:["Puluhan","Satuan","Ratusan","Bebas"],a:1,g:1,r:4,e:"Kita mulai dari angka satuan, lalu puluhan."},
{t:"26 × 3 = ...",o:["68","718","78","76"],a:2,g:2,r:4,e:"6 × 3 = 18: tulis 8, simpan 1. 2 × 3 = 6, tambah 1 = 7. Hasilnya 78."},
{t:"Pada 18 × 4, hasil 8 × 4 = 32. Angka yang disimpan adalah ...",o:["2","3","4","8"],a:1,g:2,r:4,e:"32: tulis 2 di satuan, simpan 3 (puluhan)."},
{t:"45 × 3 = ...",o:["125","1215","130","135"],a:3,g:2,r:4,e:"5 × 3 = 15: tulis 5, simpan 1. 4 × 3 = 12, tambah 1 = 13. Hasilnya 135."},
{t:"Ada 6 kotak, setiap kotak berisi 15 kue. Jumlah kue semuanya ...",o:["21","80","90","96"],a:2,g:3,r:4,e:"Kalimat perkaliannya 15 × 6. 5 × 6 = 30: tulis 0, simpan 3. 1 × 6 = 6, tambah 3 = 9. Hasilnya 90."},
{t:"Ibu membeli 4 ikat bunga, setiap ikat berisi 23 tangkai. Jumlah tangkai semuanya ...",o:["27","82","92","812"],a:2,g:3,r:4,e:"Kalimat perkaliannya 23 × 4. 3 × 4 = 12: tulis 2, simpan 1. 2 × 4 = 8, tambah 1 = 9. Hasilnya 92."}];
const TJ=["Perkalian sebagai penjumlahan berulang","Perkalian bersusun tanpa menyimpan","Perkalian bersusun dengan menyimpan","Soal cerita perkalian bersusun"],AB="ABCD";
let kz={started:0};
function initKuis(){if(!kz.started||kz.done)kz={started:1,i:0,a:[],sel:null,chk:0,done:0};drawQ()}
function drawQ(){const q=QZ[kz.i],n=kz.a.filter((x,j)=>x===QZ[j].a).length;$("#back7").hidden=kz.i>0||kz.chk;
$("#kuis").innerHTML=`<div class="d-flex justify-content-between"><b>Soal ${kz.i+1} dari 10</b><b>Skor: ${n*10}</b></div><div class="progress my-2"><div class="progress-bar bg-success" style="width:${kz.i*10}%"></div></div><h4 class="my-3">${q.t}</h4>${q.o.map((o,j)=>`<button class="btn btn-outline-primary btn-lg w-100 text-start mb-2 op" data-o="${j}">${AB[j]}. ${o}</button>`).join("")}<button class="btn btn-primary btn-lg mt-2" id="kcek" disabled>PERIKSA JAWABAN</button><div id="kfb"></div>`;
$$(".op").forEach(b=>b.onclick=()=>{if(kz.chk)return;kz.sel=+b.dataset.o;$$(".op").forEach(x=>x.classList.toggle("active",x===b));$("#kcek").disabled=false});
$("#kcek").onclick=()=>{kz.chk=1;kz.a[kz.i]=kz.sel;const ok=kz.sel===q.a;$("#back7").hidden=true;
$$(".op").forEach((x,j)=>{x.disabled=true;x.className="btn btn-lg w-100 text-start mb-2 op "+(j===q.a?"btn-success":j===kz.sel?"btn-danger":"btn-outline-secondary")});
fb($("#kfb"),ok,(ok?"🎉 Benar! ":`❌ Belum tepat. Jawaban benar: ${AB[q.a]}. ${q.o[q.a]}. `)+q.e+(ok?"":` Baca lagi Adegan ${q.r}.`));
$("#kcek").outerHTML=`<button class="btn btn-warning btn-lg mt-2" id="knx">${kz.i===9?"Lihat Hasil →":"Soal Berikutnya →"}</button>`;
$("#knx").onclick=()=>{kz.sel=null;kz.chk=0;if(kz.i===9){kz.done=1;ST.set({best:Math.max(ST.get().best||0,kz.a.filter((x,j)=>x===QZ[j].a).length*10),last:kz.a});go(8)}else{kz.i++;drawQ()}}}}
function initHasil(){const ok=kz.a.map((x,j)=>x===QZ[j].a),n=ok.filter(Boolean).length,sk=n*10,s=sk>=90?3:sk>=70?2:1;
const gp=TJ.map((t,g)=>{const idx=QZ.map((q,j)=>q.g===g?j:-1).filter(j=>j>=0),b=idx.filter(j=>ok[j]).length;return{t,b,m:idx.length,ok:b>=2}});
const rk=[["1️⃣","Susun angka","Satuan di bawah satuan, puluhan di bawah puluhan."],["2️⃣","Kalikan","Kalikan satuan dulu, lalu puluhan."],["3️⃣","Simpan","Jika hasil 10 atau lebih, tulis satuannya, simpan puluhannya, lalu tambahkan ke perkalian puluhan."]];
$("#hasil").innerHTML=`<div class="text-center"><h2>Hasil Belajarmu</h2><div class="fs-1">${"⭐".repeat(s)}${"☆".repeat(3-s)}</div><div class="score">${sk}</div><p class="fs-5">${nama?nama+", ":""}kamu benar ${n} dari 10 soal. ${s===3?"Luar biasa! 🎉":s===2?"Bagus sekali! 👏":"Tetap semangat, ayo belajar lagi! 💪"}</p></div>
<h5>Tujuan belajarku</h5><ul class="list-group mb-3">${gp.map((x,g)=>`<li class="list-group-item">${x.ok?"✅":"⚠️"} ${x.t} (${x.b}/${x.m} benar)${x.ok?"":` <button class="btn btn-sm btn-outline-primary ms-2" data-go="${g?4:3}">Pelajari lagi</button>`}</li>`).join("")}</ul>
<h5>Pembahasan</h5>${QZ.map((q,j)=>`<details class="mb-1"><summary>${ok[j]?"✅":"❌"} Soal ${j+1}: ${q.t}</summary><p class="m-2">Jawabanmu: ${AB[kz.a[j]]}. ${q.o[kz.a[j]]}<br>Jawaban benar: ${AB[q.a]}. ${q.o[q.a]}<br>${q.e}</p></details>`).join("")}
<h5 class="mt-3">Rangkuman</h5><div class="row g-2 mb-3">${rk.map(r=>`<div class="col-md-4"><div class="card p-3 h-100">${r[0]} <b>${r[1]}</b>${r[2]}</div></div>`).join("")}</div>
<div class="d-flex flex-wrap gap-2 justify-content-center"><button class="btn btn-primary btn-lg" data-go="3">Ulangi Pembelajaran</button><button class="btn btn-success btn-lg" data-go="7">Coba Kuis Lagi</button><button class="btn btn-warning btn-lg" data-go="1">Kembali ke Halaman Utama</button></div>`;if(s>=2)confetti()}
