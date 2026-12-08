// FERspätet! – Menüs
// Szenen `Boot`, `Title`, `End` (Ergebnis nach jedem Kapitel) und `HS` (Highscore).

// ---------- Szenen ----------
class Boot extends Phaser.Scene{constructor(){super('boot')}create(){makeTextures(this);makeTextures2(this);makeTextures3(this);makeTexturesKasse(this);makeTextures4(this);makeTextures5(this);makeTextures6(this);makeTextures7(this);makeTexturesKlo(this);makeTextures8(this);makeTexturesSport(this);makeTexturesKiosk(this);makeTexturesPause2(this);makeTexturesInfo(this);makeTexturesBolz(this);makeTexturesFinale(this);makeTexturesCut(this);
  // Test-Abkürzung: index.html?kapitel=1…7 (bei 7 auch &phase=2 oder 3) (oder =kasse, =hausaufgaben, =klo, =lauf für den Lauf zum Kiosk, =kiosk) springt direkt in die Szene
  const q=new URLSearchParams(location.search),k=q.get('kapitel'),sz=q.get('szene');
  // Test-Abkürzung für Zwischensequenzen: index.html?szene=intro (oder k2 … ende)
  if(sz&&CUTS[sz]){this.registry.set('score',0);this.registry.set('parts',{});this.scene.start('cut',{id:sz,next:'title'});return}
  // Test-Abkürzung Highscore: index.html?kapitel=highscore (optional &punkte=…) springt direkt zur Namenseingabe
  if(k==='highscore'){this.scene.start('hs',{total:Math.max(0,parseInt(q.get('punkte'))||1)});return}
  const ziel={1:'level',2:'sek',3:'becker',4:'pause',5:'mathe',6:'englisch',7:'sport',8:'informatik',9:'finale',finale:'finale',kasse:'kasse',bolz:'bolz',hausaufgaben:'beckertop',klo:'klo',lauf:'pause2',kiosk:'kiosk'}[k];
  if(ziel){this.registry.set('score',0);this.registry.set('parts',{});if(ziel==='mathe')this.registry.set('k4',{parts:PSPOTS.length});this.scene.start(ziel)}else this.scene.start('logo')}}

// Vorspann: Schullogo der FER in 8 Bit
class Logo extends Phaser.Scene{
  constructor(){super('logo')}
  create(){
    const S=this;S.add.rectangle(0,0,GW,GH,0xffffff).setOrigin(0);
    const l=S.add.image(GW/2,84,'fer_logo').setScale(4);
    S.add.text(GW/2,146,'FRIEDRICH-EBERT-REALSCHULE',{fontFamily:F,fontSize:'8px',color:'#302783'}).setOrigin(.5);
    S.add.text(GW/2,164,'PRÄSENTIERT',{fontFamily:F,fontSize:'6px',color:'#6b7075'}).setOrigin(.5);
    S.cameras.main.fadeIn(500,255,255,255);l.setScale(3.6);S.tweens.add({targets:l,scale:4,duration:700,ease:'Back.Out'});
    let gone=false;const go=()=>{if(gone)return;gone=true;S.cameras.main.fadeOut(400,255,255,255);S.cameras.main.once('camerafadeoutcomplete',()=>S.scene.start('title'))};
    S.time.delayedCall(2600,go);S.input.on('pointerdown',go);S.input.keyboard.on('keydown',go);
  }
}

