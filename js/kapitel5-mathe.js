// FERspätet! – Kapitel 5: Die Mathearbeit
// Szene `Mathe` (Aufgaben-Shooter). Antwort-Blasen fallen von der Tafel, mit B ein Häkchen auf die richtige schießen.
// Spickzettel-Teile aus Kapitel 4 (registry k4.parts) sind Joker (A): zeigen die richtige Lösung, aber nur außerhalb
// des Blickfelds der Mathe-Aufsicht. 12 Aufgaben, Uhr im Zeitraffer 09:50–10:35 (3. Stunde), am Ende eine Note (5 = nochmal).

// ================= KAPITEL 5: DIE MATHEARBEIT =================
const MATHE_N=12,MATHE_NOTEN=[11,9,7,6]; // ab so vielen richtigen: Note 1, 2, 3, 4 – darunter 5
const MATHE_START=7200,MATHE_SPAN=2700,MATHE_LATE=180;   // 09:50 Uhr (Sekunden ab 07:50), 45 Minuten; man kommt 3 Minuten zu spät
// Aufgabenpool Klasse 9 Realschule. a = richtige Lösung, f = falsche Lösungen. Nur Zeichen aus Latin-1 (² ³ · ×), Minus als „-“.
const MATHE_AUFGABEN=[
  {t:'PROZENTE',q:'Wie viel sind 20 % von 80 €?',a:'16 €',f:['20 €','4 €','60 €']},
  {t:'PROZENTE',q:'Ein Pulli kostet 40 €. Er wird um 25 % reduziert. Neuer Preis?',a:'30 €',f:['15 €','35 €','10 €']},
  {t:'PROZENTE',q:'Wie viel sind 15 % von 200?',a:'30',f:['15','20','35']},
  {t:'PROZENTE',q:'Wie viel Prozent sind 9 von 36?',a:'25 %',f:['9 %','36 %','40 %']},
  {t:'PROZENTE',q:'Wie viel sind 7 % von 300?',a:'21',f:['7','210','30']},
  {t:'ZINSEN',q:'500 € werden mit 2 % verzinst. Zinsen nach einem Jahr?',a:'10 €',f:['2 €','20 €','100 €']},
  {t:'BRÜCHE',q:'1/2 + 1/4 = ?',a:'3/4',f:['2/6','1/6','2/4']},
  {t:'BRÜCHE',q:'2/3 · 3/4 = ?',a:'1/2',f:['6/7','5/7','8/9']},
  {t:'BRÜCHE',q:'3/5 - 1/10 = ?',a:'1/2',f:['2/5','1/5','3/10']},
  {t:'BRÜCHE',q:'3/4 : 1/2 = ?',a:'3/2',f:['3/8','1/2','2/3']},
  {t:'BRÜCHE',q:'Schreibe 0,25 als Bruch.',a:'1/4',f:['1/25','2/5','25/10']},
  {t:'GLEICHUNGEN',q:'3x + 5 = 20. Wie groß ist x?',a:'5',f:['3','8','15']},
  {t:'GLEICHUNGEN',q:'2x - 7 = 9. Wie groß ist x?',a:'8',f:['1','2','16']},
  {t:'GLEICHUNGEN',q:'5 · (x - 2) = 15. Wie groß ist x?',a:'5',f:['3','1','7']},
  {t:'GLEICHUNGEN',q:'x : 4 = 6. Wie groß ist x?',a:'24',f:['10','2','1,5']},
  {t:'GLEICHUNGEN',q:'4x + 3 = 2x + 11. Wie groß ist x?',a:'4',f:['7','2','3']},
  {t:'PYTHAGORAS',q:'Rechtwinkliges Dreieck: a = 3, b = 4. Wie lang ist c?',a:'5',f:['7','6','12']},
  {t:'PYTHAGORAS',q:'Rechtwinkliges Dreieck: a = 6, b = 8. Wie lang ist c?',a:'10',f:['14','12','48']},
  {t:'VOLUMEN',q:'Ein Quader ist 2 cm × 3 cm × 4 cm groß. Volumen?',a:'24 cm³',f:['9 cm³','12 cm³','52 cm³']},
  {t:'FLÄCHEN',q:'Ein Rechteck ist 7 m lang und 5 m breit. Fläche?',a:'35 m²',f:['24 m²','12 m²','70 m²']},
  {t:'TERME',q:'(a + b)² = ?',a:'a²+2ab+b²',f:['a²+b²','a²+ab+b²','2a+2b']},
  {t:'TERME',q:'(x - 3)² = ?',a:'x²-6x+9',f:['x²-9','x²+9','x²-3x+9']},
  {t:'TERME',q:'(x + 2) · (x - 2) = ?',a:'x²-4',f:['x²+4','x²-4x+4','2x-4']},
  {t:'POTENZEN',q:'2³ = ?',a:'8',f:['6','9','5']},
  {t:'POTENZEN',q:'3² + 4² = ?',a:'25',f:['49','14','7']},
  {t:'FUNKTIONEN',q:'y = 2x + 1. Wie groß ist y für x = 3?',a:'7',f:['6','9','5']},
  {t:'STATISTIK',q:'Mittelwert von 2, 4 und 9?',a:'5',f:['4','15','6']},
];
// 12 Aufgaben ziehen, möglichst aus verschiedenen Themen (reihum aus gemischten Themengruppen)
function mathePick(n){const by={};for(const a of Phaser.Utils.Array.Shuffle(MATHE_AUFGABEN.slice()))(by[a.t]=by[a.t]||[]).push(a);
  const groups=Phaser.Utils.Array.Shuffle(Object.values(by)),out=[];while(out.length<n&&groups.some(g=>g.length))for(const g of groups)if(g.length&&out.length<n)out.push(g.shift());
  return Phaser.Utils.Array.Shuffle(out)}
