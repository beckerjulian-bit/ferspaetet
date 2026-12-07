// Zu spät! – Kapitel 7: Sportunterricht
// Szene `Sport` in der Turnhalle (nach Foto: Fensterband links, Backsteinwand mit Korb, Sprossenwand, blaue Matte,
// Kletterstangen, bunte Linien auf dem Hallenboden). Herr Agil (erfundene Figur) leitet die Stunde. Drei Phasen:
// 1. Trainer-Spots: in den leuchtenden Spot laufen, B halten (Kraft), im grünen Bereich loslassen = Wurf.
//    Grün (Wächter) läuft immer wieder in den Spot und drückt einen hinaus. Gelb (Springer) springt hoch, wenn man
//    in seiner Nähe wirft, und fängt den Ball dann ab. Jeder Sprung wird mit „!“ angekündigt.
// 2. Dribbeltricks in Nahaufnahme: Tasten fallen auf einer Bahn zur Linie, ein Patzer pro Trick ist erlaubt.
//    Danach führt die Figur den Trick vor (Showoff), der Verteidiger rutscht weg.
// 3. Freiwürfe: Richtung stoppen, dann Kraft stoppen. Mindestens 2 von 3, sonst drei neue.

// ================= KAPITEL 7: SPORTUNTERRICHT =================
SONGS.sport={ms:120,mel:[523,0,523,659,0,784,0,659,698,0,698,880,0,698,0,587,523,0,523,659,0,784,0,1047,988,0,784,0,659,0,0,0],bas:[131,131,175,175,196,196,131,131]};
const SP_START=13800,SP_SPAN=2700;   // 11:40 Uhr, 45 Minuten
const SFL=192,SRX=342,SRY=84,SFM=183; // Hallenboden (Füße), Mitte des Korbrings, Feldmitte in der Tiefe
const SP_HW=14;                      // halbe Breite eines Spots
const SP_FT=SRX-80+Math.round((SFL-SFM)*.35);   // Freiwurflinie auf Fußhöhe
const SP_SPOTS=[{n:'FREIWURFLINIE',x:SP_FT},{n:'KORBLEGER',x:310},{n:'DREIERLINIE',x:190},{n:'FLÜGEL',x:228},{n:'MITTELLINIE',x:107}];
// Tasten: l = ◀, r = ▶, a = A, b = B. Immer genau ein Trick nach dem anderen.
const SP_TRICKS=[{n:'CROSSOVER',keys:'lrlr'},{n:'DURCH DIE BEINE',keys:'larar'},{n:'HINTERM RÜCKEN',keys:'lbrblr'},
  {n:'AUF DEM FINGER DREHEN',keys:'aabbab'},{n:'ANKLE BREAKER',keys:'larbrblr'}];
