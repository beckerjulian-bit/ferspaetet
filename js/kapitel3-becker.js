// FERspätet! – Kapitel 3: Raum B121, Herr Becker
// Szene `Becker` (Stufe 1 Ausweichen, Stufe 2 Anruf).

// ================= KAPITEL 3: UNTERRICHT BEI HERRN BECKER =================
const PB_SCALE=1.4,BK_T1=32,BK_CD=.9;   // Spielerfigur größer; Stufe 1 dauert länger; Abklingzeit der Entschuldigungen
const BK_KOMMENTAR=['Ah, das ist ja interessant.','Das habe ich noch nie gehört.','Interessante Ausrede!','Ein Eichhörnchen? Ernsthaft?','Das ist ja kreativ …','Unterschrift von wem?','Ein linker Zeh?','Hmm. Notiert.','Und das soll ich glauben?','Hätte, hätte, Fahrradkette.'];
function makeTextures4(sc){
  // Geduckt: oben mit leeren Zeilen auf die Höhe der normalen Figur aufgefüllt, damit die Kollisionsbox gleich bleibt
  // (sonst rutscht die Box unter den Boden und die Figur fällt durch)
  const duck=[...HEAD,...BODY.slice(3),...LEGS.jump.slice(-2)];
  pix(sc,'p_duck',[...Array(HEAD.length+BODY.length+LEGS.idle.length-duck.length).fill('.'),...duck],PAL);
  canv(sc,'klasse',GW,GROUND,c=>{
    c.fillStyle='#ece9e2';c.fillRect(0,0,GW,GROUND);c.fillStyle='#dcd8cf';c.fillRect(0,0,GW,10);c.fillStyle='#c9c4b8';c.fillRect(30,10,170,3);for(let x=32;x<198;x+=3)c.fillRect(x,13,1,2);
    // OSB-Platte und blaue Tuer links
    const osb=(x,y,w,h)=>{c.fillStyle='#c9a36a';c.fillRect(x,y,w,h);const r=rng(x+y);for(let i=0;i<w*h/5;i++){c.fillStyle=r()<.5?'#b38a52':'#dcb87e';c.fillRect(x+Math.floor(r()*w),y+Math.floor(r()*h),2,1)}};
    osb(0,10,70,58);c.fillStyle='#e8735a';c.fillRect(38,14,26,14);mt(c,'RAUM',41,16,'#1d1a17');c.fillStyle='#fff';c.beginPath();c.arc(54,44,7,0,7);c.fill();c.fillStyle='#9aa3ad';c.beginPath();c.arc(54,44,4,0,7);c.fill();
    osb(74,96,10,74);
    c.fillStyle='#c9a36a';c.fillRect(4,66,64,118);c.fillStyle='#1f3a8a';c.fillRect(7,68,58,116);c.fillStyle='#24449a';c.fillRect(50,68,15,116);c.fillStyle='#fff';c.fillRect(50,68,1,116);
    c.fillStyle='#fff';c.beginPath();c.arc(58,82,5,0,7);c.fill();mt(c,'B',57,80,'#1f3a8a');mt(c,'121',52,92,'#fff');
    c.fillStyle='#c9ced4';c.fillRect(12,128,14,3);c.fillRect(12,128,3,6);c.fillRect(14,136,4,4);
    // Fernseher
    c.fillStyle='#dcd8cf';c.fillRect(112,40,6,104);c.fillRect(218,40,6,104);c.fillRect(152,30,10,26);
    c.fillStyle='#9aa3ad';c.fillRect(126,56,84,48);c.fillStyle='#2a3045';c.fillRect(128,58,80,44);c.fillStyle='#4a5f78';c.fillRect(132,62,30,36);c.fillStyle='#7a6a8a';c.fillRect(166,70,38,28);
    c.fillStyle='#fff';mt(c,'AIRPLAY',154,68,'#fff');for(let k=0;k<4;k++){c.fillStyle='#9fc6e8';c.fillRect(150+k*9,78,7,9)}mt(c,'4',151,80,'#1d1a17');mt(c,'6',160,80,'#1d1a17');mt(c,'9',169,80,'#1d1a17');mt(c,'7',178,80,'#1d1a17');
    c.fillStyle='#1d1a17';c.fillRect(148,102,1,10);c.fillRect(160,102,1,12);
    // Kreidetafel mit LGS
    c.fillStyle='#d9dde2';c.fillRect(92,110,292,52);c.fillStyle='#2f5a48';c.fillRect(94,112,140,48);c.fillRect(238,112,146,48);c.fillStyle='#d9dde2';c.fillRect(234,110,4,52);
    c.fillStyle='rgba(255,255,255,0.08)';for(let i=0;i<14;i++)c.fillRect(96+i*20,114,10,44);
    mt(c,'KONJUNKTIV II',98,115,'#f4f4f4');c.fillStyle='#f4f4f4';c.fillRect(98,121,52,1);
    mt(c,'HABEN  > HÄTTE',100,125,'#f4f4f4');mt(c,'SEIN   > WÄRE',100,131,'#f4f4f4');mt(c,'WERDEN > WÜRDE',100,137,'#f4f4f4');mt(c,'KÖNNEN > KÖNNTE',100,143,'#ffe9a0');mt(c,'WUNSCH',170,125,'#9fe0ff');mt(c,'IRREAL',170,131,'#9fe0ff');mt(c,'HÖFLICH',170,137,'#9fe0ff');
    mt(c,'WENN ICH PÜNKTLICH WÄRE,',242,116,'#f4f4f4');mt(c,'HÄTTE ICH MEHR ZEIT.',242,123,'#f4f4f4');mt(c,'ICH WÜRDE GERN PAUSE MACHEN.',242,132,'#ffe9a0');c.fillStyle='#ffd23f';c.fillRect(240,145,98,11);mt(c,'HA: S. 47, NR. 3',243,148,'#1d1a17');
    c.fillStyle='#c9ced4';c.fillRect(92,162,292,3);c.fillStyle='#d9473b';c.fillRect(180,164,6,4);c.fillStyle='#e8d26a';c.fillRect(188,165,10,5);
    c.fillStyle='#c9ced4';c.fillRect(110,165,4,19);c.fillRect(260,165,4,19);
    c.fillStyle='#fff';c.fillRect(300,174,16,8);c.fillStyle='#9aa3ad';c.fillRect(303,176,4,4);c.fillRect(309,176,4,4);
  });
  canv(sc,'linoB',32,32,c=>{c.fillStyle='#a8572c';c.fillRect(0,0,32,32);c.fillStyle='#b8663a';c.fillRect(3,5,10,1);c.fillRect(18,20,9,1);c.fillStyle='#93492a';c.fillRect(0,0,32,2);c.fillRect(22,9,6,1)});
  canv(sc,'tisch',40,16,c=>{c.fillStyle='#e8d2a8';c.fillRect(0,0,40,3);c.fillStyle='#c9ad80';c.fillRect(0,3,40,1);c.fillStyle='#2f6fd6';c.fillRect(3,4,2,12);c.fillRect(35,4,2,12);c.fillRect(1,15,6,1);c.fillRect(33,15,6,1)});
  canv(sc,'stuhl',14,22,c=>{c.fillStyle='#d9a85c';c.fillRect(3,0,10,6);c.fillRect(1,12,12,2);c.fillStyle='#2f6fd6';c.fillRect(11,0,2,22);c.fillRect(1,14,2,8);c.fillRect(0,21,5,1);c.fillRect(9,21,5,1)});
  canv(sc,'pult',44,22,c=>{c.fillStyle='#c49a6c';c.fillRect(0,0,44,4);c.fillStyle='#b9824a';c.fillRect(2,4,40,18);c.fillStyle='#8a6232';c.fillRect(2,12,40,1);c.fillStyle='#fff';c.fillRect(6,-0,10,1)});
  const BP={h:'#1d1a17',H:'#3a2e26',s:'#e9b991',g:'#c9d4dc',l:'#e4eef4',k:'#1d1a17',m:'#b86a5a',t:'#c9a080',j:'#7d8a6e',J:'#5f6b52',c:'#8e9b7e',z:'#c9c9c9',p:'#2a3550',r:'#c0392b'};
  const hair=['...h.hH.hHh.h.....','..hhHhhhHhhhHh....','..hhhhhhhhhhhhh...','..hhssssssssshh...'];
  const eyes=['..hsgggggsggggg...','..hsglklgsglklg...','..hsgggggsggggg...','...ssssssssssss...'];
  const brow=['..hkkkkssskkkkh...'];
  const lower=(m1,m2)=>['...sssssssssss....',m1,m2,'.....ttttttt......','......sssss.......'];
  const bodyB=['...cccjjzjjccc....','..jjjjjjzjjjjjjj..','.jjjjjjjzjjjjjjjj.','.jjjjjjjzjjjjjjjj.','.jjjjjjjjjjjjjjjj.','.ssjjjjjjjjjjjjss.','..jjjjjjjjjjjjjj..','..JJJJJJJJJJJJJJ..','...ppppp..ppppp...','...ppppp..ppppp...','...ppppp..ppppp...','...ppppp..ppppp...','..kkkkkk.kkkkkk...'];
  pix(sc,'beck_n',[...hair,...eyes,...lower('...ttssssssstt....','....ttssmmmstt.....'),...bodyB],BP);
  pix(sc,'beck_s',[...hair,...eyes,...lower('...ttssssssstt....','....ttsssmmmmt....'),...bodyB],BP);
  pix(sc,'beck_a',[...hair.slice(0,3),...brow,...eyes.slice(0,3),'...ssssssssssss...',...lower('...ttssmmmmsst....','....ttmssssmtt....'),...bodyB],BP);
  canv(sc,'handyB',6,10,c=>{c.fillStyle='#1d1a17';c.fillRect(0,0,6,10);c.fillStyle='#9fc6e8';c.fillRect(1,1,4,7)});
  canv(sc,'klassenbuch',14,10,c=>{c.fillStyle='#c0392b';c.fillRect(0,0,14,10);c.fillStyle='#fff';c.fillRect(1,1,12,1);c.fillRect(12,1,1,8);mt(c,'KB',3,3,'#fff')});
  canv(sc,'zusatz',12,14,c=>{c.fillStyle='#fff';c.fillRect(0,0,12,14);c.fillStyle='#9aa3ad';for(let y=3;y<13;y+=3)c.fillRect(2,y,8,1);c.fillStyle='#d9473b';c.fillRect(0,0,12,2)});
}

