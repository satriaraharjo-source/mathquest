const Learning={
 list(){show(`<h1>Ruang Belajar</h1>${WORLDS.map((w,i)=>`<div class="card"><h3>${w.icon} ${w.topic}</h3><p>${w.text}</p><p><b>Contoh:</b> ${w.ex}</p><button onclick="Game.start(${i},'puzzle')" ${unlocked(i)?'':'disabled'}>${unlocked(i)?'Latihan':'Terkunci'}</button></div>`).join('')}`)}
};