const MATHE_LANES=[60,148,236,324];

function makeTextures7(sc){
  canv(sc,'matheraum',GW,GH,c=>{const R=rng(55);
    c.fillStyle='#e6e0d2';c.fillRect(0,0,GW,176);c.fillStyle='#d6cfbf';c.fillRect(0,0,GW,6);c.fillStyle='#9a8a70';c.fillRect(0,172,GW,4);
    // Fenster links und rechts mit Schnee
    for(const x0 of[4,340]){c.fillStyle='#f4f4f4';c.fillRect(x0,30,40,92);c.fillStyle='#bfe0f5';c.fillRect(x0+3,33,16,86);c.fillRect(x0+21,33,16,86);c.fillStyle='#f4f8ff';for(let i=0;i<22;i++)c.fillRect(x0+4+Math.floor(R()*33),34+Math.floor(R()*84),1,1);c.fillStyle='#f4f8ff';c.fillRect(x0+3,112,34,7)}
    // Tafel
    c.fillStyle='#7a5230';c.fillRect(56,12,272,58);c.fillStyle='#2f5a3f';c.fillRect(60,16,264,50);c.fillStyle='#3a6a4c';for(let i=0;i<14;i++)c.fillRect(62+Math.floor(R()*250),18+Math.floor(R()*44),10+Math.floor(R()*20),1);
    c.fillStyle='#9a6a40';c.fillRect(60,66,264,3);c.fillStyle='#f4f4f4';c.fillRect(90,65,6,2);c.fillStyle='#ffd23f';c.fillRect(100,65,5,2);
    mt(c,'MATHEARBEIT 9A',66,20,'#cfe3d4');
    // Uhr über dem rechten Fenster
    c.fillStyle='#f4f4f4';c.beginPath();c.arc(360,18,9,0,7);c.fill();c.strokeStyle='#1d1a17';c.lineWidth=1;c.beginPath();c.arc(360,18,9,0,7);c.stroke();c.beginPath();c.moveTo(360,18);c.lineTo(360,12);c.moveTo(360,18);c.lineTo(364,20);c.stroke();
    // zwei Reihen Tische mit Mitschülern (von hinten), gedämpfte Farben
    const hair=['#5a4030','#1d1a17','#c98a4a','#7a2a1a','#d8b060','#3a2a20'],shirt=['#7d8fb0','#b07d7d','#7db08f','#b0a07d','#9a7db0','#7da8b0'];
    for(const[y,w,step,off]of[[124,40,62,52],[148,48,74,40]]){for(let x=off,i=0;x<GW-40;x+=step,i++){const k=(i+y)%6;
      c.fillStyle=shirt[k];c.fillRect(x+w/2-7,y-10,14,12);c.fillStyle=hair[(k+2)%6];c.fillRect(x+w/2-5,y-19,10,9);c.fillStyle='#e8c8a8';c.fillRect(x+w/2-5,y-12,1,3);c.fillRect(x+w/2+4,y-12,1,3);
      c.fillStyle='#c49a6c';c.fillRect(x,y,w,6);c.fillStyle='#a87d50';c.fillRect(x,y+6,w,2);c.fillStyle='#7a828c';c.fillRect(x+3,y+8,2,10);c.fillRect(x+w-5,y+8,2,10)}}
    // Boden (Linoleum) und Gang vorne
    c.fillStyle='#b98f5e';c.fillRect(0,176,GW,40);c.fillStyle='#a87d50';for(let x=0;x<GW;x+=24)c.fillRect(x,176,1,40);c.fillStyle='#c9a070';c.fillRect(0,176,GW,1);
  });
  const AP={h:'#b8b8c0',H:'#8a8a94',s:'#f2c6a0',g:'#1d1a17',w:'#cfe8ff',c:'#8a4f7a',b:'#f4f4f4',p:'#3a3f48',k:'#1d1a17',y:'#ffd23f',l:'#c49a6c',W:'#fffbe8'};
  const top=['....HhhH....','...hhhhhh...','..hhhhhhhh..','..hhssssshh.','..hgwwgwwgs.','..hgwwgwwgss','..hssssssss.','...ssskss...','....ssss....'];
  const body=['...cbbbbc...','..cccbbccc..','.ccccbbcccc.','.cc.cbbcycc.','.cc.cccc.cc.','.ss.cccc.ss.','....cccc....','....pppp....'];
  pix(sc,'aufs1',[...top,...body,'....pp.pp...','....pp.pp...','....pp.pp...','...kkk.kkk..'],AP);
  pix(sc,'aufs2',[...top,...body,'...pp...pp..','..pp.....pp.','..pp.....pp.','.kkk.....kkk'],AP);
  pix(sc,'aufsR',['............','....HhhH....','...hhhhhh...','..hhhhhhhh..','..hhhhhhhh..','..hgwwgwwgh.','..hssssssss.','...sssssss..','....ssss....','...cbbbbc...','..cllllllc..','.cclWWWWlcc.','.cclWkkWlcc.','.sslWWWWlss.','....llll....','....pppp....','....pp.pp...','....pp.pp...','....pp.pp...','...kkk.kkk..'],AP);
  pix(sc,'haken',['.......g','......gg','g....gg.','gg..gg..','.gggg...','..gg....'],{g:'#3fd16b'});
  pix(sc,'spickI',['wwwwwww','wkkkkww','wwwwwww','wkkkwww','wwwwwww','wkkkkkw','wwwwwww','wkkwwww','wwwwwww'],{w:'#fffbe8',k:'#2f6fd6'});
}