const BECKER_SPRUECHE=[['War die Geflügelrolle bei Lidl im Angebot?','LIDL?'],['E-Scooter vergessen zu laden?','AKKU?'],['Stau auf der Wilhelmstraße? Schon wieder?','STAU?!'],['Zum Geburtstag wünschst du dir am besten einen Wecker!','WECKER!'],['War die Geflügelrolle bei Lidl im Angebot?','LIDL?'],['E-Scooter vergessen zu laden?','AKKU?'],['Stau auf der Wilhelmstraße? Schon wieder?','STAU?!'],['Zum Geburtstag wünschst du dir am besten einen Wecker!','WECKER!'],['Aha. Verstehe. Ganz bestimmt.','AHA?!'],['Verstehe. Und der Hund hat den Wecker gefressen?','VERSTEHE!'],['Guten Morgen! Oder schon Mittag?','MITTAG?'],['Die Uhr hängt übrigens da vorne.','UHR!'],['Zeit ist relativ, was?','RELATIV!'],['Wir sind schon auf Seite 47.','S. 47!'],['Lass dir ruhig Zeit. Wir warten gern.','WARTEN!']];

const KONJ_OK=['hätte','wäre','würde','könnte','müsste','käme','ginge','wüsste','dürfte','sähe','bliebe','gäbe'];
const KONJ_BAD=['hat','ist','wird','kann','muss','kommt','geht','weiß','darf','sieht'];
class Becker extends Phaser.Scene{
  constructor(){super('becker')}
  create(){
    const S=this,k2=S.registry.get('k2')||{time:1080};
    S.gsec=Math.max(k2.time,840);S.dialog=null;S.paused=false;S.dbox=null;S.typeEv=null;S.face=1;S.coyote=0;S.jbuf=0;S.jumps=0;S.prevJump=false;S.prevThrow=false;S.runT=0;S.inv=0;S.cd=0;S.hp=3;S.lost=0;S.thrown=0;S.hits=0;S.tries=0;S.fight=false;S.done=false;S.throwT=0;S.stage=0;S.words=[];S.hw=0;S.wrong=0;window.__zsPaused=false;
    S.add.image(0,0,'klasse').setOrigin(0);S.add.tileSprite(0,GROUND,GW,32,'linoB').setOrigin(0);
    S.solids=S.physics.add.staticGroup();S.oneway=S.physics.add.staticGroup();
    const fl=S.add.rectangle(GW/2,GROUND+20,GW,40);fl.setVisible(false);S.solids.add(fl);
    const oneRect=(x,y,w)=>{const r=S.add.rectangle(x+w/2,y+2,w,4);r.setVisible(false);S.oneway.add(r);r.body.checkCollision.down=false;r.body.checkCollision.left=false;r.body.checkCollision.right=false};
    S.cover=S.physics.add.staticGroup();S.TABLES=[86,166,236];
    for(const x of[86,166,236]){S.add.image(x,GROUND,'tisch').setOrigin(0,1).setDepth(3);oneRect(x,GROUND-16,40);const cv=S.add.rectangle(x+20,GROUND-15,40,3);cv.setVisible(false);S.cover.add(cv);S.add.image(x+4,GROUND,'stuhl').setOrigin(0,1);S.add.image(x+22,GROUND,'stuhl').setOrigin(0,1)}
    oneRect(94,110,196);
    S.myDesk=S.add.text(106,GROUND-30,'DEIN PLATZ',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:1,y:1}}).setOrigin(.5,1).setDepth(6).setVisible(false);
    S.add.image(300,GROUND,'pult').setOrigin(0,1);
    S.p=S.physics.add.sprite(36,GROUND-10,'p_idle').setOrigin(.5,1).setDepth(10).setScale(PB_SCALE);S.p.body.setSize(8,19).setOffset(3,2);S.p.setCollideWorldBounds(true);
    S.physics.world.setBounds(0,-100,GW,GH+200);S.physics.add.collider(S.p,S.solids);S.physics.add.collider(S.p,S.oneway);
    S.b=S.physics.add.sprite(330,GROUND,'beck_n').setOrigin(.5,1).setScale(2).setDepth(8);S.b.body.setAllowGravity(false);S.b.body.setImmovable(true);S.b.body.setSize(14,26).setOffset(2,4);S.b.setFlipX(true);
    S.cdG=S.add.graphics().setDepth(12);
    S.phone=S.add.image(0,0,'handyB').setDepth(9).setScale(1.5).setVisible(false);
    S.planes=S.physics.add.group({allowGravity:false});
    S.physics.add.overlap(S.b,S.planes,(a,c)=>S.hitB(a===S.b?c:a));
    S.shots=S.physics.add.group();S.physics.add.collider(S.shots,S.solids,s=>{S.spark(s.x,s.y);if(s.shadow)s.shadow.destroy();s.destroy()});
    S.physics.add.collider(S.shots,S.cover,s=>{S.spark(s.x,s.y);if(s.shadow)s.shadow.destroy();s.destroy();snd(330,.05,'square',.03)});
    S.physics.add.overlap(S.p,S.shots,(p,s)=>{S.hurt();if(s.shadow)s.shadow.destroy();s.destroy()});
    S.physics.add.overlap(S.p,S.b,()=>{if(S.stage!==3)S.hurt()});
    S.bubbles=[];
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setScrollFactor(0).setDepth(50);
    S.hud=S.add.graphics().setScrollFactor(0).setDepth(49);
    S.hearts=[0,1,2].map(i=>S.add.image(8+i*10,8,'heart').setOrigin(0).setDepth(50));
    S.tTime=T(GW-8,6,'',8).setOrigin(1,0);S.tBell=T(GW-8,17,'',5,'#ffd23f').setOrigin(1,0);
    S.btnM=T(GW/2-14,5,'♪',8);S.btnP=T(GW/2+4,5,'II',8);if(!music)S.btnM.setAlpha(.35);
    S.tMsg=T(GW/2,62,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4);
    S.tBars=T(GW/2,26,'',6).setOrigin(.5,0).setVisible(false);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(80);
    S.bubbleB=S.add.text(0,0,'',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#fff',padding:{x:3,y:3},wordWrap:{width:150},align:'center'}).setOrigin(.5,1).setDepth(40).setVisible(false);
    S.makeInput();
    S.events.once('shutdown',()=>clearInterval(songTimer));
    const late=Math.max(1,Math.ceil((S.gsec-600)/60));
    S.startDialog([['','KAPITEL 3: RAUM B121'],['','*klopf klopf* … Die Tür geht auf. 28 Köpfe drehen sich um.'],['HERR BECKER','Ah, da gibt sich ja jemand die Ehre! Wir sind gerade beim Konjunktiv.'],['HERR BECKER',`Wenn du pünktlich gewesen wärst, wüsstest du das. ${late} Minuten! Respekt.`],['HERR BECKER','War die Geflügelrolle bei Lidl im Angebot, oder warum bist du so spät?'],['','STUFE 1 VON 3: Weiche Herrn Beckers Sprüchen aus! Springen mit A, Doppelsprung in der Luft.']],()=>S.startStage(1));
  }
  clearAll(){const S=this;for(const t of S.bubbles)t.destroy();S.bubbles=[];for(const w of S.words)w.destroy();S.words=[];for(const z of S.shots.getChildren())if(z.shadow)z.shadow.destroy();S.shots.clear(true,true);S.planes.clear(true,true)}
  startStage(n){
    const S=this;S.clearAll();S.stage=n;S.fight=true;S.hp=3;S.inv=1;S.tries++;S.atk=1;S.atkN=0;S.tBars.setVisible(true);S.p.setPosition(36,GROUND-20);S.p.setVelocity(0,0);
    S.b.x=330;S.b.setTexture(n===1?'beck_s':n===2?'beck_n':'beck_a');S.phone.setVisible(n===2);S.myDesk.setVisible(n===3);
    if(n===1)S.t1=BK_T1;if(n===2){S.conv=0;S.call=0}if(n===3){S.hw=0;S.check=0;S.spawnT=0}
    play('becker');
  }
  say(s,ms=1400){const S=this;S.bubbleB.setText(s);S.bubbleB.setPosition(Math.round(Phaser.Math.Clamp(S.b.x,S.bubbleB.width/2+2,GW-S.bubbleB.width/2-2)),Math.round(S.b.y-64)).setVisible(true);if(S.sayEv)S.sayEv.remove();S.sayEv=S.time.delayedCall(ms,()=>S.bubbleB.setVisible(false))}
  spark(x,y,col=0xffd23f){for(let i=0;i<5;i++){const r=this.add.rectangle(x,y,2,2,col).setDepth(15);this.tweens.add({targets:r,x:x+Phaser.Math.Between(-12,12),y:y+Phaser.Math.Between(-12,6),alpha:0,duration:350,onComplete:()=>r.destroy()})}}
  spruch(fast,lane){const S=this,LANES=[GROUND-7,146,122,90];if(lane==null)lane=Phaser.Utils.Array.GetRandom([0,0,1,1,2,3]);const hgt=LANES[lane],st=S.stage;
    const warn=S.add.text(GW-6,hgt,'!',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:2,y:1}}).setOrigin(1,.5).setDepth(13);
    S.tweens.add({targets:warn,alpha:.2,duration:150,yoyo:true,repeat:3});snd(1200,.05,'square',.03);
    const pick=Phaser.Utils.Array.GetRandom(BECKER_SPRUECHE);S.say(pick[0],1500);
    S.time.delayedCall(800,()=>{warn.destroy();if(!S.fight||S.stage!==st)return;const txt=pick[1];
      const t=S.add.text(S.b.x-30,hgt,txt,{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#fff',padding:{x:2,y:2}}).setOrigin(1,.5).setDepth(12);
      t.vx=-(55+Math.random()*15+(fast||0));t.lane=lane;S.bubbles.push(t);snd(300,.12,'square',.04,-80)})}
  hitB(pl){
    const S=this;if(!S.fight||!pl.active)return;S.spark(pl.x,pl.y,0xffffff);pl.destroy();if(S.stage!==2)return;
    S.hits++;S.conv=Math.min(100,S.conv+10);S.call=Math.max(0,S.call-3);S.b.setTintFill(0xffffff);S.time.delayedCall(80,()=>S.b&&S.b.clearTint());snd(520,.06,'square',.05,200);
    S.say(BK_KOMMENTAR[(S.komN=((S.komN||0)+1))%BK_KOMMENTAR.length],1200);
    if(S.conv>=100)S.endStage2();
  }
  hurt(){const S=this;if(S.inv>0||!S.fight)return;S.hp--;S.lost++;S.inv=1.3;S.gsec+=15;S.cameras.main.shake(150,.01);snd(160,.25,'sawtooth',.08,-80);S.p.setVelocity(-120,-160);
    if(S.hp<=0){S.fight=false;S.clearAll();const n=S.stage;S.startDialog([['DU','Uff … das war zu viel auf einmal.'],['HERR BECKER','Hätte, hätte, Fahrradkette. Nochmal von vorn!'],['',`Stufe ${n} nochmal!`]],()=>S.startStage(n))}else S.msg('AUTSCH! +15 S')}
  endStage1(){const S=this;S.fight=false;S.clearAll();S.startDialog([['HERR BECKER','So. Genug geredet. Ich ruf jetzt mal deine Eltern an.'],['DU','Warten Sie! Ich hab Entschuldigungen! Ganz viele! Hier, im Schulplaner!'],['','STUFE 2 VON 3: Wirf Entschuldigungsschreiben (B) auf Herrn Becker, bevor die Eltern abheben!'],['','Jede Entschuldigung braucht einen Moment (gelber Balken). Und wenn Zusatzaufgaben herabregnen: schnell unter einen Tisch!']],()=>S.startStage(2))}
  endStage2(){const S=this;S.fight=false;S.clearAll();S.phone.setVisible(false);S.startDialog([['HERR BECKER','*legt auf* Ein Eichhörnchen, eine Geflügelrolle und ein linker Zeh. Na gut.'],['HERR BECKER','Dann zeig mir doch mal deine Hausaufgaben. Konjunktiv II, Seite 47, Nummer 3. Ich komme gleich rum.'],['DU','(Oh nein. Die hab ich nicht gemacht …)']],()=>S.scene.start('beckertop',{gsec:S.gsec,hits:S.hits,thrown:S.thrown,lost:S.lost,tries:S.tries}))}
  callFail(){const S=this;S.fight=false;S.clearAll();snd(880,.2,'square',.05);snd(880,.2,'square',.05,0,.35);
    S.startDialog([['HERR BECKER','*Tuuut … Klick* Ah, guten Morgen! Hier Becker, Friedrich-Ebert-Realschule. Ihr Kind ist heute …'],['DU','Oh nein. Die Eltern sind dran.'],['','Stufe 2 nochmal! Wirf schneller.']],()=>S.startStage(2))}
  hwFail(){const S=this;S.fight=false;S.clearAll();S.b.setTexture('beck_a');
    S.startDialog([['HERR BECKER',`So, dann wollen wir mal sehen … ${S.hw} von 6? Hätte, hätte, Fahrradkette!`],['HERR BECKER','Wenn du die Hausaufgaben gemacht hättest, wäre das jetzt nicht so peinlich.'],['','Stufe 3 nochmal!']],()=>S.startStage(3))}
  win(){
    const S=this;S.fight=false;S.done=true;S.tBars.setVisible(false);S.clearAll();S.b.setTexture('beck_n');S.myDesk.setVisible(false);play(null);[523,659,784,1046,784,1046].forEach((f,i)=>snd(f,.15,'square',.06,0,i*.12));
    S.startDialog([['HERR BECKER','*liest* „Hätte, wäre, würde …“ Konjunktiv II. Sogar korrekt.'],['HERR BECKER','Wenn ich nicht wüsste, dass du das gerade eben erst geschrieben hast, wäre ich beeindruckt.'],['HERR BECKER','Setz dich. Und ab heute wird der Schulplaner gepflegt. Ich schau ihn mir nächste Woche an.'],['DU','Versprochen! … Wann ist eigentlich Pause?']],()=>{
      S.registry.set('k3',{time:S.gsec});S.scene.start('end',{ch:3,arrival:S.gsec,hits:S.hits,thrown:S.thrown,lost:S.lost,tries:S.tries,wrong:S.wrong})});
  }
  // Zusatzaufgaben-Regen: erst deutliche Warnung (Alarmton, blinkende „!“ oben und Schatten am Boden), dann fallen die Hefte
  rainWarn(){const S=this;S.msg('ACHTUNG! ZUSATZAUFGABEN-REGEN! UNTER DEN TISCH!',2000);S.say('Moment … ich hab da noch Zusatzaufgaben!',1600);
    for(let i=0;i<3;i++){snd(990,.1,'square',.05,0,i*.25);snd(740,.1,'square',.05,0,i*.25+.12)}
    const xs=[];for(let i=0;i<8;i++)xs.push(Phaser.Utils.Array.GetRandom([20,50,140,215,290,60+Math.random()*220]));
    const marks=[];for(const x of xs){const w=S.add.text(x,80,'!',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:2,y:1}}).setOrigin(.5,0).setDepth(13);
      const sh=S.add.rectangle(x,GROUND-1,12,2,0x1d1a17,.35).setDepth(5);S.tweens.add({targets:[w,sh],alpha:.25,duration:140,yoyo:true,repeat:-1});marks.push([w,sh])}
    const tok=S.tries;xs.forEach((x,i)=>S.time.delayedCall(1300+i*170,()=>{const[w,sh]=marks[i];w.destroy();S.tweens.killTweensOf(sh);sh.setAlpha(.45);
      if(!S.fight||S.stage!==2||S.tries!==tok){sh.destroy();return}const z=S.shots.create(x,-10,'zusatz');z.setVelocity(0,40);z.setAngularVelocity(Phaser.Math.Between(-90,90));z.body.setSize(10,12);z.shadow=sh}))}
  msg(s,ms=1400){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  spawnWord(){
    const S=this,ok=Math.random()<.6,w=ok?Phaser.Utils.Array.GetRandom(KONJ_OK):Phaser.Utils.Array.GetRandom(KONJ_BAD);
    const x=40+Math.random()*250,y=GROUND-14-Math.random()*70;
    const t=S.add.text(x,y,w,{fontFamily:F,fontSize:'8px',color:'#f4f4f4',backgroundColor:'#2f5a48',padding:{x:2,y:2}}).setOrigin(.5).setDepth(11);t.ok=ok;t.life=6;t.by=y;t.ph=Math.random()*6;t.vx=(Math.random()-.5)*20;S.words.push(t);
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000,inp=S.readInput();S.drawHud(time);
    if(S.dialog||S.paused)return;
    const p=S.p,body=p.body,onG=body.blocked.down||body.touching.down;S.coyote=onG?.1:S.coyote-dt;if(onG)S.jumps=0;
    const dir=(inp.r?1:0)-(inp.l?1:0);if(dir)S.face=dir;
    body.velocity.x+=(dir*110-body.velocity.x)*(1-Math.pow(1-(onG?.35:.18),dt*60));
    const jp=inp.a&&!S.prevJump;S.prevJump=inp.a;S.jbuf=jp?.13:S.jbuf-dt;
    if(S.jbuf>0&&S.coyote>0){body.velocity.y=-300;S.coyote=0;S.jbuf=0;S.jumps=1;snd(520,.1,'square',.05,300)}
    else if(jp&&S.coyote<=0&&S.jumps<2){body.velocity.y=-280;S.jumps=2;snd(700,.1,'square',.05,400)}
    body.setGravityY(!inp.a&&body.velocity.y<0?900:0);
    const tp=inp.b&&!S.prevThrow;S.prevThrow=inp.b;S.cd-=dt;S.throwT-=dt;
    // Unter dem Tisch (Stufe 2): Man sitzt still und ist vor Zusatzaufgaben geschützt, kann aber nicht werfen
    const inTable=S.TABLES.some(x=>p.x>x+3&&p.x<x+37);
    S.ducking=S.stage===2&&S.fight&&inTable&&dir===0&&!inp.a&&(onG||S.ducking)&&p.y>GROUND-8;
    if(tp&&S.ducking&&S.fight){S.msg('UNTER DEM TISCH KANNST DU NICHT WERFEN!',1100);snd(200,.04,'square',.03)}
    if(tp&&!S.ducking&&S.cd>0&&S.fight&&S.stage===2){snd(200,.04,'square',.03)}
    if(tp&&!S.ducking&&S.cd<=0&&S.planes.countActive()<3&&S.fight&&S.stage===2){S.cd=BK_CD;S.thrown++;S.throwT=.15;const pl=S.planes.create(p.x+S.face*8,p.y-17,'plane');pl.setFlipX(S.face<0);pl.setVelocityX(S.face*240);pl.t0=time;snd(900,.06,'square',.04,-300)}
    else if(tp&&S.fight&&S.stage!==2&&!S.noThrowMsg){S.noThrowMsg=true;S.msg(S.stage===1?'JETZT NUR AUSWEICHEN!':'SAMMLE DIE WÖRTER!',1000);S.time.delayedCall(1500,()=>S.noThrowMsg=false)}
    for(const pl of S.planes.getChildren())if(time-pl.t0>1500)pl.destroy();
    S.inv=Math.max(0,S.inv-dt);S.runT+=dt*Math.abs(body.velocity.x)/60;
    let key='p_idle';if(!onG)key='p_jump';else if(Math.abs(body.velocity.x)>12)key=Math.floor(S.runT*3)%2?'p_r1':'p_r2';if(S.throwT>0)key='p_throw';
    // Unter dem Tisch duckt man sich (Stufe 2): die Tischplatte hält herabfallende Zusatzaufgaben ab
    if(S.ducking)key='p_duck';
    p.setTexture(key).setFlipX(S.face<0).setDepth(key==='p_duck'?2:10).setVisible(!(S.inv>0&&Math.floor(time/70)%2));
    S.cdG.clear();if(S.stage===2&&S.fight&&S.cd>0){S.cdG.fillStyle(0x1d1a17,.6).fillRect(p.x-10,p.y-p.displayHeight-6,20,3);S.cdG.fillStyle(0xffd23f).fillRect(p.x-10,p.y-p.displayHeight-6,20*(1-S.cd/BK_CD),3)}
    S.phone.setPosition(S.b.x+11,S.b.y-44);
    if(!S.fight)return;
    S.gsec+=dt*3;S.atk-=dt;
    const pb=p.getBounds(),pr=new Phaser.Geom.Rectangle(pb.x+4,pb.y+3,pb.width-8,pb.height-4);
    if(S.stage===1){S.t1-=dt;
      // wird im Lauf der Stufe immer schneller: kürzere Abstände, schnellere Sprüche, öfter zwei oder drei auf einmal
      const pg=Phaser.Math.Clamp(1-S.t1/BK_T1,0,1);S.b.x=330+Math.sin(time/(700-300*pg))*(16+14*pg);
      if(S.atk<=0){S.atk=2.5-1.35*pg;const ls=Phaser.Utils.Array.Shuffle([0,1,3]),fast=Math.round(pg*50);S.spruch(fast,ls[0]);
        if(pg>.25&&Math.random()<pg)S.time.delayedCall(700,()=>S.fight&&S.stage===1&&S.spruch(fast,ls[1]));
        if(pg>.7&&Math.random()<pg-.4)S.time.delayedCall(1300,()=>S.fight&&S.stage===1&&S.spruch(fast,ls[2]))}
      if(S.t1<=0){S.endStage1();return}}
    if(S.stage===2){S.call+=dt*2.2;if(S.call>=100){S.callFail();return}S.b.x=330+Math.sin(time/900)*24;
      if(S.atk<=0){S.atk=1.6;S.atkN++;const k=S.atkN%3;
        if(k===1)S.spruch(10);
        else if(k===2){for(let i=0;i<2;i++){const s=S.shots.create(S.b.x-20,GROUND-50,'klassenbuch');s.setVelocity(-(90+Math.random()*120),-(170+Math.random()*80));s.setAngularVelocity(-300);s.body.setSize(12,8)}S.say('Das kommt ins Klassenbuch!',1000);snd(250,.15,'square',.05,-100)}
        else{S.atk=2.6;S.rainWarn()}}}
    if(S.stage===3){S.check+=dt*(100/38);if(S.check>=100){S.hwFail();return}
      S.b.x=330-(330-128)*(S.check/100);S.b.setFlipX(true);
      S.spawnT-=dt;if(S.spawnT<=0){S.spawnT=.9;if(S.words.length<7)S.spawnWord()}
      if(S.atk<=0){S.atk=3.2;S.spruch(0)}
      for(const w of S.words.slice()){w.life-=dt;w.x+=w.vx*dt;w.y=w.by+Math.sin(time/400+w.ph)*6;w.setAlpha(w.life<1?w.life:1);
        if(Phaser.Geom.Intersects.RectangleToRectangle(pr,w.getBounds())){S.words.splice(S.words.indexOf(w),1);
          if(w.ok){S.hw++;S.msg(w.text.toUpperCase()+' – RICHTIG!',700);snd(784,.08);snd(1046,.1,'square',.05,0,.08);S.spark(w.x,w.y,0x3fd16b);if(S.hw>=6){w.destroy();S.win();return}}
          else{S.wrong++;S.check=Math.min(99,S.check+10);S.msg(w.text.toUpperCase()+'? INDIKATIV!',900);S.say('Indikativ? Ich hör wohl nicht richtig!',1000);snd(160,.2,'sawtooth',.06,-60);S.cameras.main.shake(100,.006)}
          w.destroy();continue}
        if(w.life<=0){S.words.splice(S.words.indexOf(w),1);w.destroy()}}}
    for(const t of S.bubbles.slice()){t.x+=t.vx*dt;const tb=Phaser.Geom.Rectangle.Inflate(t.getBounds(),-3,-1);
      if(S.inv<=0&&Phaser.Geom.Intersects.RectangleToRectangle(pr,tb)){S.hurt();if(!S.fight||!t.active)break;t.setBackgroundColor('#ff6b5e');S.bubbles.splice(S.bubbles.indexOf(t),1);S.tweens.add({targets:t,alpha:0,y:t.y-10,duration:400,onComplete:()=>t.destroy()});continue}
      if(tb.right<0){t.destroy();S.bubbles.splice(S.bubbles.indexOf(t),1)}}
    for(const s of S.shots.getChildren())if(s.shadow&&s.y>GROUND-4){s.shadow.destroy();s.shadow=null}
  }
  drawHud(time){
    const S=this,g=S.hud;g.clear();g.fillStyle(0x1d1a17,.85);g.fillRect(4,4,34,13);g.fillRect(GW-80,3,77,24);g.fillRect(GW/2-20,2,40,13);
    S.hearts.forEach((h,i)=>h.setTexture(i<S.hp?'heart':'heart0'));
    const late=S.gsec>600;S.tTime.setText(fmt(S.gsec)).setColor(late?'#ff6b5e':'#fff');S.tBell.setText(late?'ZU SPÄT!':'KLINGEL 08:00');
    if(!S.fight)return;
    g.fillStyle(0x1d1a17,.85).fillRect(GW/2-110,24,220,24);g.fillStyle(0x444444);
    if(S.stage===1){S.tBars.setText(`STUFE 1/3: AUSWEICHEN!   ${Math.max(0,Math.ceil(S.t1))} S`);g.fillRect(GW/2-106,36,212,6);g.fillStyle(0x5ab8e6).fillRect(GW/2-106,36,212*Math.max(0,S.t1)/BK_T1,6)}
    if(S.stage===2){S.tBars.setText('STUFE 2/3: ÜBERZEUGT     ELTERN-ANRUF');g.fillRect(GW/2-106,36,100,6).fillRect(GW/2+6,36,100,6);g.fillStyle(0x3fd16b).fillRect(GW/2-106,36,S.conv,6);g.fillStyle(S.call>75?(Math.floor(time/150)%2?0xe33333:0xffd23f):0xffd23f).fillRect(GW/2+6,36,Math.min(100,S.call),6)}
    if(S.stage===3){S.tBars.setText(`STUFE 3/3: HAUSAUFGABE ${S.hw}/6   BECKER KOMMT`);g.fillRect(GW/2-106,36,100,6).fillRect(GW/2+6,36,100,6);g.fillStyle(0x3fd16b).fillRect(GW/2-106,36,100*S.hw/6,6);g.fillStyle(S.check>75?0xe33333:0xffd23f).fillRect(GW/2+6,36,Math.min(100,S.check),6)}
  }
}
for(const m of['makeInput','readInput','toggleMusic','setPause','startDialog','showLine','advance'])Becker.prototype[m]=Level.prototype[m];
