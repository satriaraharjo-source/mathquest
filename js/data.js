const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rnd(0,a.length-1)];
const Q=(q,a,hint,why)=>({q,a:String(a),hint,why});
const WORLDS=[
{name:'Number Forest',icon:'🌲',c:'#27704d',topic:'Tambah, kurang, dan operasi campuran',text:'Kerjakan perkalian dan pembagian lebih dulu, baru tambah dan kurang.',ex:'5 + 3 × 4 = 5 + 12 = 17',keys:['tambah','kurang','campuran'],
 gen(d){const m=10**d,a=rnd(m,m*5),b=rnd(2,m),c=rnd(2,9);if(d>1&&rnd(0,1))return Q(`${a} + ${b} × ${c} = ?`,a+b*c,'Kalikan dulu.',`${b} × ${c} = ${b*c}, lalu ${a} + ${b*c} = ${a+b*c}`);
 return rnd(0,1)?Q(`${a} + ${b} = ?`,a+b,'Jumlahkan dari satuan.',`${a} + ${b} = ${a+b}`):Q(`${a+b} − ${b} = ?`,a,'Kurangkan dari satuan.',`${a+b} − ${b} = ${a}`)}},
{name:'Fraction Kingdom',icon:'🍰',c:'#8a3f7d',topic:'Pecahan',text:'Jika penyebut sama, jumlahkan pembilangnya saja. Pecahan dari suatu bilangan: bagi dengan penyebut, lalu kali pembilang.',ex:'3/4 dari 20: 20 ÷ 4 = 5, lalu 5 × 3 = 15',keys:['pecahan','pembilang','penyebut'],
 gen(d){const n=rnd(3,4+d*3),a=rnd(1,n-1),b=rnd(1,n-1);if(rnd(0,1)){const k=rnd(2,5*d);return Q(`${a}/${n} dari ${n*k} = ?`,a*k,`Bagi ${n*k} dengan ${n} dulu.`,`${n*k} ÷ ${n} = ${k}, lalu × ${a} = ${a*k}`)}
 return Q(`${a}/${n} + ${b}/${n} = ? (tulis seperti 3/5)`,`${a+b}/${n}`,'Penyebutnya tetap.',`${a} + ${b} = ${a+b}, jadi ${a+b}/${n}`)}},
{name:'Decimal Valley',icon:'💧',c:'#1f6f8b',topic:'Desimal dan persen',text:'Persen artinya per seratus. Saat menjumlahkan desimal, luruskan komanya.',ex:'25% dari 80 = 25/100 × 80 = 20',keys:['desimal','persen','koma'],
 gen(d){if(rnd(0,1)){const p=pick([10,25,50,20,75].slice(0,d+2)),n=rnd(1,5*d)*20;return Q(`${p}% dari ${n} = ?`,p*n/100,`${p}% = ${p}/100`,`${p} × ${n} ÷ 100 = ${p*n/100}`)}
 const a=rnd(11,50*d),b=rnd(11,50*d);return Q(`${a/10} + ${b/10} = ?`,(a+b)/10,'Luruskan komanya.',`Hasilnya ${(a+b)/10}`)}},
{name:'Multiplication Castle',icon:'🏰',c:'#a35a24',topic:'Perkalian, pembagian, FPB, dan KPK',text:'Pembagian adalah kebalikan perkalian. FPB: faktor persekutuan terbesar. KPK: kelipatan persekutuan terkecil.',ex:'FPB 12 dan 18 = 6, KPK = 36',keys:['kali','bagi','fpb','kpk'],
 gen(d){const a=rnd(2,4+d*4),b=rnd(2,9),g=(x,y)=>y?g(y,x%y):x;if(d>1&&rnd(0,1)){const x=a*2,y=b*3,f=g(x,y);return rnd(0,1)?Q(`FPB dari ${x} dan ${y} = ?`,f,'Cari pembagi yang sama, pilih terbesar.',`FPB = ${f}`):Q(`KPK dari ${x} dan ${y} = ?`,x*y/f,'Tulis kelipatan keduanya.',`KPK = ${x*y/f}`)}
 return rnd(0,1)?Q(`${a} × ${b} = ?`,a*b,`Jumlahkan ${a} sebanyak ${b} kali.`,`${a} × ${b} = ${a*b}`):Q(`${a*b} ÷ ${b} = ?`,a,`${b} × berapa = ${a*b}?`,`${b} × ${a} = ${a*b}`)}},
{name:'Ratio Mountain',icon:'⛰️',c:'#566079',topic:'Perbandingan dan skala',text:'Cari nilai 1 bagian dulu. Jarak asli = jarak peta × angka skala.',ex:'Skala 1 : 100.000, 3 cm = 300.000 cm = 3 km',keys:['banding','skala','rasio'],
 gen(d){const a=rnd(2,5),b=rnd(6,9),k=rnd(2,5*d);return rnd(0,1)?Q(`Apel : jeruk = ${a} : ${b}. Apel ada ${a*k}. Jeruk ada?`,b*k,'Cari nilai 1 bagian.',`1 bagian = ${k}, jeruk = ${b} × ${k} = ${b*k}`):Q(`Skala 1 : 100.000. Jarak peta ${k} cm. Jarak asli berapa km?`,k,'100.000 cm = 1 km',`${k} × 1 km = ${k} km`)}},
{name:'Geometry Cave',icon:'💎',c:'#4a4499',topic:'Bangun datar, bangun ruang, volume, dan luas permukaan',text:'Luas persegi panjang = p × l. Segitiga = a × t ÷ 2. Volume balok = p × l × t. Luas permukaan kubus = 6 × s × s.',ex:'Balok 5 × 3 × 2: volume = 30',keys:['luas','volume','bangun','kubus','balok','segitiga'],
 gen(d){const p=rnd(3,6+d*3),l=rnd(2,8),t=rnd(2,6),m=rnd(0,d);if(m==0)return Q(`Luas persegi panjang ${p} cm × ${l} cm = ? cm²`,p*l,'p × l',`${p} × ${l} = ${p*l}`);if(m==1)return Q(`Luas segitiga alas ${p*2} cm, tinggi ${l} cm = ? cm²`,p*l,'a × t ÷ 2',`${p*2} × ${l} ÷ 2 = ${p*l}`);if(m==2)return Q(`Volume balok ${p} × ${l} × ${t} cm = ? cm³`,p*l*t,'p × l × t',`Volume = ${p*l*t}`);return Q(`Luas permukaan kubus sisi ${p} cm = ? cm²`,6*p*p,'6 × s × s',`6 × ${p} × ${p} = ${6*p*p}`)}},
{name:'Final Kingdom',icon:'👑',c:'#9a3344',topic:'Soal cerita',text:'Tulis yang diketahui, yang ditanya, lalu pilih operasinya.',ex:'4 kotak isi 6, dimakan 5: 4 × 6 − 5 = 19',keys:['cerita'],
 gen(d){const a=rnd(3,5+d*2),b=rnd(5,12),c=rnd(2,a*b-1);return Q(`Ada ${a} kotak berisi ${b} kue. ${c} kue dimakan. Sisanya?`,a*b-c,'Hitung semua kue dulu.',`${a} × ${b} − ${c} = ${a*b-c}`)}}
];
const AVATARS=['🧙','🦸','🧝','🥷'],SHOP=[['🐉',150],['🦊',60],['🦉',90],['🤖',120]];
