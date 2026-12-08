// FERspätet! – Finale: Das Büro der Schulleitung
// Szene `Finale` („Der ganze Tag in 60 Sekunden“): Die Schulleitung (erfundene Figur: streng, aber herzlich) will den ganzen
// Tag erklärt bekommen – schnell, gleich ist Konferenz. Jedes Kapitel kommt als Minispiel von wenigen Sekunden, in drei
// Runden immer schneller. Danebenliegen kostet eine Tasse Geduld; sind alle drei leer, beginnt nur die Runde von vorn.
// Alle Minispiele gehen mit Antippen (Tastatur: Leertaste, bei Auswahl 1–3).

// ================= FINALE: SCHULLEITUNG =================
const FI_TIME=[5,4,3.2];            // Sekunden pro Minispiel in Runde 1–3
const FI_PTS=[25,35,50];            // Punkte pro geschafftem Minispiel
// Die Minispiele in der Reihenfolge des Tages
const FI_GAMES=[
  {id:'tauben',  uhr:'07:56',ort:'WILHELMSTRASSE',ruf:'VERSCHEUCH DIE TAUBEN!'},
  {id:'sek',     uhr:'08:01',ort:'SEKRETARIAT',  ruf:'NICHT UNTERBRECHEN!'},
  {id:'becker',  uhr:'08:04',ort:'RAUM B121',    ruf:'SPRINGEN!'},
  {id:'schluessel',uhr:'08:30',ort:'B121',       ruf:'SCHLÜSSEL SCHNAPPEN!'},
  {id:'handy',   uhr:'09:35',ort:'GROSSE PAUSE', ruf:'NICHT ERWISCHEN LASSEN!'},
  {id:'mathe',   uhr:'09:53',ort:'MATHEARBEIT',  ruf:'RICHTIG RECHNEN!'},
  {id:'englisch',uhr:'10:42',ort:'ENGLISCH',     ruf:'IN ENGLISH, PLEASE!'},
  {id:'kiosk',   uhr:'11:30',ort:'KIOSK',        ruf:'RÜCKGELD!'},
  {id:'sport',   uhr:'11:44',ort:'TURNHALLE',    ruf:'IM GRÜNEN WERFEN!'},
  {id:'robbi',   uhr:'12:33',ort:'INFORMATIK',   ruf:'WELCHE KARTE?'}];

