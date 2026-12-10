// Tampilan: memanggil api() (lihat api.js), lalu menggambar ulang halaman.
isiDataContoh();
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rp=n=>"Rp "+Number(n).toLocaleString("id-ID");
const WARNA={Laptop:"#2563eb",Ponsel:"#7c3aed",TV:"#db2777",Monitor:"#0891b2",Aksesoris:"#d97706",Audio:"#16a34a"},warna=k=>WARNA[k]||"#64748b";
let S=null,prev=null,fkat="Semua",pk=null;
function toast(t,ok=true){const e=document.createElement("div");e.className="toast"+(ok?"":" bad");e.innerHTML=`<b>${ok?"✓":"!"}</b>${esc(t)}`;$("toasts").append(e);setTimeout(()=>e.remove(),4000)}
function konfirmasi(t){return new Promise(r=>{const d=$("dlg");$("dlgT").textContent=t;d.returnValue="";d.onclose=()=>r(d.returnValue==="ya");d.showModal()})}
function tabel(rows,aksi,idx){if(!rows.length)return"<p class='info'>Tidak ada data.</p>";
 let h="<table><thead><tr><th>#</th><th>Kode</th><th>Nama</th><th>Kategori</th><th class='r'>Stok</th><th class='r'>Harga</th>"+(aksi?"<th>Atur stok</th>":"")+"</tr></thead><tbody>";
 rows.forEach((b,i)=>{const ch=aksi&&prev&&(!(b.kode in prev)||prev[b.kode]!==b.stok);
  h+=`<tr class="${ch?"fl":""}"><td>${idx?idx[i]:i}</td><td>${esc(b.kode)}</td><td>${esc(b.nama)}</td><td><span class="dot" style="--c:${warna(b.kategori)}"></span>${esc(b.kategori)}</td><td class="r">${ch?"<b>"+b.stok+"</b>":b.stok}</td><td class="r">${rp(b.harga)}</td>${aksi?`<td style="white-space:nowrap"><button class="ab p" data-a="tambah" data-k="${esc(b.kode)}">+ Stok</button><button class="ab m" data-a="kurang" data-k="${esc(b.kode)}">- Stok</button><button class="ab d" data-a="hapus" data-k="${esc(b.kode)}">Hapus</button></td>`:""}</tr>`});
 return h+"</tbody></table>"}
function render(){const B=S.barang,a=S.antrean,r=S.riwayat;
 const unit=B.reduce((t,b)=>t+b.stok,0),nilai=B.reduce((t,b)=>t+b.stok*b.harga,0);
 const nl=nilai>=1e6?(Math.round(nilai/1e5)/10).toLocaleString("id-ID")+" jt":Number(nilai).toLocaleString("id-ID");
 $("sum").innerHTML=[["Jenis barang",B.length,`dari ${S.maks} slot`,"#0f766e"],["Total unit",unit,"semua barang","#2563eb"],["Nilai stok","Rp "+nl,"stok × harga","#7c3aed"]].map(x=>`<div class="k" style="--c:${x[3]}"><span>${x[0]}</span><b>${x[1]}</b><em>${x[2]}</em></div>`).join("");
 const kat=["Semua",...new Set(B.map(b=>b.kategori))];if(!kat.includes(fkat))fkat="Semua";
 $("chips").innerHTML=kat.map(k=>`<button class="chip ${k===fkat?"on":""}" data-k="${esc(k)}">${esc(k)}</button>`).join("");
 const idx=[],rows=B.filter((b,i)=>{const o=fkat==="Semua"||b.kategori===fkat;if(o)idx.push(i);return o});
 $("tb").innerHTML=tabel(rows,true,idx);$("kap").textContent=`${B.length} / ${S.maks} slot`;
 $("dl").innerHTML=B.map(b=>`<option value="${esc(b.kode)}">${esc(b.nama)}</option>`).join("");
 const w=[];for(let i=0;i<a.jumlah;i++)w.push(a.data[(a.front+i)%a.data.length]);
 $("ac").textContent=`${a.jumlah} menunggu`;
 $("wait").innerHTML=w.length?`<ol class="lst">${w.map((x,i)=>{const[k,n]=x.split("x"),b=B.find(y=>y.kode===k);return`<li class="${i?"":"top"}"><i>${i+1}</i><span><b>${esc(k)}</b> × ${esc(n)}${b?" · "+esc(b.nama):""}</span>${i?"":"<span class='cnt'>berikutnya</span>"}</li>`}).join("")}</ol>`:"<p class='info'>Antrean kosong.</p>";
 $("at").textContent=`front = ${a.front} · rear = ${a.rear} · jumlah = ${a.jumlah} dari ${a.data.length}`;
 const l=r.data.slice(0,r.top+1).reverse();$("rc").textContent=`${r.top+1} tersimpan`;
 $("rl").innerHTML=l.length?`<ol class="lst">${l.map((x,i)=>`<li class="${i?"":"top"}"><i>${r.top+1-i}</i><span>${esc(x)}</span>${i?"":"<span class='cnt'>top</span>"}</li>`).join("")}</ol>`:"<p class='info'>Riwayat kosong.</p>";
 $("rt").textContent=`top = ${r.top} · tersimpan ${r.top+1} dari ${r.data.length}`;
 prev=Object.fromEntries(B.map(b=>[b.kode,b.stok]))}
