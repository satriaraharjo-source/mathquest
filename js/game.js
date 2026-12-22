const num=s=>{s=String(s).replace(/\s/g,'').replace(',','.');const f=s.split('/');return f.length==2?f[0]/f[1]:s===''?NaN:+s};
const same=(x,y)=>Math.abs(num(x)-num(y))<1e-9;
const MODES={quick:'⚡ Quick Math',puzzle:'🧩 Math Puzzle',treasure:'🗺️ Treasure Hunt',battle:'⚔️ Math Battle'};
let G=null,timer=null;
const Game={
 start(w,mode){const me=Store.me();G={w,mode,d:me.level[w]||1,i:0,ok:0,total:mode=='quick'?8:6};this.next()},
 next(){clearInterval(timer);if(G.i>=G.total)return this.end();G.cur=WORLDS[G.w].gen(G.d);G.tries=0;G.typed=[];this.draw()},
 draw(){const c=G.cur,m=G.mode;let extra='',input=`<input id="ans" inputmode="text" autocomplete="off" placeholder="Jawabanmu"><button onclick="Game.check()">Jawab</button>`;
  if(m=='quick')extra='<p class="big" id="time">30</p>';
  if(m=='battle')extra=`<p class="big">👾</p><div class="bar"><i style="width:${100-G.ok/G.total*100}%"></i></div>`;
  if(m=='treasure')extra=`<p class="big">${'💰'.repeat(G.ok)}🗝️</p>`;
  if(m=='puzzle'){const t=[...c.a,...'0123456789'.split('').sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
   input=`<p class="q" id="ans" data-v="">_</p><div class="row">${t.map(x=>`<button class="alt" onclick="Game.tile(this)">${x}</button>`).join('')}</div><p><button onclick="Game.check()">Jawab</button> <button class="alt" onclick="Game.draw()">Ulangi</button></p>`}
  show(`<h2>${MODES[m]}</h2><p>Soal ${G.i+1} dari ${G.total}</p><div class="card">${extra}<p class="q">${c.q}</p>${input}<p id="fb"></p></div><button class="alt" onclick="go('map')">Keluar</button>`);
  const a=$('#ans');if(a.tagName=='INPUT'){a.focus();a.onkeydown=e=>{if(e.key=='Enter')this.check()}}
  clearInterval(timer);if(m=='quick'){let s=30;timer=setInterval(()=>{$('#time').textContent=--s;if(s<=0)this.fail('Waktu habis, tidak apa-apa.')},1000)}},
 tile(b){const a=$('#ans');a.dataset.v+=b.textContent;a.textContent=a.dataset.v;b.disabled=true},
 check(){const a=$('#ans'),v=a.value??a.dataset.v;if(!v)return toast('Isi jawabanmu dulu ya');
  if(same(v,G.cur.a))return this.done(true);
  if(++G.tries<2){$('#fb').innerHTML=`<span class="no">Hampir! Petunjuk: ${G.cur.hint}</span>`;return}
  this.fail('Yuk pelajari bersama.')},
 fail(msg){clearInterval(timer);this.done(false,msg)},
 done(ok,msg){clearInterval(timer);const me=Store.me(),s=me.stats[G.w]||(me.stats[G.w]={ok:0,no:0});
  const first=ok&&G.tries==0;s[first?'ok':'no']++;
  if(ok){G.ok+=first?1:0;me.xp+=10*G.d;me.coins+=5;me.dayOk++;if(me.dayOk>=10&&!me.claimed){me.claimed=true;me.coins+=50;toast('Tantangan harian selesai! +50 koin')}}
  Store.save(me);G.i++;
  show(`<div class="card"><h2 class="${ok?'ok':'no'}">${ok?'Benar! Hebat!':msg}</h2><p class="q">${G.cur.q}</p><p>${G.cur.why}</p><button onclick="Game.next()">Lanjut</button></div>`)},
 end(){const me=Store.me(),acc=Math.round(G.ok/G.total*100);let msg='Capai 80% tanpa salah coba untuk membuka dunia berikutnya.';
  if(acc>=80){me.level[G.w]=Math.min(3,G.d+1);msg='Materi dikuasai! Dunia berikutnya terbuka dan soal naik tingkat.';me.coins+=20}
  else if(acc<40&&G.d>1)me.level[G.w]=G.d-1;
  me.log.unshift(`${WORLDS[G.w].name}: ${MODES[G.mode]}, akurasi ${acc}%`);me.log=me.log.slice(0,5);Store.save(me);
  show(`<div class="card"><p class="big">🏆</p><h2>Akurasi ${acc}%</h2><p>${msg}</p><div class="row"><button onclick="go('map')">Ke peta</button><button class="alt" onclick="Game.start(${G.w},'${G.mode}')">Main lagi</button></div></div>`)}
};
