// Versi demo. Ganti isi Store dengan Supabase nanti. BUKAN autentikasi aman untuk produksi.
const Store={
  all(){try{return JSON.parse(localStorage.getItem('mq'))||{users:{},now:null}}catch(e){return{users:{},now:null}}},
  write(d){localStorage.setItem('mq',JSON.stringify(d))},
  hash(s){let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return String(h)},
  register(u,p,name,av){const d=this.all();if(d.users[u])return false;
    d.users[u]={pass:this.hash(p),name,av,xp:0,coins:0,streak:0,last:'',day:'',dayOk:0,claimed:false,level:{},stats:{},log:[],items:[av]};d.now=u;this.write(d);return true},
  login(u,p){const d=this.all();if(!d.users[u]||d.users[u].pass!==this.hash(p))return false;d.now=u;this.write(d);return true},
  me(){const d=this.all();return d.users[d.now]},
  save(me){const d=this.all();d.users[d.now]=me;this.write(d)},
  logout(){const d=this.all();d.now=null;this.write(d)}
};