class Title extends Phaser.Scene{
  constructor(){super('title')}
  create(){
    play('titel');this.input.on('pointerdown',()=>unlock());
    this.add.image(0,0,'sky').setOrigin(0);this.add.image(0,96,'far').setOrigin(0);
    this.add.tileSprite(0,GROUND,GW,32,'pave').setOrigin(0);
    this.add.image(60,GROUND-22,'car5').setOrigin(.5,0);this.add.image(300,GROUND-20,'car2').setOrigin(.5,0);
    const p=this.add.image(36,GROUND,'p_r1').setOrigin(.5,1).setScale(2);
    this.time.addEvent({delay:160,loop:true,callback:()=>p.setTexture(p.texture.key==='p_r1'?'p_r2':'p_r1')});
    // Titel mit Wortspiel: FER (Friedrich-Ebert-Realschule) + spätet, FER in den Farben des Schullogos
    const t1=this.add.text(0,34,'FER',{fontFamily:F,fontSize:'32px',color:'#4a3fd0',stroke:'#fff',strokeThickness:6}).setOrigin(0,.5),t2=this.add.text(0,34,'SPÄTET!',{fontFamily:F,fontSize:'32px',color:'#ffd23f',stroke:'#1d1a17',strokeThickness:6}).setOrigin(0,.5);
    const tx=GW/2-(t1.width+t2.width-6)/2;t1.x=tx;t2.x=tx+t1.width-6;this.add.rectangle(t1.x+6,52,t1.width-12,3,0x1e9b00).setOrigin(0,.5);
    this.add.text(GW/2,66,'EIN SCHULTAG IN 8 BIT',{fontFamily:F,fontSize:'8px',color:'#fff',stroke:'#1d1a17',strokeThickness:3}).setOrigin(.5);
    const start=()=>{unlock();snd(660,.1);snd(880,.15,'square',.06,0,.1);this.registry.set('score',0);this.registry.set('parts',{});['k1','k2','k3','k2t'].forEach(k=>this.registry.remove(k));this.scene.start('cut',{id:'intro',next:'level'})};
    const btn=(y,label,cb,main)=>{const b=this.add.text(GW/2,y,label,{fontFamily:F,fontSize:'9px',color:main?'#1d1a17':'#fff',backgroundColor:main?'#ffd23f':'#1d1a17',padding:{x:10,y:7}}).setOrigin(.5).setInteractive({useHandCursor:true});b.on('pointerdown',cb);return b};
    const st=btn(100,'SPIEL STARTEN',start,true);this.tweens.add({targets:st,scale:1.06,duration:500,yoyo:true,repeat:-1});
    btn(132,'HIGHSCORE',()=>{unlock();this.scene.start('hs',{})},false);
    this.add.text(GW/2,206,'LINKS/RECHTS LAUFEN · A SPRINGEN · B WERFEN',{fontFamily:F,fontSize:'6px',color:'#fff'}).setOrigin(.5);
    this.input.keyboard.once('keydown-ENTER',start);
  }
}