async function muat(){S=await api("state");render()}
async function kirim(p,b){const r=await api(p,b);toast(r.pesan,r.ok);await muat();return r}
function tutup(){$("pop").style.display="none";pk=null}
function hitung(){const n=parseInt($("pj").value)||0,b=pk.b,baru=pk.j==="tambah"?b.stok+n:b.stok-n,bad=n<=0||baru<0;
 $("pr").className="res"+(bad?" bad":"");$("pr").textContent=n<=0?"Isi jumlah lebih dari 0":baru<0?`Stok tidak cukup (hanya ${b.stok})`:`Stok berubah: ${b.stok} menjadi ${baru}`;$("psim").disabled=bad}
function buka(btn,kode,j){const b=S.barang.find(x=>x.kode===kode);pk={b,j};
 $("pt").textContent=j==="tambah"?"Tambah stok":"Kurang stok";$("pi").textContent=`${b.kode} · ${b.nama} · stok sekarang ${b.stok}`;$("pj").value=1;hitung();
 const p=$("pop");p.style.display="block";const r=btn.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
 let t=r.bottom+6;if(t+h>innerHeight-8)t=Math.max(8,r.top-h-6);
 p.style.left=Math.max(8,Math.min(r.right-w,innerWidth-w-8))+"px";p.style.top=t+"px";$("pj").focus();$("pj").select()}
$("tb").onclick=async e=>{const a=e.target.dataset.a,k=e.target.dataset.k;if(!a)return;
 if(a==="hapus"){tutup();if(await konfirmasi(`Hapus ${k} dari gudang?`))kirim("hapus",{kode:k})}else buka(e.target,k,a)};
$("pj").oninput=hitung;$("pm").onclick=()=>{$("pj").value=Math.max(1,(parseInt($("pj").value)||1)-1);hitung()};$("pp").onclick=()=>{$("pj").value=(parseInt($("pj").value)||0)+1;hitung()};
$("pb").onclick=tutup;
$("pform").onsubmit=e=>{e.preventDefault();if(!pk||$("psim").disabled)return;const n=parseInt($("pj").value),k=pk.b.kode,j=pk.j;tutup();kirim("ubahstok",{kode:k,delta:j==="tambah"?n:-n})};
document.addEventListener("mousedown",e=>{if(pk&&!e.target.closest("#pop")&&!e.target.closest("[data-a]"))tutup()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&pk)tutup()});
$("fform").onsubmit=async e=>{e.preventDefault();const k=$("fk").value.trim().toUpperCase();
 if(S.barang.some(b=>b.kode===k))return toast(`Kode ${k} sudah ada. Pakai tombol + Stok di tabel untuk menambah stoknya.`,false);
 if($("fs").value===""||$("fh").value==="")return toast("Isi stok dan harga barang baru.",false);
 const r=await kirim("tambah",{kode:$("fk").value,nama:$("fn").value,kategori:$("fc").value,stok:$("fs").value,harga:$("fh").value});
 if(r.ok){["fk","fn","fc","fs","fh"].forEach(i=>$(i).value="");$("fk").focus()}};
$("chips").onclick=e=>{if(e.target.dataset.k){fkat=e.target.dataset.k;tutup();render()}};
$("fcari").onsubmit=async e=>{e.preventDefault();const r=await api("cari",{mode:$("cm").value,q:$("cq").value});
 $("cr").innerHTML=`<p class="info ${r.ok?"":"err"}">${esc(r.metode)}: ${esc(r.pesan)} (${r.langkah} langkah)</p>`+(r.hasil.length?tabel(r.hasil,false):"")};
$("furut").onsubmit=async e=>{e.preventDefault();const r=await api("urut",{algoritma:$("ua").value,kunci:$("uk").value,arah:$("ur").value});
 $("uh").innerHTML=`<p class="info">${esc(r.pesan)}. Data asli di gudang tetap urut kode.</p>`+tabel(r.hasil,false)};
$("fantre").onsubmit=e=>{e.preventDefault();kirim("antre",{kode:$("ak").value,jumlah:$("aj").value})};
$("bproses").onclick=()=>kirim("proses",{});$("bundo").onclick=()=>kirim("undo",{});
$("tabs").onclick=e=>{const t=e.target.dataset.t;if(!t)return;tutup();document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b===e.target));document.querySelectorAll(".pane").forEach(p=>p.classList.toggle("on",p.id==="p-"+t));window.scrollTo({top:0})};
function tema(t){document.documentElement.dataset.theme=t;$("tT").classList.toggle("on",t==="light");$("tG").classList.toggle("on",t==="dark");try{localStorage.setItem("tema",t)}catch(e){}}
$("tT").onclick=()=>tema("light");$("tG").onclick=()=>tema("dark");
let t0=null;try{t0=localStorage.getItem("tema")}catch(e){}tema(t0||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));
muat();