function makeTexturesFinale(sc){
  // Büro der Schulleitung: Holzvertäfelung, Bücherregal, Fenster, große Wanduhr, Schreibtisch mit Akten
  canv(sc,'sbuero',GW,GH,c=>{
    c.fillStyle='#e9e1cf';c.fillRect(0,0,GW,GH);c.fillStyle='#d8ceb6';for(let x=0;x<GW;x+=16)c.fillRect(x,0,1,120);
    c.fillStyle='#8a5a34';c.fillRect(0,120,GW,60);c.fillStyle='#7a4c2a';for(let x=0;x<GW;x+=32)c.fillRect(x,120,2,60);c.fillStyle='#a06a3e';c.fillRect(0,118,GW,3);
    c.fillStyle='#9a6a40';c.fillRect(0,180,GW,36);c.fillStyle='#8a5a34';for(let y=186;y<GH;y+=8)c.fillRect(0,y,GW,1);
    // Fenster
    c.fillStyle='#f4f4f4';c.fillRect(150,22,90,70);c.fillStyle='#bcd8ee';c.fillRect(154,26,82,62);c.fillStyle='#fff';for(let i=0;i<14;i++)c.fillRect(156+(i*23)%78,28+(i*13)%58,1,1);
    c.fillStyle='#f4f4f4';c.fillRect(194,26,3,62);c.fillRect(154,56,82,3);
    // Bücherregal links
    c.fillStyle='#6a4526';c.fillRect(14,20,100,100);c.fillStyle='#4a2f18';for(const y of[44,70,96])c.fillRect(16,y,96,3);
    const bc=['#d9473b','#2f6fd6','#3fa66b','#ffd23f','#7a3a96','#f28c28','#1d1a17','#e8e4dc'];
    for(const[y0,h]of[[24,20],[48,22],[74,22],[100,18]])for(let x=18,i=0;x<108;i++){const w=4+(i*7)%4;c.fillStyle=bc[(i+y0)%bc.length];c.fillRect(x,y0+(i%3),w,h-(i%3));x+=w+1}
    // Wanduhr
    c.fillStyle='#1d1a17';c.beginPath();c.arc(300,52,22,0,7);c.fill();c.fillStyle='#fffbe8';c.beginPath();c.arc(300,52,19,0,7);c.fill();
    c.fillStyle='#1d1a17';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.fillRect(300+Math.cos(a)*16-1,52+Math.sin(a)*16-1,2,2)}c.fillRect(299,40,2,13);c.fillRect(299,51,9,2);
    // Urkunden und Pflanze
    c.fillStyle='#c9a040';c.fillRect(338,30,34,26);c.fillStyle='#f4ecd8';c.fillRect(341,33,28,20);c.fillStyle='#9a8a6a';for(let y=37;y<51;y+=4)c.fillRect(344,y,22,1);
    c.fillStyle='#b0503c';c.fillRect(350,150,20,24);c.fillStyle='#3fa66b';for(const[x,y]of[[352,138],[360,130],[366,140],[356,146],[346,144]]){c.beginPath();c.arc(x,y,7,0,7);c.fill()}
    // Schreibtisch
    c.fillStyle='#5a3a1e';c.fillRect(120,140,180,8);c.fillStyle='#6a4526';c.fillRect(126,148,168,38);c.fillStyle='#4a2f18';c.fillRect(132,154,60,26);c.fillRect(228,154,60,26);
    c.fillStyle='#ffd23f';c.fillRect(158,166,8,2);c.fillRect(254,166,8,2);
    c.fillStyle='#2f6fd6';c.fillRect(132,128,14,12);c.fillStyle='#d9473b';c.fillRect(148,130,14,10);c.fillStyle='#3fa66b';c.fillRect(134,122,12,6);
    c.fillStyle='#f4f4f4';c.fillRect(250,132,30,8);c.fillStyle='#1d1a17';c.fillRect(252,128,24,4);
    c.fillStyle='#1d1a17';c.fillRect(272,84,56,11);mt(c,'SCHULLEITUNG',276,87,'#ffd23f')});
  // Schulleitung (erfundene Figur): graue Haare mit Seitenscheitel, Lesebrille auf der Nase, grauer Anzug, Krawatte
  const SP={H:'#b8b8b8',h:'#8a8a8a',s:'#f2c6a0',g:'#1d1a17',e:'#1d1a17',m:'#b0503c',o:'#5a1a1a',a:'#5a6068',A:'#474c54',w:'#f4f4f4',r:'#d9473b',t:'#3a3f48',b:'#1d1a17'};
  const top=['....HHHHHH....','...HHHHHHHh...','...HhhssssH...','...Hssssss....','...sessess....','...sgggggg....','....ssssss....'];
  const body=['.....ssss.....','...aawwrwaa...','..aaawwrwaaa..','..aaaawrwaaa..','..aa.aarAa.aa.','..aa.aaaaa.aa.','..ss.aaaaa.ss.','....aaaaaa....','....aaaaaa....','....aa..aa....','....aa..aa....','....aa..aa....','....aa..aa....','...bbb..bbb...'];
  pix(sc,'sl1',[...top,'....ssmmss....',...body],SP);pix(sc,'sl2',[...top,'....ssooss....',...body],SP);
  // Kaffeetasse (Geduld), Schlüssel, Münze
  pix(sc,'fi_tasse',['..w.w...','........','wwwwww..','wbbbbwww','wbbbbw.w','wbbbbwww','wbbbbw..','.wwww...'],{w:'#f4f4f4',b:'#6a3a1e'});
  pix(sc,'fi_tasse0',['........','........','wwwwww..','w....www','w....w.w','w....www','w....w..','.wwww...'],{w:'#8a8f94'});
  pix(sc,'fi_key',['.yyy.......','y...y......','y...yyyyyyy','y...y..y.y.','.yyy.......'],{y:'#ffd23f'});
}