function addScore(sc,ch,pts){const p=Object.assign({},sc.registry.get('parts')||{});p[ch]=pts;sc.registry.set('parts',p);sc.registry.set('score',Object.values(p).reduce((a,b)=>a+b,0))}
const HSKEY='zs-highscore';
// Highscore doppelt speichern: localStorage (sofort lesbar) und IndexedDB (auf dem iPad zuverlässiger –
// localStorage-Schreibvorgänge gehen in Home-Bildschirm-Apps verloren, wenn die App kurz danach geschlossen wird).
// Beim Start werden beide Listen zusammengeführt (nach id).
function hsLS(){try{const a=JSON.parse(localStorage.getItem(HSKEY)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
function hsMerge(...ls){const m=new Map();for(const l of ls)for(const e of l||[])if(e&&e.id&&typeof e.score==='number')m.set(e.id,e);return[...m.values()].sort((x,y)=>y.score-x.score).slice(0,50)}
let HS_LIST=hsLS();
function hsDB(){return new Promise((ok,no)=>{if(!window.indexedDB)return no();const r=indexedDB.open('ferspaetet',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
const HS_READY=hsDB().then(db=>new Promise(ok=>{const q=db.transaction('kv').objectStore('kv').get(HSKEY);q.onsuccess=()=>{HS_LIST=hsMerge(HS_LIST,q.result);ok()};q.onerror=()=>ok()})).catch(()=>{}).then(()=>{if(HS_LIST.length)saveHS(HS_LIST)});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
function loadHS(){return HS_LIST.slice()}
function saveHS(a){HS_LIST=hsMerge(a);try{localStorage.setItem(HSKEY,JSON.stringify(HS_LIST))}catch(e){}
  hsDB().then(db=>{const tx=db.transaction('kv','readwrite');tx.objectStore('kv').put(HS_LIST,HSKEY)}).catch(()=>{})}
class End extends Phaser.Scene{
  constructor(){super('end')}
  create(d){
    const ch=d.ch||1;
    this.add.image(0,0,'sky').setOrigin(0);this.add.image(-60,GROUND,'schule').setOrigin(0,1);this.add.tileSprite(0,GROUND,GW,32,'pave').setOrigin(0);
    const g=this.add.graphics();g.fillStyle(0x1d1a17,.92).fillRect(24,12,GW-48,184).lineStyle(2,0xffd23f).strokeRect(24,12,GW-48,184);
    const late=d.arrival-600,mins=Math.ceil(late/60);
    const T=(y,s,sz=8,col='#fff')=>this.add.text(GW/2,y,s,{fontFamily:F,fontSize:sz+'px',color:col,align:'center'}).setOrigin(.5,0);
    T(22,ch==='finale'?'FINALE GESCHAFFT!':typeof ch==='string'&&ch!=='kasse'?'ZWISCHENSPIEL GESCHAFFT!':`KAPITEL ${ch} GESCHAFFT!`,10,'#ffd23f');
    let rows,next;
    if(ch===1){let best=null;try{best=JSON.parse(localStorage.getItem('zs-k1')||'null')}catch(e){}
      rows=[['Ankunft am Tor',fmt(d.arrival)+(late>0?` (+${mins} min)`:' pünktlich! +400')],['Geflügelrolle',d.roll?'geholt':'verpasst'],['Uhren gesammelt',d.clocks+' von 9'],['Zettel geworfen',String(d.thrown)],['Tauben verscheucht',String(d.pigs||0)],['Nerven verloren',String(d.lost)],['Easter Egg',d.egg?'E-Scooter gefunden':'nicht gefunden'],['Geheimlevel',d.secret?d.bonus+' Bonuspunkte':'nicht gefunden'],['Bestzeit',best!=null?fmt(best):'-']];
      next=['WEITER: KAPITEL 2','sek','level']}
    else if(ch===2){rows=[['Raum gefunden',fmt(d.arrival)+(late>0?` (+${mins} min)`:'')],['Höflichkeit',d.polite+' %'],['Höfliche Antworten',d.good+' von '+d.answered],['Versuche',String(d.tries)],['Nächster Raum','B121, Herr Becker']];
      next=['WEITER: KAPITEL 3','becker','sek']}
    else if(ch===4){rows=[['Gong um',fmt(d.arrival)],['Spickzettel-Teile',d.parts+' von '+PSPOTS.length],['Handy weg',d.caught+'x'],['Verdacht erregt',d.susp+'x'],['Geheimlevel',d.bolz?`Bolzplatz ${d.bolz.us}:${d.bolz.them}, ${d.bolz.points} Bonus`:'nicht gefunden']];next=null}
    else if(ch===5){rows=[['Abgabe um',fmt(d.arrival)],['Richtig gelöst',d.right+' von '+MATHE_N],['Note',d.note+' ('+['','sehr gut','gut','befriedigend','ausreichend'][d.note]+')'],['Falsche Kreuze',String(d.wrong)],['Spickzettel benutzt',String(d.used)],['Spickzettel abgenommen',String(d.caught)]];next=null}
    else if(ch===3){rows=[['Geschafft um',fmt(d.arrival)],['Treffer (Stufe 2)',d.hits+' von '+d.thrown+' Zetteln'],['Indikativ-Fehler',String(d.wrong||0)],['Nerven verloren',String(d.lost)],['Versuche',String(d.tries)]];next=null}
    else if(ch===6){rows=[['Stundenende',fmt(d.arrival)],['Wörter an der Tafel',d.words+' von '+ENG_N],['Falsche Buchstaben',String(d.wrong)],['„In English, please!“',d.deng+'x'],['Herzen verloren',String(d.lost)],['Versuche',String(d.tries)]];next=null}
    else if(ch===7){rows=[['Stundenende',fmt(d.arrival)],['Spots im 1. Versuch',d.first+' von '+SP_SPOTS.length],['Weggedrückt',d.pushed+'x'],['Abgefangen',d.caught+'x'],['Tricks ohne Patzer',d.clean+' von '+SP_TRICKS.length],['Freiwürfe',d.fh+' von 3'],['Versuche',String(d.tries)]];next=null}
    else if(ch===8){rows=[['Stundenende',fmt(d.arrival)],['Level gelöst',d.levels+' von '+INF_LEVELS.length],['Elegant gelöst',d.elegant+' von '+INF_LEVELS.length],['Fehlversuche',String(d.fails)]];next=null}
    else if(ch==='finale'){rows=[['Raus um',fmt(d.arrival)],['Blitz-Spiele geschafft',d.wins+' von '+d.games],['Geduld verloren',d.lost+' Tassen'],['Runden neu erzählt',String(d.tries-1)],['Ohne Geduldsverlust',d.perfect?'ja! +150':'nein'],['Geschenk','Wecker ohne Schlummertaste']];next=['WEITER ZUR HIGHSCORE','hs']}
    else if(ch==='kiosk'){rows=[['Gong um',fmt(d.arrival)],['Kundschaft bedient',String(d.served)],['Falsche Produkte',String(d.errProd)],['Falsches Rückgeld',String(d.errMoney)],['Perfekt gewechselt',d.perfect+'x'],['Herr Becker',d.becker?'bedient':'nicht mehr dran']];if(d.run)rows.unshift(['Lauf: Zusammenstöße',String(d.run.hits)],['Lauf: höflich gefragt',d.run.polite+'x']);next=['WEITER: KAPITEL 7','sport']}
    else if(ch==='klo'){rows=[['Zurück in B121',fmt(d.arrival)],['DRINGEND-Meter',d.urg+' %'],['Zusammenstöße',String(d.hits)],['Höflich gefragt',d.polite+'x'],['Versuche',String(d.tries)]];next=['WEITER: KAPITEL 4','pause']}
    const tot=this.registry.get('score')||0;rows.push(['PUNKTE KAPITEL',String(d.pts||0)],['PUNKTE GESAMT',String(tot)]);
    if(ch===3){rows.push(['ZEITBONUS',String(Math.max(0,Math.round((2400-d.arrival)*2)))]);next=['WEITER: ZWISCHENSPIEL','klo']}
    if(ch===4)next=['WEITER: KAPITEL 5','mathe'];
    if(ch===5)next=['WEITER: KAPITEL 6','englisch'];
    if(ch===6)next=['WEITER: KIOSK-DIENST','pause2'];
    if(ch===7)next=['WEITER: KAPITEL 8','informatik'];
    if(ch===8)next=['WEITER: FINALE','finale'];
    rows.forEach(([a,b],i)=>{const hl=a.startsWith('PUNKTE')||a==='ZEITBONUS';this.add.text(36,40+i*11,a,{fontFamily:F,fontSize:'7px',color:hl?'#ffd23f':'#c9ced4'});this.add.text(GW-36,40+i*11,b,{fontFamily:F,fontSize:'7px',color:hl?'#ffd23f':'#fff'}).setOrigin(1,0)});
    const btn=(x,label,cb,main)=>{const b=this.add.text(x,172,label,{fontFamily:F,fontSize:'7px',color:main?'#1d1a17':'#fff',backgroundColor:main?'#ffd23f':'#3a3f48',padding:{x:6,y:5}}).setOrigin(.5,0).setInteractive({useHandCursor:true});b.on('pointerdown',cb);return b};
    this.time.delayedCall(700,()=>{
      const go=()=>{if(ch===3){const tb=Math.max(0,Math.round((2400-d.arrival)*2));const p=Object.assign({},this.registry.get('parts')||{});p.tb=tb;this.registry.set('parts',p);this.registry.set('score',Object.values(p).reduce((a,b)=>a+b,0))}if(next[1]==='hs')goScene(this,'hs',{total:this.registry.get('score')});else goScene(this,next[1])};
      btn(GW/2,next[0],go,true);this.input.keyboard.once('keydown-ENTER',go)
    });
  }
}

class HS extends Phaser.Scene{
  constructor(){super('hs')}
  init(d){this.d=d||{}}
  create(){
    const S=this;S.add.image(0,0,'sky').setOrigin(0);S.add.image(0,96,'far').setOrigin(0);S.add.tileSprite(0,GROUND,GW,32,'pave').setOrigin(0);
    const g=S.add.graphics();g.fillStyle(0x1d1a17,.94).fillRect(40,8,GW-80,196).lineStyle(2,0xffd23f).strokeRect(40,8,GW-80,196);
    const ht=S.add.text(GW/2,16,'HIGHSCORE',{fontFamily:F,fontSize:'12px',color:'#ffd23f'}).setOrigin(.5,0);
    // Test in der Home-Bildschirm-App (eigener Speicher, Adress-Abkürzungen gehen dort nicht): Überschrift 3 s gedrückt halten
    // → Namenseingabe mit 1 Punkt (landet ganz unten in der Liste)
    if(S.d.total==null){ht.setInteractive();let tm=null;ht.on('pointerdown',()=>{tm=S.time.delayedCall(3000,()=>{snd(660,.08);S.scene.restart({total:1})})});
      const stop=()=>{if(tm){tm.remove();tm=null}};ht.on('pointerup',stop);ht.on('pointerout',stop)}
    S.listObjs=[];
    if(S.d.total!=null&&!S.d.saved)S.askName();else{S.showList(S.d.mark);HS_READY.then(()=>{if(S.sys.isActive())S.showList(S.d.mark)})}
  }
  showList(mark){
    const S=this;for(const o of S.listObjs)o.destroy();S.listObjs=[];
    const list=loadHS().sort((a,b)=>b.score-a.score).slice(0,10);
    if(!list.length)S.listObjs.push(S.add.text(GW/2,90,'Noch keine Einträge.\nSei die oder der Erste!',{fontFamily:F,fontSize:'7px',color:'#fff',align:'center'}).setOrigin(.5));
    list.forEach((e,i)=>{const y=36+i*13,col=(mark&&e.id===mark)?'#ffd23f':'#fff';
      S.listObjs.push(S.add.text(56,y,String(i+1).padStart(2,' ')+'.',{fontFamily:F,fontSize:'7px',color:'#9aa3ad'}));
      S.listObjs.push(S.add.text(84,y,String(e.name||'?').slice(0,12),{fontFamily:F,fontSize:'7px',color:col}));
      S.listObjs.push(S.add.text(GW-56,y,String(e.score),{fontFamily:F,fontSize:'7px',color:col}).setOrigin(1,0))});
    const b=S.add.text(GW/2,180,'NEUES SPIEL',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:8,y:5}}).setOrigin(.5,0).setInteractive({useHandCursor:true});
    b.on('pointerdown',()=>S.scene.start('title'));S.listObjs.push(b);S.input.keyboard.once('keydown-ENTER',()=>S.scene.start('title'));
  }
  askName(){
    const S=this,tot=S.d.total;
    S.add.text(GW/2,44,'DEINE PUNKTE',{fontFamily:F,fontSize:'7px',color:'#c9ced4'}).setOrigin(.5,0);
    S.add.text(GW/2,58,String(tot),{fontFamily:F,fontSize:'16px',color:'#fff'}).setOrigin(.5,0);
    const rank=loadHS().filter(e=>e.score>tot).length+1;
    S.add.text(GW/2,84,'PLATZ '+rank,{fontFamily:F,fontSize:'8px',color:'#ffd23f'}).setOrigin(.5,0);
    S.add.text(GW/2,104,'Trag deinen Namen ein:',{fontFamily:F,fontSize:'7px',color:'#fff'}).setOrigin(.5,0);
    const host=document.getElementById('game'),inp=document.createElement('input');
    inp.type='text';inp.maxLength=12;inp.placeholder='Name';inp.autocomplete='off';inp.setAttribute('aria-label','Dein Name für die Highscore-Liste');
    Object.assign(inp.style,{position:'absolute',left:'32%',width:'36%',top:'55%',height:'9%',font:'16px "Press Start 2P",monospace',textAlign:'center',border:'3px solid #ffd23f',background:'#fffbe8',color:'#1d1a17',padding:'0 6px',zIndex:20,borderRadius:'0',touchAction:'auto',webkitUserSelect:'text',userSelect:'text'});
    host.appendChild(inp);setTimeout(()=>{try{inp.focus()}catch(e){}},300);
    const save=()=>{const name=(inp.value||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,12)||'Anonym';inp.remove();
      const id=Date.now()+'-'+Math.random().toString(36).slice(2,6);const a=loadHS();a.push({id,name,score:tot,date:new Date().toLocaleDateString('de-DE')});a.sort((x,y)=>y.score-x.score);saveHS(a.slice(0,50));snd(784,.1);snd(1046,.15,'square',.06,0,.1);
      S.scene.restart({total:tot,saved:true,mark:id})};
    inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')save()});
    const b=S.add.text(GW/2,152,'EINTRAGEN',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:8,y:5}}).setOrigin(.5,0).setInteractive({useHandCursor:true});b.on('pointerdown',save);
    S.events.once('shutdown',()=>{if(inp.parentNode)inp.remove()});
  }
}