const SP_SYM={l:'◀',r:'▶',a:'A',b:'B'},SP_COL={l:0x2f6fd6,r:0x2f6fd6,a:0x3fa66b,b:0xd9473b};
const SP_PRAISE=['SWEET!','NICE!','GOOD ONE!','SICK MOVE!','SMOOTH!'];
const SLX=326,SLY=150,SL_WIN=24,SL_GAP=64,SL_SPEED=52;  // Notenbahn: Ziellinie, Trefferfenster ±24 px, Abstand, px pro Sekunde
const spTri=x=>{const u=((x%2)+2)%2;return u<1?u:2-u};
// Benötigte Kraft (0…1) und Breite des grünen Bereichs je nach Abstand zum Korb
const spTarget=x=>Phaser.Math.Clamp(.3+(SRX-x)/300,.3,.88);
const spWidth=x=>Math.max(.2,.3-(SRX-x)/1200);
// Lob, vom Gerät eingesprochen (nur bei Ton an; fällt still weg, wenn der Browser keine Sprachausgabe hat)
function spSay(s){try{if(!music||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(s.replace(/!/g,'').toLowerCase());u.lang='en-US';u.pitch=1.15;u.rate=1.1;speechSynthesis.speak(u)}catch(e){}}

function makeTexturesSport(sc){
  // ---------- Turnhalle (Seitenansicht) ----------
  canv(sc,'halle',GW,GH,c=>{const R=rng(77);
    c.fillStyle='#4f5358';c.fillRect(0,0,GW,6);c.fillStyle='#777c82';c.fillRect(0,6,GW,2);
    // Fensterband links, draußen Altbauten mit roten Dächern
    c.fillStyle='#dfe7ec';c.fillRect(0,8,120,86);
    c.fillStyle='#b5473a';for(const[x,y,w]of[[0,34,30],[30,40,34],[64,30,30],[94,38,26]])c.fillRect(x,y,w,8);
    c.fillStyle='#ece7de';for(const[x,y,w]of[[0,42,30],[30,48,34],[64,38,30],[94,46,26]])c.fillRect(x,y,w,94-y);
    c.fillStyle='#8a929c';for(let x=3;x<118;x+=8)for(let y=46;y<90;y+=10)if(R()<.8)c.fillRect(x,y+((x/8|0)%2)*2,3,4);
    c.fillStyle='#6b7075';for(let x=0;x<120;x+=14)c.fillRect(x,8,2,86);for(const y of[8,30,52,74,92])c.fillRect(0,y,120,2);
    c.fillStyle='#b5772f';c.fillRect(54,8,6,86);c.fillRect(114,8,8,96);c.fillStyle='#8f5a22';c.fillRect(59,8,1,86);c.fillRect(121,8,1,96);
    // Backsteinwand
    c.fillStyle='#c4703c';c.fillRect(122,8,262,96);
    const br=['#c4703c','#cf7c45','#b96836','#d38a55','#c97640'];
    for(let y=8,row=0;y<104;y+=4,row++){for(let x=122-(row%2)*6;x<GW;x+=12){c.fillStyle=br[Math.floor(R()*br.length)];c.fillRect(Math.max(122,x),y,11,3)}c.fillStyle='#a85d31';c.fillRect(122,y+3,262,1)}
    // Prallschutz (olivgrau), unter den Fenstern etwas höher
    c.fillStyle='#9ca28c';c.fillRect(0,94,122,56);c.fillRect(122,104,262,46);c.fillStyle='#b1b6a2';c.fillRect(0,94,122,1);c.fillRect(122,104,262,1);
    c.fillStyle='#8e947f';for(let x=24;x<GW;x+=48)c.fillRect(x,x<122?95:105,1,x<122?55:45);
    // Sprossenwand aus Holz
    c.fillStyle='#7a4a1e';c.fillRect(126,22,52,2);
    for(const x of[128,140,152,164,175]){c.fillStyle='#b97a3a';c.fillRect(x,24,3,126);c.fillStyle='#8f5a22';c.fillRect(x+2,24,1,126)}
    c.fillStyle='#d09050';for(let y=30;y<150;y+=7)c.fillRect(131,y,44,1);
    // blaue Weichbodenmatte, hochkant
    c.fillStyle='#2b62c9';c.fillRect(124,112,56,38);c.fillStyle='#3a74dc';c.fillRect(124,112,56,2);c.fillStyle='#1f4a9a';c.fillRect(124,146,56,4);c.fillRect(178,112,2,38);
    c.fillStyle='#7fc0ff';c.fillRect(124,127,56,1);
    // Kletterstangen rechts
    c.fillStyle='#8a3a2a';c.fillRect(352,8,32,3);c.fillStyle='#c3c7cb';for(const x of[358,367,376])c.fillRect(x,11,1,93);
    // Holzwand mit blauem Absperrband
    c.fillStyle='#c79a5c';c.fillRect(340,104,44,46);c.fillStyle='#b58a4e';for(let x=343;x<GW;x+=11)c.fillRect(x,104,1,46);
    c.fillStyle='#2f9ad6';for(let x=336;x<GW;x++)c.fillRect(x,118+Math.round(7*Math.sin(Math.PI*(x-336)/48)),1,2);
    // Hallenboden, hellgrau mit bunten Linien
    c.fillStyle='#e2e3df';c.fillRect(0,150,GW,66);c.fillStyle='#6b7075';c.fillRect(0,150,GW,1);
    c.fillStyle='#d7d9d4';for(let y=154;y<GH;y+=8)c.fillRect(0,y,GW,1);
    c.fillStyle='#e9eae7';for(let i=0;i<30;i++)c.fillRect(Math.floor(R()*GW),156+Math.floor(R()*56),8+Math.floor(R()*14),1);
    // Spielfeld in Seitenansicht: Korb an der rechten Stirnwand. Linien quer zur Halle laufen schräg (Perspektive),
    // Linien längs der Halle waagerecht. Mitte des Felds in der Tiefe: y = SFM; der Korb steht über (SRX, SFM).
    const SL=.35,ln=(x0,y0,y1,col,w=1,dash)=>{c.fillStyle=col;for(let y=y0;y<=y1;y++){if(dash&&Math.floor(y/3)%2)continue;c.fillRect(Math.round(x0+(y-SFM)*SL),y,w,1)}};
    const ell=(cx,cy,rx,ry,col,from,to,dash)=>{c.fillStyle=col;for(let a=from;a<=to;a+=.4){if(dash&&Math.floor(a/10)%2)continue;const y=cy+ry*Math.sin(a*Math.PI/180);if(y<151||y>215)continue;c.fillRect(Math.round(cx+rx*Math.cos(a*Math.PI/180)+(y-SFM)*SL),Math.round(y),1,1)}};
    c.fillStyle='#3a7fd0';c.fillRect(0,157,GW,1);c.fillStyle='#2a2f35';c.fillRect(0,155,GW,1);c.fillRect(0,211,GW,1);c.fillStyle='#4fa04a';c.fillRect(0,204,GW,1);
    ln(SRX+20,151,215,'#2a2f35');                                   // Grundlinie unter dem Korb
    ln(SRX-80,SFM-11,SFM+11,'#e0642a');                             // Freiwurflinie
    c.fillStyle='#e0642a';for(const y of[SFM-11,SFM+11])for(let x=SRX-80;x<SRX+20;x++)c.fillRect(Math.round(x+(y-SFM)*SL),y,1,1);  // Zone
    ell(SRX-80,SFM,16,11,'#e0642a',90,270,false);ell(SRX-80,SFM,16,11,'#e0642a',-90,90,true);   // Freiwurfkreis
    ell(SRX,SFM,150,30,'#e0642a',90,270,false);                      // Dreierlinie
    ln(104,151,215,'#2a2f35');ell(104,SFM,26,12,'#2a2f35',0,360,false);   // Mittellinie mit Mittelkreis
    ln(40,151,215,'#4fa04a');ln(60,151,215,'#3a7fd0',1,true);         // Linien anderer Sportarten wie auf dem Foto
  });
  // Korb an der rechten Stirnwand, von der Seite gesehen: Brett hochkant, Haltearme zur Wand, Ring mit Netz am Brett
  canv(sc,'brett',32,42,c=>{c.fillStyle='#6b7075';c.fillRect(6,12,24,2);c.fillRect(6,30,24,2);for(let i=0;i<20;i++)c.fillRect(6+i,30-i,2,1);c.fillStyle='#4f5358';c.fillRect(29,4,3,36);
    c.fillStyle='#1d1a17';c.fillRect(0,0,6,42);c.fillStyle='#f4f4f4';c.fillRect(1,1,4,40);c.fillStyle='#c8372d';c.fillRect(1,38,4,2)});
  canv(sc,'netz',24,16,c=>{c.fillStyle='#e0642a';c.fillRect(0,0,24,2);c.fillStyle='#b84a1a';c.fillRect(0,1,24,1);
    c.fillStyle='#f4f4f4';for(let y=2;y<16;y++){const ins=Math.floor((y-2)/4);for(let x=ins;x<24-ins;x++)if((x+y)%3===0||(x-y+30)%3===0&&y%2)c.fillRect(x,y,1,1)}});
  // Bälle: klein für die Halle, groß mit drehender Naht für die Nahaufnahme
  pix(sc,'sball',['.oooo.','oOoooo','ooOooo','oooOoo','ooooOo','.oooo.'],{o:'#e0702a',O:'#5a2a10'});
  for(let f=0;f<4;f++)canv(sc,'bb'+f,12,12,c=>{const off=[-3,-1,1,3][f];
    for(let y=0;y<12;y++)for(let x=0;x<12;x++){const dx=x-5.5,dy=y-5.5;if(dx*dx+dy*dy>31)continue;c.fillStyle=dx+dy>4?'#b8561c':dx+dy<-5?'#f08a3c':'#e0702a';c.fillRect(x,y,1,1)}
    c.fillStyle='#4a2008';c.fillRect(1,5,10,1);
    for(let y=1;y<11;y++){const dy=(y-5.5)/5.5;const x=Math.round(5.5+off*Math.sqrt(Math.max(0,1-dy*dy)));c.fillRect(x,y,1,1)}});
  // Herr Agil: kurze blonde Haare, rotes Stirnband, blauer Trainingsanzug mit weißem Streifen, Pfeife
  const AP={H:'#e0c060',r:'#d9473b',s:'#f2c6a0',k:'#1d1a17',m:'#b5473a',o:'#5a1a1a',b:'#2a5fb0',B:'#1f4a8a',w:'#f4f4f4',g:'#c3c7cb',W:'#f4f4f4'};
  const ahead=['....HHHHH.....','...HHHHHHH....','...rrrrrrr....','...ssssss.....','...sssskss....','...ssssss.....'];
  const abody=['....ssss......','...bbwwbbb....','..bbbbbbbbb...','..bbbbbbbbs...','..bbbgbbbbs...','..bbbbbbbb....','..wwwwwwww....','..bbbbbbbb....',
    '...BBBBBB.....','...bw..wb.....','...bw..wb.....','...bw..wb.....','..WWW.WWW.....'];
  pix(sc,'agil1',[...ahead,'...sssmms.....','....ssss......',...abody.slice(1)],AP);
  pix(sc,'agil2',[...ahead,'...sssoos.....','....ssss......',...abody.slice(1)],AP);
  // Spielerfigur wie immer, nur mit hochgestrecktem Arm (Ball auf dem Finger) – und Verteidiger aus der Klasse
  const armUp=(cols)=>{const H=HEAD.map(r=>r.split('')),B=BODY.map(r=>r.split(''));
    for(const x of cols){H[0][x]='s';H[1][x]='s';for(let y=2;y<H.length;y++)H[y][x]='j';B[0][x]='j';if(x===11)B[0][10]='j'}B[2][9]='j';
    return[...H.map(r=>r.join('')),...B.map(r=>r.join(''))]};
  pix(sc,'p_up',[...armUp([11]),...LEGS.idle],PAL);
  const DP=[['d1',{h:'#5a3a20',j:'#3fbf5a',J:'#2e9447'}],['d2',{h:'#1d1a17',j:'#f2c230',J:'#c99a1a'}]];
  for(const[id,col]of DP){const P=Object.assign({},PAL,col,{w:col.h,b:col.j,n:col.j,p:'#1d1a17'});
    pix(sc,id+'_idle',[...HEAD,...BODY,...LEGS.idle],P);pix(sc,id+'_r1',[...HEAD,...BODY,...LEGS.r1],P);
    pix(sc,id+'_r2',[...HEAD,...BODY,...LEGS.r2],P);pix(sc,id+'_up',[...armUp([1,11]),...LEGS.jump],P)}
}

class Sport extends Phaser.Scene{
  constructor(){super('sport')}
  create(){
    const S=this;window.__zsPaused=false;window.__zsSport=S;S.paused=false;S.dialog=null;S.dbox=null;S.typeEv=null;
    S.phase=0;S.mode='intro';S.gsec=SP_START;S.tries=1;S.pts=0;S.lock=true;
    S.si=0;S.att=0;S.spotsFirst=0;S.pushed=0;S.caught=0;S.throws=0;S.ti=0;S.clean=0;S.ft=0;S.fh=0;S.notes=[];
    S.hasBall=true;S.fly=null;S.holdBy=null;S.charging=false;S.pt=0;S.stun=0;S.lastDir=0;S.runT=0;S.sqCd=0;S.anT=0;S.drib=0;S.throwT=0;S.prev={};
    S.add.image(0,0,'halle').setOrigin(0);
    S.add.image(SRX+12,SRY-36,'brett').setOrigin(0).setDepth(1);
    S.net=S.add.image(SRX,SRY-1,'netz').setOrigin(.5,0).setDepth(7);
    S.floorG=S.add.graphics().setDepth(2);
    S.agil=S.add.image(30,SFL,'agil1').setOrigin(.5,1).setScale(2).setDepth(3);
    S.p=S.add.image(70,SFL,'p_idle').setOrigin(.5,1).setScale(2).setDepth(5);
    S.ball=S.add.image(0,0,'sball').setScale(2).setDepth(6);
    S.defs=[{id:'d1',kind:'guard',x:330},{id:'d2',kind:'jump',x:300}].map(d=>Object.assign(d,{
      sp:S.add.image(d.x,SFL,d.id+'_idle').setOrigin(.5,1).setScale(2).setDepth(4),warn:0,air:0,cd:0,pcd:0,mode:'away',t:0,tx:d.x,an:0,
      ex:S.add.text(0,0,'!',{fontFamily:F,fontSize:'12px',color:'#ffd23f',stroke:'#1d1a17',strokeThickness:3}).setOrigin(.5,1).setDepth(30).setVisible(false)}));
    // Nahaufnahme für die Dribbeltricks
    S.dark=S.add.rectangle(0,0,GW,GH,0x10131f,.6).setOrigin(0).setDepth(20).setVisible(false);
    S.bigD=S.add.image(236,206,'d1_idle').setOrigin(.5,1).setScale(5).setDepth(21).setFlipX(true).setVisible(false);
    S.bigP=S.add.image(120,206,'p_idle').setOrigin(.5,1).setScale(5).setDepth(22).setVisible(false);
    S.bigB=S.add.image(0,0,'bb0').setScale(2).setDepth(23).setVisible(false);
    S.ui=S.add.graphics().setDepth(26);
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setDepth(50);
    S.hud=S.add.graphics().setDepth(49);
    S.tInfo=T(6,5,'',8,'#ffd23f');S.btnM=T(GW/2-14,5,'♪',8);S.btnP=T(GW/2+4,5,'II',8);S.tTime=T(GW-6,5,'',8).setOrigin(1,0);
    S.tMsg=T(GW/2,44,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4).setDepth(60);
    S.tBig=T(GW/2,74,'',16,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',6).setDepth(61).setAlpha(0);
    S.tTitle=T(GW/2,26,'',8,'#fff').setOrigin(.5,0).setStroke('#1d1a17',4).setDepth(60).setVisible(false);
    S.tSpot=S.add.text(0,SFL+5,'',{fontFamily:F,fontSize:'6px',color:'#1f4a9a'}).setOrigin(.5,0).setDepth(3);
    S.say=S.add.text(8,140,'',{fontFamily:F,fontSize:'7px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:3,y:3},lineSpacing:3,wordWrap:{width:150}}).setOrigin(0,1).setDepth(30).setVisible(false);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(80);
    S.makeInput();S.input.on('pointerdown',()=>S.warmSpeech());
    S.events.once('shutdown',()=>{clearInterval(songTimer);try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}});
    play('office');
    const dp=+(new URLSearchParams(location.search).get('phase'))||1;  // Test-Abkürzung: &phase=2 oder 3
    const key=S.touch?'B':'X';
    S.startDialog([['','KAPITEL 7: SPORTUNTERRICHT'],['','11:40 Uhr. Turnhalle. Es riecht nach Hallenboden und Deo.'],
      ['HERR AGIL','*PFIIIFF!* Moin zusammen! Heute: Basketball. Ich rufe eine Position, ihr werft von dort.'],
      ['HERR AGIL','Und zwei von euch verteidigen. Mal sehen, ob du dich freiläufst!'],
      ['','Lauf in den leuchtenden Spot. '+key+' halten lädt die Kraft. Im grünen Bereich loslassen!'],
      ['','GRÜN drückt dich aus dem Spot. Warte, bis er weggeht, dann rein!'],
      ['','GELB springt hoch, wenn du direkt neben ihm wirfst. Ein „!“ zeigt den Sprung an.']],()=>{play('sport');
      if(dp===2)S.startP2();else if(dp===3)S.startP3();else S.startSpot(0)});
  }
  warmSpeech(){if(this.spoke||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;this.spoke=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}
  toggleMusic(){music=!music;this.btnM.setAlpha(music?1:.35);if(!music)try{speechSynthesis.cancel()}catch(e){}}
  msg(s,ms=1000){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  talk(s,ms=1400){const S=this;S.say.setText(s).setVisible(true);S.talkT=ms/1000;if(S.sayEv)S.sayEv.remove();S.sayEv=S.time.delayedCall(ms,()=>S.say.setVisible(false))}
  praise(){const S=this,w=Phaser.Utils.Array.GetRandom(SP_PRAISE),t=S.tBig;
    t.setText(w).setAlpha(1).setScale(.3);S.tweens.killTweensOf(t);S.tweens.add({targets:t,scale:1,duration:260,ease:'Back.Out'});S.tweens.add({targets:t,alpha:0,delay:1100,duration:300});
    spSay(w);[784,988,1175].forEach((f,i)=>snd(f,.1,'square',.045,0,i*.08))}
  // ---------- Geräusche ----------
  bounce(v=.14){snd(175,.13,'triangle',v,-123);noise(.025,.025)}
  squeak(){if(this.sqCd>0)return;this.sqCd=.22;const f=1950+Math.random()*650;snd(f,.07,'square',.016,320);snd(f+180,.05,'sine',.02,-260,.05)}
  whistle(){snd(2800,.35,'square',.025,-80);snd(2650,.35,'sine',.03,60)}
  clock(dt){this.gsec=Math.min(SP_START+SP_SPAN-60,this.gsec+dt*7)}
  // ---------- Ballflug ----------
  flyTo(x1,y1,h,dur,cb){this.fly={x0:this.ball.x,y0:this.ball.y,x1,y1,h,dur,t:0,cb}}
  updFly(dt){const S=this,f=S.fly;if(!f)return;f.t+=dt;const u=Math.min(1,f.t/f.dur),X1=typeof f.x1==='function'?f.x1():f.x1;
    S.ball.setPosition(f.x0+(X1-f.x0)*u,f.y0+(f.y1-f.y0)*u-f.h*4*u*(1-u));if(u>=1){S.fly=null;if(f.cb)f.cb()}}
  passBack(delay=450){const S=this;S.time.delayedCall(delay,()=>{if(S.phase===2)return;S.bounce(.08);
    S.flyTo(()=>S.p.x+12,SFL-22,20,.5,()=>{S.hasBall=true;S.drib=.5;snd(330,.05,'square',.04)})})}
  // Wurf aus der Hand; ok = Treffer, sonst Art des Fehlwurfs
  throwBall(ok,kind){
    const S=this,x=S.p.x;S.hasBall=false;S.throws++;S.p.setTexture('p_throw').setFlipX(false);S.throwT=.3;snd(300,.08,'triangle',.06,200);
    S.ball.setPosition(x+8,SFL-40);
    if(ok){S.flyTo(SRX,SRY-2,48+(SRX-x)*.12,.85,()=>S.swish());return}
    if(kind==='air'){S.flyTo(x+(SRX-x)*.6,SFL-3,40,.8,()=>{S.bounce();S.missed('AIRBALL!')});return}
    if(kind==='kurz'||kind==='flach'){S.flyTo(SRX-11,SRY,kind==='flach'?16:40,.75,()=>S.rimOut(kind==='flach'?'ZU FLACH!':'ZU KURZ!'));return}
    if(kind==='steil'){S.flyTo(SRX-16,SRY-4,96,1,()=>S.rimOut('ZU STEIL!'));return}
    S.flyTo(SRX+9,SRY-16,60,.8,()=>S.rimOut('ZU WEIT!'));
  }
  swish(){const S=this;noise(.12,.03);S.flyTo(SRX,SRY+18,0,.2,()=>{S.tweens.add({targets:S.net,scaleY:1.3,duration:90,yoyo:true,repeat:1});
    S.flyTo(SRX-8,SFL-3,0,.35,()=>{S.bounce();S.scoreHit()})})}
  rimOut(m){const S=this;snd(520,.12,'square',.05,-60);noise(.05,.04);S.flyTo(SRX-42,SFL-3,26,.6,()=>{S.bounce();S.missed(m)})}
  missed(m){const S=this;S.msg(m,900);snd(160,.2,'sawtooth',.05,-50);
    if(S.phase===3){S.ftResult(false);return}
    S.talk(Phaser.Utils.Array.GetRandom(['NOCHMAL! RUHIG ATMEN.','FAST! KRAFT BEACHTEN.','GLEICH NOCHMAL!']),1300);S.passBack()}
  scoreHit(){const S=this;if(S.phase===3){S.ftResult(true);return}if(S.phase===1)S.spotHit()}
  // ---------- Phase 1: Trainer-Spots ----------
  startSpot(i){
    const S=this;S.phase=1;S.mode='p1';S.si=i;S.att=0;S.lock=false;const sp=SP_SPOTS[i];
    S.tSpot.setText(sp.n).setX(sp.x);S.whistle();S.talk(sp.n+'!',1800);
    for(const d of S.defs){d.warn=0;d.air=0;d.cd=1;if(d.kind==='guard'){d.mode='away';d.tx=S.awayX(sp);d.t=i===0?3:1.8}}
  }
  awayX(sp){const side=sp.x+90>326?-1:sp.x-90<40?1:(Math.random()<.5?-1:1);return Phaser.Math.Clamp(sp.x+side*(80+Math.random()*30),20,326)}
  spotHit(){
    const S=this;S.lock=true;const p=[100,60,40][Math.min(S.att,3)-1];S.pts+=p;if(S.att===1)S.spotsFirst++;S.praise();S.msg('KORB! +'+p,1000);
    S.passBack(300);
    S.time.delayedCall(1700,()=>{if(S.si+1<SP_SPOTS.length)S.startSpot(S.si+1);else S.p2Intro()});
  }
  pw(){return spTri(this.pt/1.2)}
  updP1(dt,st,pr,time){
    const S=this,sp=SP_SPOTS[S.si],inSpot=()=>Math.abs(S.p.x-sp.x)<=SP_HW;S.clock(dt);
    let vx=0;if(S.stun>0)S.stun-=dt;else if(!S.charging)vx=(st.r?1:0)-(st.l?1:0);
    if(S.throwT>0)S.throwT-=dt;
    if(vx){S.p.x=Phaser.Math.Clamp(S.p.x+vx*84*dt,14,326);S.p.setFlipX(vx<0);S.runT+=dt;S.anT+=dt;
      if(S.lastDir&&vx!==S.lastDir)S.squeak();S.lastDir=vx;S.p.setTexture(Math.floor(S.anT/.14)%2?'p_r1':'p_r2')}
    else{if(S.runT>.35)S.squeak();S.runT=0;S.lastDir=0;if(S.stun<=0&&S.throwT<=0){S.p.setTexture('p_idle').setFlipX(false)}}
    // Werfen: B halten (Kraft lädt), loslassen
    if(pr.b&&!S.lock){if(!S.hasBall);else if(!inSpot())S.msg('ERST IN DEN LEUCHTENDEN SPOT!',900);else if(S.stun<=0){S.charging=true;S.pt=0;snd(440,.05,'square',.03)}}
    if(S.charging){S.pt+=dt;if(!inSpot()||S.stun>0)S.charging=false;else if(!st.b){S.charging=false;S.att++;S.shootP1(S.pw())}}
    S.updDefs(dt,sp,inSpot());
  }
  shootP1(pw){
    const S=this,blk=S.defs.find(d=>d.air>0&&Math.abs(d.x-S.p.x)<36);
    if(blk){S.caught++;S.hasBall=false;S.throws++;S.p.setTexture('p_throw');S.throwT=.3;S.ball.setPosition(S.p.x+8,SFL-40);
      S.flyTo(()=>blk.x,SFL-62,8,.2,()=>{S.holdBy=blk;S.msg('ABGEFANGEN!',1000);S.talk('ZU NAH DRAN! LAUF DICH FREI!',1500);snd(200,.2,'square',.05,-80);
        S.time.delayedCall(900,()=>{S.holdBy=null;S.passBack(0)})});return}
    const t=spTarget(S.p.x),w=spWidth(S.p.x),err=pw-t;
    S.throwBall(Math.abs(err)<=w/2,err>0?'weit':pw<t-w/2-.25?'air':'kurz');
  }
  updDefs(dt,sp,inSpot){
    const S=this;
    for(const d of S.defs){
      d.pcd-=dt;d.cd-=dt;
      if(d.warn>0){d.warn-=dt;if(d.warn<=0){d.air=.7;snd(500,.15,'square',.04,300);S.squeak()}}
      else if(d.air>0){d.air-=dt;if(d.air<=0){d.air=0;d.cd=2.4}}
      let spd;
      if(d.kind==='guard'){spd=38;const there=Math.abs(d.x-d.tx)<2;
        if(d.mode==='away'&&there){d.t-=dt;if(d.t<=0){d.mode='go';d.tx=sp.x}}
        else if(d.mode==='go'&&there){d.mode='stay';d.t=2.2+Math.random()*.8}
        else if(d.mode==='stay'){d.t-=dt;if(d.t<=0){d.mode='away';d.tx=S.awayX(sp);d.t=1.6+Math.random()}}}
      else{spd=30;d.tx=Math.abs(S.p.x-sp.x)<90?Phaser.Math.Clamp(S.p.x+(S.p.x<296?24:-24),14,326):Phaser.Math.Clamp(sp.x+64,14,326)}
      let moving=false;
      if(d.air<=0&&d.warn<=0){const dx=d.tx-d.x;if(Math.abs(dx)>1){d.x+=Math.sign(dx)*Math.min(Math.abs(dx),spd*dt);moving=true}}
      // Springen, wenn in der Nähe geworfen wird (mit „!“ angekündigt)
      if(S.charging&&d.air<=0&&d.warn<=0&&d.cd<=0&&Math.abs(d.x-S.p.x)<34){d.warn=.55;snd(1200,.05,'square',.04);snd(1200,.05,'square',.04,0,.12)}
      // Wegdrücken: nur im Spot
      if(d.kind==='guard'&&d.pcd<=0&&d.air<=0&&inSpot&&S.stun<=0&&Math.abs(d.x-S.p.x)<18)S.push(d,sp);
      d.an+=moving?dt:0;const y=SFL-(d.air>0?Math.sin(Math.PI*(1-d.air/.7))*22:0);
      d.sp.setPosition(Math.round(d.x),Math.round(y)).setFlipX(S.p.x<d.x).setTexture(d.id+(d.air>0||d.warn>0?'_up':moving?(Math.floor(d.an/.16)%2?'_r1':'_r2'):'_idle'));
      d.ex.setPosition(d.x,y-44).setVisible(d.warn>0&&Math.floor(S.time.now/100)%2===0);
    }
  }
  push(d,sp){
    const S=this,dir=S.p.x>=d.x?1:-1;let nx=S.p.x+dir*44;if(nx<14||nx>326)nx=S.p.x-dir*44;nx=Phaser.Math.Clamp(nx,14,326);
    S.stun=.45;S.charging=false;S.pushed++;d.pcd=1.2;S.p.setTexture('p_hurt');S.tweens.add({targets:S.p,x:nx,duration:220,ease:'Quad.Out'});
    S.msg('WEGGEDRÜCKT!',900);S.squeak();snd(160,.15,'square',.05,-40);
  }
  // ---------- Phase 2: Dribbeltricks ----------
  p2Intro(){const S=this;S.mode='talk';S.startDialog([['HERR AGIL','Stark! Jetzt eins gegen eins. Zeig mal, was du am Ball kannst!'],
    ['','Die Tasten fallen auf der Bahn nach unten. Drück sie, wenn sie die gelbe Linie erreichen.'],
    ['','Ein Patzer pro Trick ist erlaubt. Bei zwei Patzern kommt nur der Trick nochmal.']],()=>S.startP2())}
  startP2(){
    const S=this;S.phase=2;S.lock=true;S.fly=null;S.holdBy=null;S.charging=false;S.say.setVisible(false);S.tSpot.setText('');S.floorG.clear();
    for(const o of[S.p,S.ball,S.agil])o.setVisible(false);for(const d of S.defs){d.sp.setVisible(false);d.ex.setVisible(false)}
    S.dark.setVisible(true);S.bigP.setVisible(true);S.bigD.setVisible(true);S.bigB.setVisible(true);S.startTrick(0);
  }
  startTrick(i){
    const S=this,tr=SP_TRICKS[i];S.ti=i;S.miss=0;S.side=1;S.drib=0;S.mode='p2in';
    for(const n of S.notes)n.tx.destroy();
    S.notes=tr.keys.split('').map((k,j)=>({k,y:-10-j*SL_GAP,st:0,tx:S.add.text(SLX,-40,SP_SYM[k],{fontFamily:F,fontSize:'8px',color:'#fff'}).setOrigin(.5).setDepth(27)}));
    S.tweens.killTweensOf([S.bigP,S.bigD]);S.bigP.setPosition(120,206).setTexture('p_idle').setFlipX(false);S.bigD.setPosition(236,206).setAngle(0).setTexture('d1_idle').setFlipX(true);S.bigB.setDepth(23);
    S.tTitle.setText(`TRICK ${i+1}/${SP_TRICKS.length}: ${tr.n}`).setVisible(true);snd(660,.08,'square',.04);
  }
  updP2(dt,st,pr,time){
    const S=this;S.clock(dt);
    if(S.mode==='p2show'){S.updShow(dt);return}
    // Dribbeln im Stand: Ball wechselt je nach Taste die Seite
    S.drib+=dt/.5;if(S.drib>=1){S.drib-=1;if(S.mode==='p2in')S.bounce(.1)}
    const h=Math.sin(Math.PI*S.drib);S.bigB.setPosition(S.bigP.x+S.side*28,194-h*40).setTexture('bb'+(Math.floor(time/90)%4));
    if(S.mode!=='p2in')return;
    for(const n of S.notes){if(!n.st)n.y+=SL_SPEED*dt;n.tx.setPosition(SLX,Math.round(n.y)).setVisible(n.y>14&&n.y<190);if(!n.st&&n.y>SLY+SL_WIN)S.noteMiss(n)}
    if(S.mode!=='p2in')return;
    for(const k of['l','r','a','b'])if(pr[k]){const n=S.notes.filter(n=>!n.st).sort((a,b)=>b.y-a.y)[0];
      if(n&&Math.abs(n.y-SLY)<=SL_WIN){if(n.k===k)S.noteHit(n);else S.noteMiss(n)}if(S.mode!=='p2in')return}
    if(S.notes.every(n=>n.st))S.showoff();
  }
  noteHit(n){const S=this;n.st=1;S.side=n.k==='l'?-1:n.k==='r'?1:S.side;S.drib=0;S.bounce();snd(660+S.notes.filter(m=>m.st===1).length*70,.07,'square',.04);
    if(n.k==='l'||n.k==='r'){S.squeak();S.bigP.setFlipX(n.k==='l')}
    n.tx.setColor('#3fd16b');S.tweens.add({targets:n.tx,scale:2,alpha:0,duration:300})}
  noteMiss(n){const S=this;n.st=2;S.miss++;n.tx.setColor('#ff6b5e');S.tweens.add({targets:n.tx,alpha:0,duration:400});snd(150,.15,'sawtooth',.05,-50);
    if(S.miss>=2){S.mode='p2fail';S.tries++;S.msg('ZWEI PATZER! NOCHMAL.',1200);S.cameras.main.shake(120,.006);S.time.delayedCall(1500,()=>S.startTrick(S.ti))}
    else S.msg('PATZER! EINER IST ERLAUBT.',800)}
  showoff(){
    const S=this;S.mode='p2show';S.sh=0;S.trailT=0;S.lastB=0;S.fell=false;S.praised=false;S.pts+=100-25*S.miss;if(!S.miss)S.clean++;
    for(const n of S.notes)n.tx.destroy();S.notes=[];
    S.tweens.add({targets:S.bigP,x:GW/2,duration:300,ease:'Quad.Out'});
    S.tweens.add({targets:S.bigD,x:300,angle:8,duration:2100,ease:'Sine.InOut'});
  }
  updShow(dt){
    const S=this;S.sh+=dt;const t=S.sh-.3,P=S.bigP,PX=P.x,FY=194,WY=150,k=S.ti,B=S.bigB;
    if(t<0){B.setPosition(PX+28,FY);return}
    const tt=Math.min(t,1.8);let x=PX+28,y=FY,behind=false,tex='p_idle',flip=false,bounceN=0;
    const legs=u=>{tex='p_r1';x=PX+24*Math.sin(2*Math.PI*u/.6);y=FY-4;behind=true;bounceN=Math.floor(u/.3)};
    const back=u=>{const a=2*Math.PI*u/.9;x=PX+30*Math.cos(a);y=WY+6+4*Math.sin(a);behind=Math.sin(a)>0;bounceN=Math.floor(u/.45)};
    const cross=(u,amp)=>{const n=u/.6,s=Math.floor(n),v=n-s,from=s%2?-1:1;x=PX+amp*(from-2*from*v);y=WY+(FY-WY)*Math.sin(Math.PI*v);flip=s%2===1;bounceN=Math.floor(n+.5)};
    if(k===0)cross(tt,28);
    else if(k===1)legs(tt);
    else if(k===2)back(tt);
    else if(k===3){tex='p_up';x=PX+22+Math.round(Math.sin(tt*9));y=206-105-11;bounceN=0}
    else{if(tt<.6)legs(tt);else if(tt<1.2)back(tt-.6);else{cross(tt-1.2,42);tex='p_idle'}
      if(tt>=1.2&&!S.fell){S.fell=true;S.tweens.killTweensOf(S.bigD);S.tweens.add({targets:S.bigD,x:330,angle:-84,duration:500,ease:'Quad.In'});S.msg('ANKLES BROKEN!',1400);S.squeak()}}
    if(bounceN!==S.lastB){S.lastB=bounceN;if(k!==3)S.bounce(.11);if(Math.random()<.5)S.squeak()}
    P.setTexture(tex).setFlipX(flip);B.setPosition(Math.round(x),Math.round(y)).setDepth(behind?21.5:23).setTexture('bb'+(Math.floor(t*(k===3?28:12))%4));
    // Bewegungs-Schweif
    S.trailT-=dt;if(S.trailT<=0&&t<1.8){S.trailT=.04;const g=S.add.image(B.x,B.y,B.texture.key).setScale(2).setDepth(B.depth-.05).setAlpha(.4);S.tweens.add({targets:g,alpha:0,duration:260,onComplete:()=>g.destroy()})}
    if(t>=1.8&&!S.praised){S.praised=true;S.praise();if(k!==4)S.tweens.add({targets:S.bigD,x:330,duration:400,ease:'Quad.In'});
      S.time.delayedCall(1400,()=>{if(S.ti+1<SP_TRICKS.length)S.startTrick(S.ti+1);else S.p3Intro()})}
  }
  // ---------- Phase 3: Freiwürfe ----------
  p3Intro(){const S=this;S.mode='talk';S.tTitle.setVisible(false);S.startP3(true);
    S.startDialog([['HERR AGIL','Sauber! Zum Schluss drei Freiwürfe. Zwei musst du treffen.'],
      ['','Erst die Richtung stoppen ('+(S.touch?'B':'X')+'), dann die Kraft stoppen ('+(S.touch?'B':'X')+'). Beides im grünen Bereich!']],()=>{S.mode='p3'})}
  startP3(quiet){
    const S=this;S.phase=3;S.mode=quiet?'talk':'p3';S.lock=true;S.tTitle.setVisible(false);S.tSpot.setText('FREIWURFLINIE').setX(SP_FT);
    for(const o of[S.dark,S.bigP,S.bigD,S.bigB])o.setVisible(false);for(const n of S.notes)n.tx.destroy();S.notes=[];
    for(const o of[S.p,S.ball,S.agil])o.setVisible(true);
    S.defs.forEach((d,i)=>{d.x=64+i*20;d.warn=0;d.air=0;d.sp.setVisible(true).setPosition(d.x,SFL).setTexture(d.id+'_idle').setFlipX(false);d.ex.setVisible(false)});
    S.tweens.killTweensOf(S.p);S.p.setPosition(SP_FT,SFL).setTexture('p_idle').setFlipX(false);S.hasBall=true;S.fly=null;S.ft=0;S.fh=0;S.ftStep='dir';S.ftT=0;
  }
  updP3(dt,st,pr){
    const S=this;S.clock(dt);if(S.throwT>0)S.throwT-=dt;else S.p.setTexture('p_idle');
    if(!S.hasBall||S.fly)return;S.ftT+=dt;const go=pr.b||pr.a;
    if(S.ftStep==='dir'){S.ang=35+40*spTri(S.ftT/1.4);if(go&&S.ftT>.15){S.ftAng=S.ang;S.ftStep='pow';S.ftT=0;snd(880,.05,'square',.04)}}
    else if(S.ftStep==='pow'){S.pwv=spTri(S.ftT/1.2);if(go){
      const t=spTarget(SP_FT),w=.24,okA=Math.abs(S.ftAng-55)<=6,okP=Math.abs(S.pwv-t)<=w/2;S.ft++;S.ftStep='fly';
      S.throwBall(okA&&okP,!okA?(S.ftAng<55?'flach':'steil'):S.pwv<t?'kurz':'weit')}}
  }
  ftResult(hit){
    const S=this;if(hit){S.fh++;S.praise();S.msg('DRIN! '+S.fh+' VON '+S.ft,1000)}
    S.time.delayedCall(900,()=>{
      if(S.ft<3){S.ftStep='dir';S.ftT=0;S.passBack(0);return}
      if(S.fh>=2){S.endChapter();return}
      S.tries++;S.startDialog([['HERR AGIL',`Nur ${S.fh} von 3. Komm, nochmal drei!`]],()=>{S.ft=0;S.fh=0;S.ftStep='dir';S.ftT=0;S.passBack(0)});
    });
  }
  endChapter(){
    const S=this;S.mode='end';S.gsec=SP_START+SP_SPAN;play(null);S.whistle();
    S.startDialog([['HERR AGIL','*PFIFF!* Das war\'s für heute. Bälle in den Wagen, ab in die Umkleide!'],['DU','Morgen hab ich Muskelkater. Wie immer.']],()=>{
      const pts=S.pts+S.fh*100+(S.fh===3?100:0);addScore(S,7,pts);S.registry.set('k7',{fh:S.fh});
      S.scene.start('end',{ch:7,pts,arrival:S.gsec,first:S.spotsFirst,pushed:S.pushed,caught:S.caught,clean:S.clean,fh:S.fh,tries:S.tries})});
  }
  // ---------- Zeichnen ----------
  drawUI(time){
    const S=this,g=S.ui,fg=S.floorG;g.clear();fg.clear();
    if(S.phase===1&&!S.lock){const sp=SP_SPOTS[S.si],a=.25+.15*Math.sin(time/150);
      fg.fillStyle(0x4fc3ff,a).fillRect(sp.x-SP_HW,SFL-5,SP_HW*2,10);fg.lineStyle(1,0x4fc3ff,.9).strokeRect(sp.x-SP_HW,SFL-5,SP_HW*2,10);
      const ay=SFL-56+Math.sin(time/180)*3;fg.fillStyle(0x4fc3ff,.9).fillTriangle(sp.x-4,ay,sp.x+4,ay,sp.x,ay+5)}
    const bar=(x,y,val,t,w)=>{g.fillStyle(0x1d1a17,.85).fillRect(x-2,y-2,48,10);g.fillStyle(0x555a60).fillRect(x,y,44,6);
      g.fillStyle(0x3fd16b).fillRect(x+44*(t-w/2),y,44*w,6);g.fillStyle(0xffffff).fillRect(x+Math.round(44*val)-1,y-2,2,10)};
    if(S.phase===1&&S.charging)bar(S.p.x-22,SFL-62,S.pw(),spTarget(S.p.x),spWidth(S.p.x));
    if(S.phase===3&&S.hasBall&&!S.fly&&(S.ftStep==='dir'||S.ftStep==='pow')&&S.mode==='p3'){
      const hx=S.p.x+6,hy=SFL-44,ang=S.ftStep==='dir'?S.ang:S.ftAng,r=Phaser.Math.DegToRad;
      g.fillStyle(0x3fd16b,.35).slice(hx,hy,34,r(-61),r(-49),false).fillPath();
      g.lineStyle(2,S.ftStep==='dir'?0xffd23f:0xffffff).lineBetween(hx,hy,hx+Math.cos(r(ang))*30,hy-Math.sin(r(ang))*30);
      if(S.ftStep==='pow')bar(S.p.x-22,SFL-62,S.pwv||0,spTarget(SP_FT),.24)}
    if(S.phase===2&&S.mode==='p2in'){
      g.fillStyle(0x1d1a17,.7).fillRect(SLX-20,18,40,162);g.fillStyle(0xffffff,.1).fillRect(SLX-20,SLY-SL_WIN,40,SL_WIN*2);
      g.fillStyle(0xffd23f).fillRect(SLX-24,SLY-1,48,2);
      for(const n of S.notes){if(n.st||n.y<14||n.y>190)continue;g.fillStyle(SP_COL[n.k]).fillCircle(SLX,n.y,9);g.lineStyle(1,0xffffff,.8).strokeCircle(SLX,n.y,9)}}
  }
  drawHud(){
    const S=this;S.hud.clear().fillStyle(0x1d1a17,.92).fillRect(0,0,GW,18);
    S.tInfo.setText(S.phase===1?`SPOT ${S.si+1}/${SP_SPOTS.length}`:S.phase===2?`TRICK ${S.ti+1}/${SP_TRICKS.length}`:S.phase===3?`FREIWURF ${Math.min(3,S.ft+(S.ftStep==='fly'?0:1))}/3 · ${S.fh} DRIN`:'SPORT');
    S.tTime.setText(fmt(S.gsec));
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000;
    S.drawHud();const st=S.readInput(),pr={};for(const k of['l','r','a','b'])pr[k]=st[k]&&!S.prev[k];S.prev=st;
    S.talkT=Math.max(0,(S.talkT||0)-dt);S.agil.setTexture(S.talkT>0&&Math.floor(time/140)%2?'agil2':'agil1');
    S.drawUI(time);
    if(S.dialog||S.paused)return;
    S.sqCd=Math.max(0,S.sqCd-dt);
    if(S.mode==='p1')S.updP1(dt,st,pr,time);
    else if(S.phase===2)S.updP2(dt,st,pr,time);
    else if(S.mode==='p3')S.updP3(dt,st,pr);
    S.updFly(dt);
    // Ball in der Hand / beim Dribbeln
    if(S.phase!==2&&!S.fly){
      if(S.holdBy)S.ball.setPosition(S.holdBy.x,S.holdBy.sp.y-46);
      else if(S.hasBall){
        if(S.charging||S.phase===3)S.ball.setPosition(S.p.x+5,SFL-46);
        else{const moving=S.p.texture.key==='p_r1'||S.p.texture.key==='p_r2';S.drib+=dt/(moving?.4:.55);if(S.drib>=1){S.drib-=1;S.bounce(.1)}
          S.ball.setPosition(S.p.x+(S.p.flipX?-12:12),SFL-3-Math.sin(Math.PI*S.drib)*18)}}}
  }
}
for(const m of['makeInput','readInput','setPause','startDialog','showLine','advance'])Sport.prototype[m]=Level.prototype[m];
