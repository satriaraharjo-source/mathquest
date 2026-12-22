const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const show=h=>{$('#app').innerHTML=h;scrollTo(0,0)};
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t._x);t._x=setTimeout(()=>t.style.display='none',2500)}
const unlocked=i=>i==0||!!Store.me().level[i-1];
const PAGES={home:'🏠 Beranda',map:'🗺️ Peta',learn:'📘 Belajar',tutor:'🦉 Tutor',reward:'🎁 Hadiah',report:'📊 Laporan'};
function daily(){const me=Store.me(),t=new Date().toDateString(),y=new Date(Date.now()-864e5).toDateString();
 if(me.day!==t){me.streak=me.day===y?me.streak+1:1;me.day=t;me.dayOk=0;me.claimed=false;Store.save(me)}}
function go(p){clearInterval(timer);const me=Store.me();$('#nav').hidden=!me;if(!me)return auth();daily();
 $('#nav').innerHTML=Object.entries(PAGES).map(([k,v])=>`<button class="${k==p?'':'alt'}" onclick="go('${k}')">${v}</button>`).join('');
 ({home,map,learn:()=>Learning.list(),tutor:()=>Tutor.draw(),reward,report})[p]()}
function auth(reg){show(`<h1 class="big">⚔️ MathQuest</h1><div class="card"><h2>${reg?'Buat petualang baru':'Masuk'}</h2><input id="u" placeholder="Username"><input id="p" type="password" placeholder="Password">
 ${reg?`<input id="n" placeholder="Nama karakter" maxlength="20"><select id="a" aria-label="Avatar">${AVATARS.map(a=>`<option>${a}</option>`).join('')}</select>`:''}
 <div class="row"><button id="ok">${reg?'Daftar':'Masuk'}</button><button class="alt" onclick="auth(${!reg})">${reg?'Sudah punya akun':'Daftar akun'}</button></div><p><small>Akun demo tersimpan di perangkat ini saja. Jangan pakai password penting.</small></p></div>`);
 $('#ok').onclick=()=>{const u=$('#u').value.trim().toLowerCase(),p=$('#p').value;if(u.length<3||p.length<4)return toast('Username minimal 3, password minimal 4 huruf');
  if(reg){if(!Store.register(u,p,$('#n').value.trim()||u,$('#a').value))return toast('Username sudah dipakai')}else if(!Store.login(u,p))return toast('Username atau password belum cocok');
  Tutor.q=null;Tutor.chat.length=1;go('home')}}
function home(){const me=Store.me(),lv=Math.floor(me.xp/100)+1,next=WORLDS.findIndex((w,i)=>!me.level[i]),i=next<0?6:next;
 show(`<h1>${me.av} Halo, ${esc(me.name)}!</h1><div class="card"><h3>Level ${lv}</h3><div class="bar"><i style="width:${me.xp%100}%"></i></div><p>${me.xp%100}/100 XP menuju level ${lv+1}</p><p>🪙 ${me.coins} koin &nbsp; 🔥 ${me.streak} hari</p><button onclick="go('map')">Lanjutkan: ${WORLDS[i].name}</button></div>
 <div class="card"><h3>Tantangan harian</h3><p>Jawab 10 soal dengan benar (${Math.min(me.dayOk,10)}/10), hadiah 50 koin.</p></div>
 <div class="card"><h3>Aktivitas terakhir</h3>${me.log.map(x=>`<p>${x}</p>`).join('')||'<p>Belum ada. Ayo mulai dari Number Forest!</p>'}</div><button class="alt" onclick="Store.logout();go('home')">Keluar akun</button>`)}
function map(){show(`<h1>Peta Dunia</h1><div class="path">${WORLDS.map((w,i)=>`<button class="world" style="--c:${w.c}" ${unlocked(i)?`onclick="world(${i})"`:'disabled'}><h3>${unlocked(i)?w.icon:'🔒'} ${w.name}</h3>${w.topic}</button>`).join('')}</div>`)}
function world(i){show(`<h1>${WORLDS[i].icon} ${WORLDS[i].name}</h1><div class="card"><p>${WORLDS[i].text}</p><div class="grid">${Object.entries(MODES).map(([k,v])=>`<button onclick="Game.start(${i},'${k}')">${v}</button>`).join('')}</div></div><button class="alt" onclick="go('map')">Kembali</button>`)}
function reward(){const me=Store.me(),s=Object.values(me.stats),ok=s.reduce((a,x)=>a+x.ok,0);
 const badges=[['🌱 Langkah pertama',ok>=1],['🎯 50 jawaban tepat',ok>=50],['🔥 Rajin 3 hari',me.streak>=3],['👑 Penakluk kerajaan',!!me.level[6]]];
 show(`<h1>Hadiah</h1><p>🪙 ${me.coins} koin</p><div class="card"><h3>Lencana</h3>${badges.map(([n,g])=>`<p>${g?n:'🔒 '+n}</p>`).join('')}</div><div class="card"><h3>Toko avatar</h3><div class="grid">${[...AVATARS.map(a=>[a,0]),...SHOP].map(([a,h])=>`<button onclick="buy('${a}',${h})">${a} ${me.av==a?'Dipakai':me.items.includes(a)||!h?'Pakai':h+' koin'}</button>`).join('')}</div></div>`)}
function buy(a,h){const me=Store.me();if(!me.items.includes(a)&&h){if(me.coins<h)return toast('Koin belum cukup, main lagi yuk');me.coins-=h;me.items.push(a)}me.av=a;Store.save(me);reward()}
function report(){const me=Store.me(),s=Object.values(me.stats),ok=s.reduce((a,x)=>a+x.ok,0),no=s.reduce((a,x)=>a+x.no,0);
 show(`<h1>Laporan Belajar</h1><div class="card"><p>Soal dikerjakan: ${ok+no}</p><p class="ok">Tepat pada percobaan pertama: ${ok}</p><p class="no">Perlu latihan: ${no}</p><p>Akurasi: ${ok+no?Math.round(ok/(ok+no)*100):0}%</p></div><div class="card">${WORLDS.map((w,i)=>`<p>${w.icon} ${w.topic}: <b>${me.level[i]?'Dikuasai':me.stats[i]?'Masih dipelajari':'Belum dimulai'}</b></p>`).join('')}</div>`)}
go('home');
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('service-worker.js').catch(()=>{});