class Mathe extends Phaser.Scene{
  constructor(){super('mathe')}
  create(){
    const S=this;window.__zsPaused=false;S.paused=false;S.dialog=null;S.dbox=null;S.typeEv=null;S.running=false;
    const k4=S.registry.get('k4')||{parts:0};S.jokers=Math.max(0,Math.min(PSPOTS.length,k4.parts|0));
    S.tasks=mathePick(MATHE_N);S.ti=-1;S.right=0;S.wrong=0;S.used=0;S.caughtN=0;S.taskPts=0;S.cd=0;S.prevA=false;S.prevB=false;S.prog=0;S.locked=true;S.gsec=MATHE_START+MATHE_LATE;
    S.add.image(0,0,'matheraum').setOrigin(0);
    S.tQ=S.add.text(GW/2,45,'',{fontFamily:F,fontSize:'8px',color:'#f4f4f4',align:'center',lineSpacing:4,wordWrap:{width:244}}).setOrigin(.5).setDepth(5);
    S.tTopic=S.add.text(320,20,'',{fontFamily:F,fontSize:'8px',color:'#ffd23f'}).setOrigin(1,0).setDepth(5);
    S.bubbles=[];S.shots=[];S.cone=S.add.graphics().setDepth(7);
    S.au={x:300,dir:-1,state:'walk',tx:120,t:0,nd:-1,spr:S.add.image(300,198,'aufs1').setOrigin(.5,1).setDepth(8),
      warn:S.add.text(0,0,'!',{fontFamily:F,fontSize:'10px',color:'#ffd23f',stroke:'#1d1a17',strokeThickness:3}).setOrigin(.5,1).setDepth(20).setVisible(false),
      say:S.add.text(0,0,'',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:2,y:2}}).setOrigin(.5,1).setDepth(20).setVisible(false)};
    S.pl={x:GW/2,spr:S.add.image(GW/2,208,'p_idle').setOrigin(.5,1).setDepth(10)};
    S.paper=S.add.image(0,0,'spickI').setScale(2).setDepth(12).setVisible(false);
    // Anzeige oben
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setScrollFactor(0).setDepth(50);
    S.hud=S.add.graphics().setDepth(49);S.hud.fillStyle(0x1d1a17,.9).fillRect(0,0,GW,14);
    S.tA=T(6,4,'',6,'#ffd23f');S.tR=T(84,4,'',6);S.iJ=S.add.image(144,2,'spickI').setOrigin(0).setDepth(50);S.tJ=T(154,4,'',6);
    S.btnM=T(GW/2-14,4,'♪',8);S.btnP=T(GW/2+4,4,'II',8);
    S.tTime=T(GW-6,3,'',7).setOrigin(1,0);S.tEnd=T(GW-66,5,'ABGABE 10:35',5,'#ffd23f').setOrigin(1,0);
    S.tMsg=T(GW/2,104,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4).setDepth(60);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(80);
    S.makeInput();
    S.events.once('shutdown',()=>clearInterval(songTimer));
    play('mathe');
    const n=S.jokers,B=S.touch?'B':'X',A=S.touch?'A':'die Leertaste';
    S.startDialog([['','KAPITEL 5: DIE MATHEARBEIT'],['','09:53 Uhr. Drei Minuten zu spät – die Blätter liegen schon auf den Tischen.'],['MATHE-AUFSICHT','Handys aus, Taschen zu. Du hast jetzt nur noch 42 Minuten. Und ich sehe ALLES.'],
      ['DU',n>0?`${n} Spickzettel-Teile in der Tasche. Aber nur raus damit, wenn sie nicht hinguckt …`:'Kein Spickzettel. Na super. Dann eben selbst rechnen …'],
      ['',`Die Lösungen fallen von der Tafel. Schieß mit ${B} ein Häkchen auf die richtige Antwort.`],['','Aber Vorsicht: Wie in jeder Arbeit zählt nur dein erstes Kreuz. Falsch ist falsch!'],
      ['',`Mit ${A} holst du einen Spickzettel raus: Die richtige Lösung leuchtet golden.`],['','Aber nur außerhalb des gelben Blickfelds! Ein „!“ zeigt, wenn sich die Aufsicht umdreht.'],
      ['',`${MATHE_N} Aufgaben. Mindestens ${MATHE_NOTEN[3]} richtige (die Hälfte) brauchst du für eine 4. Sonst schreibst du die Arbeit nochmal.`]],()=>{S.running=true;play('mathe');S.nextTask()});
  }
  msg(s,ms=1100){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  say(s,ms=1400){const a=this.au;a.say.setText(s).setVisible(true);if(a.sayEv)a.sayEv.remove();a.sayEv=this.time.delayedCall(ms,()=>a.say.setVisible(false))}
  bubbleDraw(b,fill,line){b.g.clear().fillStyle(fill).fillRoundedRect(-b.w/2,-8,b.w,16,4).lineStyle(2,line).strokeRoundedRect(-b.w/2,-8,b.w,16,4)}
  nextTask(){
    const S=this;for(const b of S.bubbles)b.c.destroy();S.bubbles=[];
    S.ti++;if(S.ti>=S.tasks.length){S.endExam();return}
    const t=S.tasks[S.ti];S.tQ.setText(t.q);S.tTopic.setText(t.t);S.prog=0;S.dur=Math.max(8,12-S.ti*.35);S.tries=0;S.jokerOn=false;S.locked=false;
    const opts=Phaser.Utils.Array.Shuffle([{s:t.a,ok:true},...t.f.map(s=>({s,ok:false}))]);
    S.bubbles=opts.map((o,i)=>{const tx=S.add.text(0,0,o.s,{fontFamily:F,fontSize:'8px',color:'#1d1a17'}).setOrigin(.5);const w=Math.max(40,tx.width+12),g=S.add.graphics();
      const b={...o,x:MATHE_LANES[i],y:76,w,g,tx,alive:true,c:S.add.container(MATHE_LANES[i],76,[g,tx]).setDepth(6)};S.bubbleDraw(b,0xffffff,0x1d1a17);return b});
    snd(523,.08,'square',.04);snd(659,.08,'square',.04,0,.08);
  }
  hit(b){
    const S=this;if(S.locked||!b.alive)return;
    // Wie in einer echten Arbeit: Das erste Kreuz zählt. Falsch ist falsch, die Aufgabe ist dann vorbei.
    if(b.ok){S.locked=true;const pts=100;S.right++;S.taskPts+=pts;S.bubbleDraw(b,0x9be8b0,0x1f7a3a);S.msg('RICHTIG! +'+pts,800);[659,784,1047].forEach((f,i)=>snd(f,.1,'square',.05,0,i*.07));
      for(const o of S.bubbles)if(o!==b)S.tweens.add({targets:o.c,alpha:0,duration:300});S.time.delayedCall(900,()=>S.nextTask())}
    else{S.locked=true;S.tries++;S.wrong++;b.alive=false;S.bubbleDraw(b,0xff9a8a,0xb0302a);const ok=S.bubbles.find(o=>o.ok);if(ok)S.bubbleDraw(ok,0x9be8b0,0x1f7a3a);
      S.msg('FALSCH! DAS KREUZ ZÄHLT.',1100);snd(140,.25,'sawtooth',.06,-40);S.cameras.main.shake(120,.006);
      for(const o of S.bubbles)if(o!==b&&!o.ok)S.tweens.add({targets:o.c,alpha:0,duration:300});S.time.delayedCall(1300,()=>S.nextTask())}
  }
  missed(){
    const S=this;S.locked=true;const b=S.bubbles.find(o=>o.ok);if(b)S.bubbleDraw(b,0x9be8b0,0x1f7a3a);S.msg('ZU LANGSAM!',1100);snd(220,.3,'square',.05,-80);
    S.time.delayedCall(1300,()=>S.nextTask())}
  seen(){const a=this.au,dx=this.pl.x-a.x;return a.state!=='read'&&dx*a.dir>-4&&Math.abs(dx)<140}
  useJoker(){
    const S=this;if(S.locked||S.jokerOn)return;
    if(S.jokers<=0){S.msg('KEIN SPICKZETTEL!',800);snd(200,.1,'square',.04);return}
    S.paper.setVisible(true).setPosition(S.pl.x+10,186);S.time.delayedCall(700,()=>S.paper.setVisible(false));
    if(S.seen()){S.jokers--;S.caughtN++;S.say('SPICKZETTEL HER!');S.msg('ERWISCHT! SPICKZETTEL WEG.',1400);S.cameras.main.shake(200,.01);snd(1400,.15,'square',.06);snd(1400,.15,'square',.06,0,.2);return}
    S.jokers--;S.used++;S.jokerOn=true;const b=S.bubbles.find(o=>o.ok);if(b){S.bubbleDraw(b,0xffe680,0xc48a00);S.tweens.add({targets:b.c,scale:1.12,duration:250,yoyo:true,repeat:3})}
    S.msg('SPICKZETTEL: DIE GOLDENE IST RICHTIG!',1200);snd(880,.08,'square',.04);snd(1175,.12,'square',.04,0,.08);
  }
  // Mathe-Aufsicht: läuft, bleibt stehen, korrigiert (schaut weg); jede Drehung und jedes Aufschauen wird mit „!“ angekündigt
  moveAufsicht(dt){
    const S=this,a=S.au;a.t-=dt;
    const plan=()=>{let tx;do{tx=30+Math.random()*324}while(Math.abs(tx-a.x)<60);a.tx=tx;a.nd=Math.sign(tx-a.x);if(a.nd!==a.dir||a.state==='read'){a.state='warn';a.t=.75}else a.state='walk'};
    if(a.state==='walk'){const d=a.tx-a.x;if(Math.abs(d)<2){if(Math.random()<.35){a.state='read';a.t=2.5+Math.random()*1.5}else{a.state='stand';a.t=.9+Math.random()*.9}}else a.x+=Math.sign(d)*Math.min(Math.abs(d),30*dt)}
    else if(a.t<=0){if(a.state==='warn'){a.dir=a.nd;a.state='walk'}else plan()}
    a.spr.setPosition(Math.round(a.x),198).setFlipX(a.dir<0).setTexture(a.state==='read'?'aufsR':(a.state==='walk'&&Math.floor(S.time.now/220)%2?'aufs2':'aufs1'));
    a.warn.setVisible(a.state==='warn'&&Math.floor(S.time.now/120)%2===0).setPosition(a.x,172);a.say.setPosition(Math.round(Phaser.Math.Clamp(a.x,a.say.width/2+2,GW-a.say.width/2-2)),170);
  }
  drawCone(){
    const S=this,a=S.au,g=S.cone;g.clear();if(a.state==='read'||!S.running)return;
    const ey=186,L=140,x2=a.x+a.dir*L;g.fillStyle(0xffd23f,a.state==='warn'?.32:.22).fillTriangle(a.x,ey,x2,176,x2,214);
  }
  endExam(){
    const S=this;S.running=false;S.locked=true;S.gsec=MATHE_START+MATHE_SPAN;S.tTime.setText(fmt(S.gsec));S.tQ.setText('');S.tTopic.setText('');S.cone.clear();play(null);
    const r=S.right,note=r>=MATHE_NOTEN[0]?1:r>=MATHE_NOTEN[1]?2:r>=MATHE_NOTEN[2]?3:r>=MATHE_NOTEN[3]?4:5;
    if(note===5){S.startDialog([['MATHE-AUFSICHT','Stifte weg! Die 45 Minuten sind um.'],['MATHE-AUFSICHT',`Nur ${r} von ${MATHE_N} richtig. Das ist leider eine 5.`],['','Kapitel 5 nochmal! Die Aufgaben kommen in neuer Reihenfolge.']],()=>S.scene.restart());return}
    const word=['','sehr gut','gut','befriedigend','ausreichend'][note];
    S.startDialog([['MATHE-AUFSICHT','Stifte weg! Die 45 Minuten sind um.'],['MATHE-AUFSICHT',`${r} von ${MATHE_N} richtig. Das ist eine ${note}, ${word}.`],
      ['DU',S.used>0?'Puh. Gut, dass auf dem Spickzettel kein Fehler war.':'Und das ganz ohne Spickzettel!']],()=>{
      const pts=Math.max(0,S.taskPts+(5-note)*200-S.caughtN*50);addScore(S,5,pts);S.registry.set('k5',{right:r,note});
      S.scene.start('end',{ch:5,pts,arrival:MATHE_START+MATHE_SPAN,right:r,note,used:S.used,caught:S.caughtN,wrong:S.wrong})});
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000,inp=S.readInput();
    S.tA.setText(`AUFGABE ${Math.max(1,Math.min(MATHE_N,S.ti+1))}/${MATHE_N}`);S.tR.setText(`RICHTIG ${S.right}`);S.tJ.setText('×'+S.jokers);S.iJ.setAlpha(S.jokers?1:.3);S.tTime.setText(fmt(S.gsec));
    S.drawCone();
    if(S.dialog||S.paused||!S.running)return;
    // Spielfigur
    const vx=(inp.r?1:0)-(inp.l?1:0);S.pl.x=Phaser.Math.Clamp(S.pl.x+vx*110*dt,12,372);
    S.cd=Math.max(0,S.cd-dt);const shooting=S.cd>.15;
    S.pl.spr.setPosition(Math.round(S.pl.x),208).setTexture(shooting?'p_throw':vx?(Math.floor(time/120)%2?'p_r1':'p_r2'):'p_idle');if(vx)S.pl.spr.setFlipX(vx<0);
    if(inp.b&&!S.prevB&&S.cd<=0){S.cd=.28;S.shots.push({x:S.pl.x,y:184,spr:S.add.image(S.pl.x,184,'haken').setScale(2).setDepth(9)});snd(900,.05,'square',.03,300)}S.prevB=inp.b;
    if(inp.a&&!S.prevA)S.useJoker();S.prevA=inp.a;
    S.moveAufsicht(dt);
    // Aufgabe: Blasen fallen
    if(!S.locked){S.prog+=dt/S.dur*(S.jokerOn?.6:1);if(S.prog>=1){S.prog=1;S.missed()}}
    for(const b of S.bubbles)if(b.alive){b.y=76+S.prog*92;b.c.y=b.y}
    S.gsec=MATHE_START+MATHE_LATE+Math.min(MATHE_N,S.ti+Math.min(1,S.prog))*(MATHE_SPAN-MATHE_LATE)/MATHE_N;
    // Häkchen fliegen
    for(const s of S.shots){s.y-=280*dt;s.spr.setPosition(s.x,s.y);
      for(const b of S.bubbles)if(b.alive&&!S.locked&&Math.abs(s.x-b.x)<b.w/2+3&&Math.abs(s.y-b.y)<10){s.dead=true;S.hit(b);break}
      if(s.y<70)s.dead=true}
    S.shots=S.shots.filter(s=>{if(s.dead)s.spr.destroy();return!s.dead});
  }
}
for(const m of['makeInput','readInput','toggleMusic','setPause','startDialog','showLine','advance'])Mathe.prototype[m]=Level.prototype[m];