class Finale extends Phaser.Scene{
  constructor(){super('finale')}
  create(){
    const S=this;window.__zsPaused=false;window.__zsFinale=S;S.paused=false;S.dialog=null;S.dbox=null;S.typeEv=null;S.state='intro';
    S.round=0;S.gi=-1;S.cups=3;S.lost=0;S.wins=0;S.tries=1;S.pts=0;S.mg=null;S.objs=[];
    S.add.image(0,0,'sbuero').setOrigin(0).setDepth(0);
    S.sl=S.add.image(210,156,'sl1').setOrigin(.5,1).setScale(3).setDepth(2);
    S.desk=S.add.image(0,0,'sbuero').setOrigin(0).setDepth(3).setCrop(118,138,186,50);
    S.ich=S.add.image(330,206,'p_idle').setOrigin(.5,1).setScale(2).setFlipX(true).setDepth(4);
    S.layer=S.add.container(0,0).setDepth(10);
    S.hud=S.add.graphics().setDepth(48);S.timeBar=S.add.graphics().setDepth(48);
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setDepth(50);
    S.tRound=T(6,5,'',8,'#ffd23f');S.btnM=T(GW/2-14,5,'♪',8);S.btnP=T(GW/2+4,5,'II',8);
    S.cupImgs=[0,1,2].map(i=>S.add.image(GW-48+i*14,9,'fi_tasse').setScale(1.2).setDepth(50));
    S.tBig=T(GW/2,90,'',16,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',6).setAlign('center').setDepth(70);
    S.tSmall=T(GW/2,122,'',8,'#fff').setOrigin(.5).setStroke('#1d1a17',4).setAlign('center').setDepth(70);
    S.tRuf=T(GW/2,26,'',8,'#ffd23f').setOrigin(.5,0).setStroke('#1d1a17',4).setDepth(60);
    S.say=S.add.text(GW-6,50,'',{fontFamily:F,fontSize:'6px',color:'#1d1a17',backgroundColor:'#f4f4f4',padding:{x:4,y:3},wordWrap:{width:150}}).setOrigin(1,0).setDepth(65).setVisible(false);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(90);
    S.input.on('pointerdown',p=>{unlock();if(S.dialog){S.advance();return}if(S.paused){S.setPause(false);return}
      if(p.y<18&&Math.abs(p.x-(GW/2-10))<9){S.toggleMusic();return}if(p.y<18&&Math.abs(p.x-(GW/2+12))<9){S.setPause(true);return}
      if(S.mg&&S.mg.live)S.mgTap(p.x,p.y)});
    S.input.keyboard.on('keydown',e=>{
      if(S.dialog){if(['Space','Enter','KeyX'].includes(e.code))S.advance();return}
      if(e.code==='KeyP'||e.code==='Escape'){S.setPause(!S.paused);return}if(e.code==='KeyM'){S.toggleMusic();return}
      if(!S.mg||!S.mg.live||S.paused)return;
      if(e.code==='Space'||e.code==='KeyX')S.mgKey('tap');const n={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2}[e.code];if(n!=null)S.mgKey(n)});
    S.events.once('shutdown',()=>clearInterval(songTimer));
    play('schulleitung');
    S.startDialog([['','FINALE: DAS BÜRO DER SCHULLEITUNG'],['','13:15 Uhr. Ein großer Schreibtisch, eine tickende Uhr, Akten bis unter die Decke.'],
      ['SCHULLEITUNG','Setz dich. Sechsmal zu spät. An EINEM Tag. Das ist … Schulrekord.'],
      ['SCHULLEITUNG','Ich höre mir das an. Den ganzen Tag. Aber schnell – um halb zwei ist Konferenz.'],
      ['DU','Den ganzen Tag? In … wie viel Zeit?'],['SCHULLEITUNG','Sagen wir: sechzig Sekunden.'],
      ['','DER GANZE TAG IN 60 SEKUNDEN! Jede Stunde wird ein Blitz-Spiel. Lies den Auftrag oben und tippe schnell!'],
      ['','Daneben kostet eine Tasse Geduld. Sind alle drei leer, erzählst du die Runde nochmal. Drei Runden, jede schneller.']],()=>{play('finale');S.startRound(0)});
  }
  toggleMusic(){music=!music;this.btnM.setAlpha(music?1:.35)}
  setPause(v){this.paused=v;window.__zsPaused=v;this.pauseT.setVisible(v)}
  talk(s,ms=1400){const S=this;S.say.setText('SCHULLEITUNG: '+s).setVisible(true);if(S.sayEv)S.sayEv.remove();S.sayEv=S.time.delayedCall(ms,()=>S.say.setVisible(false))}
  big(a,b,ms=800){const S=this;S.tBig.setText(a).setAlpha(1);S.tSmall.setText(b||'').setAlpha(1);S.tweens.killTweensOf([S.tBig,S.tSmall]);if(ms)S.tweens.add({targets:[S.tBig,S.tSmall],alpha:0,delay:ms,duration:200})}
  // ---------- Runden ----------
  startRound(r){
    const S=this;muRate([1,1.12,1.25][r]);S.round=r;S.gi=-1;S.cups=3;S.rw=0;S.rp=0;S.state='play';S.showOffice(true);
    S.big(`RUNDE ${r+1}`,['Ganz von vorn, bitte.','Schneller!','Noch schneller! Konferenz!'][r],1100);snd(523,.1,'square',.05);snd(784,.15,'square',.05,0,.12);
    S.time.delayedCall(1400,()=>S.nextGame());
  }
  showOffice(v){this.sl.setVisible(v);this.desk.setVisible(v);this.ich.setVisible(v)}
  nextGame(){
    const S=this;if(S.state!=='play')return;S.gi++;
    if(S.gi>=FI_GAMES.length){S.roundDone();return}
    const g=FI_GAMES[S.gi];S.clearMg();S.showOffice(true);
    S.big(g.uhr,g.ort,0);snd(880,.05,'square',.04);
    S.time.delayedCall(650,()=>{if(S.state!=='play')return;S.tweens.add({targets:[S.tBig,S.tSmall],alpha:0,duration:150});S.showOffice(false);S.startMg(g)});
  }
  roundDone(){
    const S=this;S.clearMg();S.showOffice(true);
    if(S.round<2){S.talk(['Hm. Weiter.','Na gut. Letzte Runde!'][S.round],1600);S.startRound(S.round+1);return}
    S.state='done';S.endChapter();
  }
  // ---------- Minispiele ----------
  clearMg(){const S=this;if(S.mg&&S.mg.ev)S.mg.ev.forEach(e=>e.remove());S.mg=null;S.layer.removeAll(true);S.timeBar.clear();S.tRuf.setText('')}
  put(o){this.layer.add(o);return o}
  img(x,y,k,sc=2){return this.put(this.add.image(x,y,k).setScale(sc))}
  txt(x,y,s,sz=8,col='#fff'){return this.put(this.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col,align:'center'}).setOrigin(.5).setStroke('#1d1a17',3))}
  bg(k,dim=.35){const S=this;S.img(0,0,k,1).setOrigin(0);S.put(S.add.rectangle(0,0,GW,GH,0x10131f,dim).setOrigin(0))}
  choices(labels,correct){
    const S=this,m=S.mg;m.choice={correct,btn:[]};
    labels.forEach((l,i)=>{const x=36+i*110,y=164;const r=S.put(S.add.rectangle(x,y,100,30,0x2f4a7a).setOrigin(0).setStrokeStyle(2,0xffffff));
      const t=typeof l==='string'?S.txt(x+50,y+15,l,8):S.img(x+50,y+15,l,1.6);S.txt(x+8,y+6,String(i+1),6,'#9fc4ff');m.choice.btn.push({x,y,w:100,h:30,r})})}
  startMg(g){
    const S=this,r=S.round,T=FI_TIME[r];S.mg={g,t:0,T,live:true,ev:[],d:{}};const m=S.mg,d=m.d;S.tRuf.setText(g.ruf);
    const R=Phaser.Math.Between;
    if(g.id==='tauben'){S.bg('sky',.1);S.img(0,96,'far',1).setOrigin(0);S.put(S.add.tileSprite(0,GROUND,GW,32,'pave').setOrigin(0));
      d.p=[];for(let i=0;i<3+r;i++){const p=S.img(50+i*(280/(2+r))+R(-10,10),GROUND-8,'pig1',3).setFlipX(Math.random()<.5);p.alive=true;d.p.push(p)}}
    else if(g.id==='sek'){S.bg('sekbg',.2);S.img(250,120,'sec_n',3);S.img(270,124,'hoerer',2.2).setAngle(12);S.txt(GW/2,150,'ERST TIPPEN, WENN SIE AUFLEGT',6);
      d.end=Math.max(.8,(T-1.6)*(.4+Math.random()*.5));d.bub=S.txt(150,84,'… ja, der LINKE Zeh …',8,'#ffd23f');d.ok=false}
    else if(g.id==='becker'){S.bg('klasse',.15);S.put(S.add.tileSprite(0,GROUND,GW,32,'linoB').setOrigin(0));S.img(330,GROUND,'beck_s',2).setOrigin(.5,1);
      d.pl=S.img(80,GROUND,'p_idle',2).setOrigin(.5,1);d.vy=0;d.y=GROUND;d.b=[];const n=r?2:1;
      for(let i=0;i<n;i++){const t=S.put(S.add.text(300+i*180,GROUND-10,['STAU?!','LIDL?','WECKER?','AKKU?'][R(0,3)],{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#fff',padding:{x:3,y:2}}).setOrigin(.5,1));d.b.push(t)}
      d.v=150+r*55}
    else if(g.id==='schluessel'){S.bg('klasse',.7);S.put(S.add.rectangle(GW/2,120,34,34).setStrokeStyle(2,0x3fd16b));d.k=S.img(30,120,'fi_key',3);d.dir=1;d.v=150+r*70;S.txt(GW/2,152,'TIPPEN, WENN ER IM KASTEN IST',6)}
    else if(g.id==='handy'){S.put(S.add.rectangle(0,0,GW,GH,0xb89383).setOrigin(0));for(let i=0;i<40;i++)S.put(S.add.rectangle(R(0,GW),R(20,GH),R(3,10),2,0xf4f6f8));
      d.au=S.img(310,150,'ka1',3);d.pl=S.img(120,190,'p_idle',3).setOrigin(.5,1);d.ph=S.img(150,140,'handyB',3).setVisible(false);d.out=false;d.fill=0;d.need=T*.42;
      d.bar=S.put(S.add.graphics());d.cone=S.put(S.add.graphics());d.warn=S.txt(310,96,'!',16,'#ffd23f').setVisible(false);d.ph2=S.txt(120,54,'TIPPEN: HANDY RAUS/REIN',6);
      d.look=false;d.next=.6+Math.random()*.5;d.st='away'}
    else if(g.id==='mathe'){S.bg('matheraum',.55);const a=R(3,9),b=R(3,9),op=Math.random()<.5;const res=op?a*b:a+b+R(10,30);const q=op?`${a} · ${b} = ?`:`${a} + ${res-a} = ?`;
      S.txt(GW/2,90,q,16,'#ffd23f');const opts=Phaser.Utils.Array.Shuffle([res,res+R(1,3),res-R(1,3)]);S.choices(opts.map(String),opts.indexOf(res))}
    else if(g.id==='englisch'){S.bg('eraum',.4);const w=Phaser.Utils.Array.GetRandom(ENG_WORDS.filter(x=>x.en.length<=8));
      const wrong=Phaser.Utils.Array.Shuffle(ENG_WORDS.filter(x=>x!==w&&x.en.length<=8)).slice(0,1).map(x=>x.en);const typo=w.en.length>3?w.en.slice(0,-2)+w.en.slice(-1)+w.en.slice(-2,-1):w.en+'E';
      S.txt(GW/2,90,w.de.toUpperCase()+' = ?',16,'#ffd23f');const opts=Phaser.Utils.Array.Shuffle([w.en,typo,wrong[0]]);S.choices(opts,opts.indexOf(w.en))}
    else if(g.id==='kiosk'){S.bg('kioskbg',.3);S.put(S.add.rectangle(0,104,GW,GH-104,0x6a4526).setOrigin(0));const price=[50,60,70,80][R(0,3)],paid=price>60&&Math.random()<.5?200:100,ch=paid-price;
      const f=c=>(c/100).toFixed(2).replace('.',',')+' €';S.txt(GW/2,70,`PREIS ${f(price)}\nBEZAHLT ${f(paid)}`,12,'#ffd23f');S.txt(GW/2,118,'WIE VIEL RÜCKGELD?',8);
      const opts=Phaser.Utils.Array.Shuffle([ch,ch+10,ch-10>0?ch-10:ch+20]);S.choices(opts.map(f),opts.indexOf(ch))}
    else if(g.id==='sport'){S.bg('halle',.2);S.img(342,84,'sball',0).setVisible(false);d.ball=S.img(110,150,'sball',3);
      d.bar=S.put(S.add.graphics());d.p=0;d.dir=1;d.v=1.1+r*.5;d.lo=.62;d.hi=.8-r*.03;S.txt(110,60,'TIPPEN!',8)}
    else if(g.id==='robbi'){S.bg('iraum',.2);const dirs=[0,1,2,3],rd=dirs[R(0,3)],turn=R(0,2);// 0 vor, 1 links, 2 rechts
      const ld=turn===0?rd:turn===1?(rd+3)%4:(rd+1)%4,cx=100,cy=98,dx=[1,0,-1,0],dy=[0,1,0,-1];
      for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)S.img(cx+x*34,cy+y*34,(x===dx[ld]&&y===dy[ld])?'if_aus':'if_boden',1.7);
      S.img(cx,cy,'robbi',2).setAngle(rd*90);S.txt(250,80,'WELCHE KARTE\nZUERST?',8,'#ffd23f');S.choices(['VORWÄRTS','LINKS','RECHTS'],turn)}
    snd(660,.06,'square',.04);
  }
  mgTap(x,y){
    const S=this,m=S.mg,d=m.d,id=m.g.id;
    if(m.choice){m.choice.btn.forEach((b,i)=>{if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)S.pick(i)});return}
    if(id==='tauben'){let hit=null,best=26;for(const p of d.p)if(p.alive){const dd=Math.hypot(p.x-x,p.y-y);if(dd<best){best=dd;hit=p}}if(hit)S.scare(hit);return}
    S.mgKey('tap');
  }
  mgKey(k){
    const S=this,m=S.mg,d=m.d,id=m.g.id;if(!m.live)return;
    if(typeof k==='number'){if(m.choice)S.pick(k);return}
    if(m.choice)return;
    if(id==='tauben'){const p=d.p.find(q=>q.alive);if(p)S.scare(p)}
    else if(id==='sek'){if(d.ok)S.mgWin('Ja bitte? … Ach, du!');else S.mgFail('UNTERBROCHEN!','Man unterbricht nicht beim Telefonieren.')}
    else if(id==='becker'){if(d.y>=GROUND-.5){d.vy=-290;snd(520,.08,'square',.05,300)}}
    else if(id==='schluessel'){if(Math.abs(d.k.x-GW/2)<15)S.mgWin('Den Schlüssel? Bitte.');else S.mgFail('DANEBEN!','Der Schlüssel war nicht im Kasten.')}
    else if(id==='handy'){d.out=!d.out;d.ph.setVisible(d.out);snd(d.out?700:400,.05,'square',.04)}
    else if(id==='sport'){if(d.p>=d.lo&&d.p<=d.hi){S.tweens.add({targets:d.ball,x:342,y:84,duration:450,ease:'Quad.Out'});S.mgWin('SWISH!')}else S.mgFail('DANEBEN!','Nicht im grünen Bereich.')}
  }
  scare(p){const S=this;p.alive=false;p.setTexture('pig2');S.tweens.add({targets:p,y:p.y-140,x:p.x+(Math.random()<.5?-60:60),duration:600});snd(900,.06,'square',.04,300);
    if(S.mg.d.p.every(q=>!q.alive))S.mgWin('Tauben. Soso.')}
  pick(i){const S=this,c=S.mg.choice;c.btn[i].r.setFillStyle(i===c.correct?0x3fa66b:0xd9473b);if(i===c.correct)S.mgWin(['Stimmt.','Richtig.','Korrekt.'][S.gi%3]);else{c.btn[c.correct].r.setFillStyle(0x3fa66b);S.mgFail('FALSCH!','')}}
  mgWin(c){const S=this,m=S.mg;if(!m||!m.live)return;m.live=false;S.wins++;S.pts+=FI_PTS[S.round];S.rw++;S.rp+=FI_PTS[S.round];
    [784,1046].forEach((f,i)=>snd(f,.08,'square',.05,0,i*.07));S.big('JA!','',500);if(c)S.talk(c,900);S.time.delayedCall(700,()=>S.nextGame())}
  mgFail(a,b){const S=this,m=S.mg;if(!m||!m.live)return;m.live=false;S.cups--;S.lost++;snd(200,.3,'sawtooth',.05,-80);S.cameras.main.shake(120,.006);
    S.big(a,b,700);S.talk(['Hmm.','Aha.','Soso.','Das glaub ich jetzt nicht.'][S.lost%4],900);
    S.time.delayedCall(950,()=>{if(S.cups<=0){S.cupsEmpty();return}S.nextGame()})}
  cupsEmpty(){const S=this;S.wins-=S.rw;S.pts-=S.rp;S.clearMg();S.showOffice(true);S.state='talk';S.tries++;
    S.startDialog([['SCHULLEITUNG','Stopp, stopp. Das war mir zu wirr. Atme durch und erzähl die Runde nochmal von vorn.']],()=>S.startRound(S.round))}
  updMg(dt){
    const S=this,m=S.mg,d=m.d,id=m.g.id;m.t+=dt;
    const left=Math.max(0,1-m.t/m.T),tb=S.timeBar;tb.clear();tb.fillStyle(0x1d1a17,.8).fillRect(GW/2-80,40,160,6);tb.fillStyle(left<.3?0xe33333:0xffd23f).fillRect(GW/2-79,41,158*left,4);
    if(id==='sek'&&!d.ok&&m.t>=d.end){d.ok=true;d.bub.setText('*klick* JA BITTE?').setColor('#3fd16b');snd(1200,.05,'square',.04)}
    if(id==='becker'){d.vy+=900*dt;d.y=Math.min(GROUND,d.y+d.vy*dt);if(d.y>=GROUND)d.vy=0;d.pl.y=d.y;d.pl.setTexture(d.y<GROUND-1?'p_jump':'p_idle');
      for(const b of d.b){b.x-=d.v*dt;if(Math.abs(b.x-80)<16&&d.y>GROUND-24){S.mgFail('GETROFFEN!','Spring über den Spruch!');return}}}
    if(id==='schluessel'){d.k.x+=d.dir*d.v*dt;if(d.k.x>GW-30)d.dir=-1;if(d.k.x<30)d.dir=1}
    if(id==='handy'){
      if(d.out){d.fill+=dt;if(d.fill>=d.need){S.mgWin('Ein Handy? Hab ich nicht gesehen.');return}}
      d.next-=dt;if(d.next<=0){if(d.st==='away'){d.st='warn';d.next=.45;d.warn.setVisible(true);snd(1200,.05,'square',.04)}
        else if(d.st==='warn'){d.st='look';d.next=.7;d.warn.setVisible(false);d.au.setTexture('ka2')}
        else{d.st='away';d.next=.7+Math.random()*.5;d.au.setTexture('ka1')}}
      d.cone.clear();if(d.st==='look'){d.cone.fillStyle(0xffd23f,.35).fillTriangle(300,120,120,90,120,200);if(d.out){S.mgFail('ERWISCHT!','Handy weg, wenn sie guckt!');return}}
      d.bar.clear().fillStyle(0x1d1a17,.8).fillRect(65,64,110,8).fillStyle(0x3fd16b).fillRect(66,65,108*Math.min(1,d.fill/d.need),6)}
    if(id==='sport'){d.p+=d.dir*d.v*dt;if(d.p>1){d.p=1;d.dir=-1}if(d.p<0){d.p=0;d.dir=1}
      d.bar.clear().fillStyle(0x1d1a17,.85).fillRect(30,60,14,110).fillStyle(0x3fd16b).fillRect(31,170-109*d.hi,12,109*(d.hi-d.lo)).fillStyle(0xffd23f).fillRect(28,170-109*d.p-2,18,4)}
    if(m.live&&m.t>=m.T){if(id==='becker')S.mgWin('Ausgewichen. Respekt.');else S.mgFail('ZU LANGSAM!','')}
  }
  endChapter(){
    const S=this;play('schulleitung');S.showOffice(true);S.big('','',1);
    const perfect=S.lost===0;S.pts+=perfect?150:0;
    S.startDialog([['SCHULLEITUNG','… Tauben, ein telefonierendes Sekretariat, ein Toilettenschlüssel, Kiosk-Dienst und ein Roboter.'],
      ['SCHULLEITUNG','Weißt du was? So einen Tag hätte ich auch nicht pünktlich geschafft.'],
      ['SCHULLEITUNG','Aber: Morgen bist du um zehn vor acht am Tor. Hier. Ein Wecker. Ohne Schlummertaste.'],
      ['DU','Danke! … Ganz ohne Schlummertaste?'],['SCHULLEITUNG','Ganz ohne. Und jetzt raus – ich bin zu spät zur Konferenz.']],()=>{
      addScore(S,'finale',S.pts);S.registry.set('fin',{wins:S.wins,lost:S.lost});
      S.scene.start('end',{ch:'finale',pts:S.pts,arrival:S.gsecEnd(),wins:S.wins,games:FI_GAMES.length*3,lost:S.lost,tries:S.tries,perfect})});
  }
  gsecEnd(){return 20100}   // 13:25 Uhr
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000;
    S.hud.clear().fillStyle(0x1d1a17,.92).fillRect(0,0,GW,18);
    S.tRound.setText(`FINALE  RUNDE ${S.round+1}/3`);S.cupImgs.forEach((c,i)=>c.setTexture(i<S.cups?'fi_tasse':'fi_tasse0'));
    S.sl.setTexture(S.say.visible&&Math.floor(time/140)%2?'sl2':'sl1');
    if(S.dialog||S.paused)return;
    if(S.mg&&S.mg.live)S.updMg(dt);
  }
}
for(const m of['startDialog','showLine','advance'])Finale.prototype[m]=Level.prototype[m];
