// Tutor ini BUKAN AI: jawabannya sudah disiapkan. Untuk AI asli, panggil backend milikmu di askAI (API key hanya di server).
const Tutor={chat:['Halo! Aku Pak Owl, tutor otomatis. Tulis topikmu, misalnya "pecahan". Ketik "contoh" untuk soal.'],q:null,w:0,
 reply(t){const s=t.toLowerCase();
  if(this.q){if(same(t,this.q.a)){const w=this.q.why;this.q=null;return 'Benar! '+w}
   if(/jawab|menyerah/.test(s)){const q=this.q;this.q=null;return `Jawabannya ${q.a}. ${q.why}`}
   if(!isNaN(num(t)))return 'Belum tepat. Petunjuk: '+this.q.hint+' (ketik "jawaban" kalau mau dibahas)'}
  const i=WORLDS.findIndex(w=>w.keys.some(k=>s.includes(k)));
  if(i>=0){this.w=i;this.q=null;return `${WORLDS[i].text} Contoh: ${WORLDS[i].ex}. Ketik "contoh" untuk mencoba.`}
  if(s.includes('contoh')){this.q=WORLDS[this.w].gen(Store.me().level[this.w]||1);return 'Coba ini: '+this.q.q}
  return 'Aku belum paham. Coba tulis: tambah, pecahan, persen, FPB, skala, luas, atau cerita.'},
 async askAI(t){return this.reply(t)},
 draw(){show(`<h1>🦉 Tutor</h1><div class="card" id="chat"></div><input id="msg" placeholder="Tulis pertanyaanmu"><button id="send">Kirim</button>`);
  this.chat.forEach(m=>{const p=document.createElement('p');p.textContent=m;$('#chat').append(p)});
  const send=async()=>{const t=$('#msg').value.trim();if(!t)return;this.chat.push('Kamu: '+t,'Pak Owl: '+await this.askAI(t));this.draw();$('#msg').focus()};
  $('#send').onclick=send;$('#msg').onkeydown=e=>{if(e.key=='Enter')send()}}
};
