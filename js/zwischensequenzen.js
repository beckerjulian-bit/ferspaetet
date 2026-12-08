// FERspätet! – Zwischensequenzen
// Szene `Cut`: kurze animierte Szenen zwischen den Kapiteln (Intro, alle Übergänge, Ende).
// Aufruf: scene.start('cut',{id:'k2',next:'sek'}). Antippen beschleunigt Sprechblasen, „ÜBERSPRINGEN“ beendet die Szene.
// Jede Szene in CUTS ist eine async-Funktion, die die Helfer der Szene benutzt (actor, walk, say, card, wait …).

function makeTexturesCut(sc){
  // Kinderzimmer am frühen Morgen (Intro)
  canv(sc,'c_zimmer',GW,GH,c=>{
    c.fillStyle='#55618a';c.fillRect(0,0,GW,GH);c.fillStyle='#4b567c';for(let x=0;x<GW;x+=24)c.fillRect(x,0,2,160);
    c.fillStyle='#3e4766';c.fillRect(0,156,GW,4);
    // Holzboden
    c.fillStyle='#7a5236';c.fillRect(0,160,GW,56);c.fillStyle='#6a4630';for(let y=166;y<GH;y+=9)c.fillRect(0,y,GW,1);for(let y=160,i=0;y<GH;y+=9,i++)for(let x=(i%2)*30;x<GW;x+=60)c.fillRect(x,y,1,9);
    // Fenster mit Morgendämmerung und Schnee
    const wx=150,wy=34,ww=84,wh=74;c.fillStyle='#e8e4dc';c.fillRect(wx-4,wy-4,ww+8,wh+8);
    for(let i=0;i<wh;i++){const t=i/wh;c.fillStyle=`rgb(${Math.round(30+t*190)},${Math.round(44+t*90)},${Math.round(90+t*10)})`;c.fillRect(wx,wy+i,ww,1)}
    c.fillStyle='#2a3350';c.fillRect(wx,wy+wh-16,ww,16);c.fillStyle='#ffd27a';for(const[x,y]of[[8,62],[22,60],[40,63],[60,61],[72,63]])c.fillRect(wx+x,wy+y,2,2);
    c.fillStyle='#fff';for(let i=0;i<26;i++)c.fillRect(wx+(i*29)%ww,wy+(i*17)%(wh-18),1,1);
    c.fillStyle='#e8e4dc';c.fillRect(wx+ww/2-1,wy,3,wh);c.fillRect(wx,wy+wh/2-1,ww,3);c.fillStyle='#f4f6f8';c.fillRect(wx-6,wy+wh+3,ww+12,3);
    // Vorhänge
    c.fillStyle='#d9473b';c.fillRect(wx-16,wy-8,12,wh+18);c.fillRect(wx+ww+4,wy-8,12,wh+18);c.fillStyle='#b0362c';for(let x=0;x<12;x+=4){c.fillRect(wx-16+x,wy-8,1,wh+18);c.fillRect(wx+ww+4+x,wy-8,1,wh+18)}
    // Poster (Basketball) und Stundenplan
    c.fillStyle='#1d1a17';c.fillRect(262,36,40,52);c.fillStyle='#f28c28';c.beginPath();c.arc(282,58,12,0,7);c.fill();c.fillStyle='#1d1a17';c.fillRect(270,57,24,1);c.fillRect(281,46,1,24);mt(c,'DUNK',271,76,'#ffd23f');
    c.fillStyle='#f4f4f4';c.fillRect(20,40,40,30);c.fillStyle='#9aa3ad';for(let y=46;y<68;y+=5)c.fillRect(23,y,34,1);for(let x=30;x<58;x+=9)c.fillRect(x,43,1,25);
    // Tür rechts
    c.fillStyle='#c9a070';c.fillRect(318,64,46,96);c.fillStyle='#b08858';c.fillRect(322,70,38,38);c.fillRect(322,114,38,40);c.fillStyle='#ffd23f';c.fillRect(324,110,6,3);
    // Bett links
    c.fillStyle='#8a5a34';c.fillRect(12,120,8,52);c.fillRect(136,140,6,32);c.fillRect(12,152,130,10);
    c.fillStyle='#f4f4f4';c.fillRect(20,140,116,12);c.fillStyle='#e8e8ee';c.fillRect(22,132,30,10);
    c.fillStyle='#2f6fd6';c.fillRect(46,134,92,20);c.fillStyle='#1f4fa0';for(let x=50;x<136;x+=10)c.fillRect(x,134,4,20);c.fillStyle='#d9473b';for(let y=138;y<154;y+=8)c.fillRect(46,y,92,2);
    // Nachttisch
    c.fillStyle='#a8784a';c.fillRect(146,140,26,32);c.fillStyle='#8a6038';c.fillRect(146,140,26,3);c.fillRect(150,150,18,1);c.fillStyle='#ffd23f';c.fillRect(157,154,4,2);
    // Rucksack und Klamotten
    c.fillStyle='#f28c28';c.fillRect(276,146,20,22);c.fillStyle='#c96a18';c.fillRect(278,152,16,2);c.fillRect(280,158,12,8);
    c.fillStyle='#2a2f45';c.fillRect(220,164,30,5);c.fillStyle='#2f6fd6';c.fillRect(236,160,18,6)});
  // Wecker
  pix(sc,'c_wecker',['.k........k.','kk.rrrrrr.kk','..rwwwwwwr..','.rwwkwwwwwr.','.rwwkwwwwwr.','.rwwkkkwwwr.','.rwwwwwwwwr.','..rwwwwwwr..','...rrrrrr...','..k......k..'],{k:'#1d1a17',r:'#d9473b',w:'#f4f4f4'});
  // Schlafender Kopf auf dem Kissen
  pix(sc,'c_schlaf',['..hhhhh...','.hhhhhhhh.','hhhhhhhhhh','hhhssssshh','hhsssssss.','hhskkskks.','.hsssssss.','..sssss...'],{h:'#d9473b',s:'#f2c6a0',k:'#1d1a17'});
  // Mitschüler von der Seite (wie die Spielerfigur, andere Farben)
  for(const[id,col]of[['c1',{h:'#5a3a20',j:'#3fbf5a',J:'#2e9447',b:'#8a5a34'}],['c2',{h:'#1d1a17',j:'#f2c230',J:'#c99a1a',b:'#6b7075'}],['c3',{h:'#e0b040',j:'#a04fc0',J:'#7a3a96',b:'#2a2f45'}]]){
    const P=Object.assign({},PAL,col,{w:col.h,n:col.j});
    pix(sc,id+'_idle',[...HEAD,...BODY,...LEGS.idle],P);pix(sc,id+'_r1',[...HEAD,...BODY,...LEGS.r1],P);pix(sc,id+'_r2',[...HEAD,...BODY,...LEGS.r2],P)}
  // Schullogo FER als 8-Bit-Grafik: Buchstaben als dicke Pfade groß zeichnen, dann auf 70×22 Pixel rastern; zwei Quadrate (Blau hinten, Grün vorn)
  {const W=70,H=22,K=20,big=document.createElement('canvas');big.width=W*K;big.height=H*K;const b=big.getContext('2d');
    b.strokeStyle='#000';b.lineWidth=58;b.lineCap='round';b.lineJoin='round';
    const st=f=>{b.beginPath();f();b.stroke()};
    st(()=>{b.moveTo(300,190);b.quadraticCurveTo(215,125,150,215);b.lineTo(48,400)});                       // f
    st(()=>{b.moveTo(40,280);b.lineTo(640,270)});                                                           // durchgehender Querstrich
    st(()=>{b.moveTo(585,190);b.quadraticCurveTo(470,125,395,180);b.quadraticCurveTo(320,250,325,330);b.quadraticCurveTo(345,410,420,385);b.lineTo(500,345)}); // e
    st(()=>{b.moveTo(605,400);b.lineTo(680,240);b.quadraticCurveTo(740,140,830,190);b.quadraticCurveTo(880,240,790,300);b.lineTo(880,400)}); // r
    const d=b.getImageData(0,0,W*K,H*K).data,cov=(x,y)=>{let n=0;for(let j=2;j<K;j+=4)for(let i=2;i<K;i+=4)if(d[((y*K+j)*W*K+x*K+i)*4+3]>128)n++;return n/25};
    canv(sc,'fer_logo',W,H,c=>{c.fillStyle='#302783';c.fillRect(54,1,15,15);c.fillStyle='#1e9b00';c.fillRect(47,7,15,15);
      c.fillStyle='#302783';for(let y=0;y<H;y++)for(let x=0;x<46;x++)if(cov(x,y)>.42)c.fillRect(x,y,1,1)})}
  // Einkaufstüte (Herr Becker nach dem Kiosk)
  pix(sc,'c_tuete',['.k....k.','.k....k.','wwwwwwww','wrrwwrrw','wwwwwwww','wwwwwwww','wwwwwwww'],{k:'#9aa3ad',w:'#f4f4f4',r:'#d9473b'});
}

const CUT_ZIEL={sek:'k2',becker:'k3',klo:'klo',pause:'k4',mathe:'k5',englisch:'k6',pause2:'lauf',sport:'k7',informatik:'k8',finale:'k9',hs:'ende'};
// Startet die Zwischensequenz vor einer Szene (falls es eine gibt), sonst direkt die Szene
function goScene(sc,key,data){const id=CUT_ZIEL[key];if(id&&CUTS[id])sc.scene.start('cut',{id,next:key,data});else sc.scene.start(key,data)}

// ---------- Hintergründe ----------
const CUT_BG={
  zimmer(S){S.add.image(0,0,'c_zimmer').setOrigin(0);S.floor=186},
  schule(S){S.add.image(0,0,'sky').setOrigin(0);S.add.image(-60,GROUND,'schule').setOrigin(0,1);S.add.tileSprite(0,GROUND,GW,32,'pave').setOrigin(0);S.floor=GROUND},
  schuleTag(S){const g=S.add.graphics();for(let y=0;y<GROUND;y+=4){const t=y/GROUND;g.fillStyle(Phaser.Display.Color.GetColor(150+t*70,195+t*40,235+t*12)).fillRect(0,y,GW,4)}
    g.fillStyle(0xffffff,.85);for(const[x,y,w]of[[40,30,46],[200,22,60],[310,44,40]]){g.fillRect(x,y,w,8);g.fillRect(x+8,y-5,w-16,5)}
    S.add.image(-60,GROUND,'schule').setOrigin(0,1);S.add.tileSprite(0,GROUND,GW,32,'pave').setOrigin(0);S.floor=GROUND},
  strasse(S){S.add.image(0,0,'sky').setOrigin(0);S.add.image(0,96,'far').setOrigin(0);S.add.tileSprite(0,GROUND,GW,32,'pave').setOrigin(0);S.floor=GROUND},
  flur(S){for(let x=0;x<GW;x+=192)S.add.image(x,0,'flur').setOrigin(0);S.add.tileSprite(0,GROUND,GW,32,'linoleum').setOrigin(0);
    [[40,'008'],[300,'010']].forEach(([x,n])=>{S.add.image(x,GROUND,'tuer').setOrigin(0,1);S.add.image(x-13,GROUND-14,'fl_banner').setOrigin(0,1);
      S.add.text(x-7,GROUND-46,n,{fontFamily:F,fontSize:'5px',color:'#fff'}).setOrigin(.5,0);S.add.image(x+42,GROUND-60,'fl_schild').setOrigin(0,0)});
    S.add.image(120,96,'fl_kunst').setOrigin(0);S.add.image(160,100,'fl_kunst').setOrigin(0).setFlipX(true);
    S.add.image(222,90,'handyverbot').setOrigin(0);S.add.text(237,124,'HANDYS AUS!',{fontFamily:F,fontSize:'5px',color:'#e33'}).setOrigin(.5,0);S.floor=GROUND},
  klasse(S){S.add.image(0,0,'klasse').setOrigin(0);S.add.tileSprite(0,GROUND,GW,32,'linoB').setOrigin(0);
    for(const x of[86,166,236]){S.add.image(x,GROUND,'tisch').setOrigin(0,1).setDepth(12);S.add.image(x+4,GROUND,'stuhl').setOrigin(0,1).setDepth(11);S.add.image(x+22,GROUND,'stuhl').setOrigin(0,1).setDepth(11)}
    S.add.image(300,GROUND,'pult').setOrigin(0,1).setDepth(12);S.floor=GROUND},
  // Verwaltungsflur: Sekretariat und daneben das Büro der Schulleitung (Holztür mit Messingschild), Wartebank
  leitung(S){for(let x=0;x<GW;x+=192)S.add.image(x,0,'flur').setOrigin(0);S.add.tileSprite(0,GROUND,GW,32,'linoleum').setOrigin(0);
    S.add.image(30,GROUND,'sektuer').setOrigin(0,1);
    S.add.image(118,88,'fl_ebert').setOrigin(0);S.add.text(133,132,'FRIEDRICH EBERT',{fontFamily:F,fontSize:'5px',color:'#7a6a4a'}).setOrigin(.5,0);
    const g=S.add.graphics();
    // Wartebank mit Stuhlreihe
    g.fillStyle(0x3a3f48).fillRect(170,GROUND-16,70,3).fillRect(172,GROUND-13,2,13).fillRect(236,GROUND-13,2,13);g.fillStyle(0x2f6fd6);for(const x of[172,196,220])g.fillRect(x,GROUND-26,18,10);
    // Pflanze
    g.fillStyle(0xb0503c).fillRect(250,GROUND-14,12,14);g.fillStyle(0x3fa66b);for(const[x,y,r]of[[256,GROUND-22,7],[250,GROUND-30,5],[262,GROUND-32,6],[256,GROUND-40,5]])g.fillCircle(x,y,r);
    // Holztür mit Zarge und Messingschild
    const dx=290,dw=40,dh=70;g.fillStyle(0x5a3a1e).fillRect(dx-4,GROUND-dh-4,dw+8,dh+4);g.fillStyle(0x9a6a3e).fillRect(dx,GROUND-dh,dw,dh);
    g.fillStyle(0x8a5a34);g.fillRect(dx+4,GROUND-dh+6,dw-8,26).fillRect(dx+4,GROUND-dh+38,dw-8,26);g.fillStyle(0xb07a4a);g.fillRect(dx+5,GROUND-dh+7,dw-10,1).fillRect(dx+5,GROUND-dh+39,dw-10,1);
    g.fillStyle(0xd9b040).fillRect(dx+dw-8,GROUND-36,5,3);
    g.fillStyle(0xd9b040).fillRect(dx+dw/2-39,GROUND-dh-23,78,16);g.fillStyle(0x8a6a20).fillRect(dx+dw/2-39,GROUND-dh-8,78,1);
    S.add.text(dx+dw/2,GROUND-dh-15,'SCHULLEITUNGS-\nBÜRO',{fontFamily:F,fontSize:'5px',color:'#1d1a17',align:'center',lineSpacing:1}).setOrigin(.5);
    S.add.image(352,140,'feuerl').setOrigin(0);S.floor=GROUND},
  mathe(S){S.add.image(0,0,'matheraum').setOrigin(0);S.floor=198},
  englisch(S){S.add.image(0,0,'eraum').setOrigin(0);S.floor=202},
  info(S){S.add.image(0,0,'iraum').setOrigin(0);S.floor=206},
  halle(S){S.add.image(0,0,'halle').setOrigin(0);S.floor=SFL},
  schwarz(S){S.add.rectangle(0,0,GW,GH,0x10131f).setOrigin(0);S.floor=GROUND}
};

// ---------- Die Szenen ----------
const CUTS={
  // Intro: Wecker überhört, raus aus dem Bett, los
  async intro(c){
    c.bg('zimmer');play(null);
    const kopf=c.add.image(36,137,'c_schlaf').setScale(2).setDepth(5);c.actor('wecker','c_wecker',159,141,{scale:2,anim:false});
    await c.card('MONTAG, 07:51 UHR',1600);
    c.say({x:60,y:118},'Zzz … Zzz …',1400,true);await c.wait(1500);
    const biep=c.time.addEvent({delay:260,loop:true,callback:()=>{snd(2100,.08,'square',.05);if(c.A.wecker)c.A.wecker.x=159+(Math.random()<.5?-1:1)}});
    await c.say('wecker','BIEP BIEP BIEP!',1600);
    await c.say({x:60,y:118},'Nur noch fünf Minuten …',1500);
    biep.remove();if(c.A.wecker)c.A.wecker.x=159;snd(300,.08,'square',.05);
    await c.card('07:53 UHR',1100);
    await c.say({x:340,y:60},'(VON UNTEN) Bist du schon wach?! Es ist gleich acht!',2000);
    kopf.destroy();snd(500,.15,'square',.05,600);c.cam.shake(150,.01);
    c.actor('ich','p_jump',40,c.floor-30,{});c.tw(c.A.ich,{y:c.floor,duration:300,ease:'Bounce'});await c.wait(350);c.tex('ich','p_idle');
    await c.say('ich','WAS?! Schon 07:53?! Um acht klingelt es!',1800);
    await c.walk('ich',150,140);await c.say('ich','Hose … Pulli … Rucksack!',1000);
    await c.walk('ich',286,160);c.tex('ich','p_idle');await c.say('ich','Frühstück? Keine Zeit. Hol ich mir unterwegs.',1500);
    await c.walk('ich',340,170);snd(220,.1,'square',.05);c.A.ich.setVisible(false);await c.wait(300);
    await c.fade(()=>{c.clear();c.bg('strasse');play('street')});
    c.actor('ich','p_r1',-20,c.floor,{});await c.walk('ich',150,170);
    await c.say('ich','Durch die Unterführung, über die Wilhelmstraße … das schaff ich!',1700);
    await c.walk('ich',GW+30,190);
  },
  // Kapitel 1 → 2: rein durch die Glastür
  async k2(c){
    c.bg('schule');play('cut');
    c.actor('fa','boss',290,c.floor,{flip:false});c.actor('ich','p_idle',200,c.floor,{});
    await c.say('fa','Na gut. Rein mit dir. Aber du meldest dich im Sekretariat!',1900);
    await c.say('ich','Mach ich! Danke!',1000);
    c.actor('hm','hm1',GW+20,c.floor,{});await c.walk('hm',350,50,['hm1','hm2']);
    await c.say('hm','Ich schließ dann jetzt ab, ja? *klimper*',1500);
    await c.say('fa','Moment! Einer kommt noch.',1100);
    await c.walk('ich',330,120);c.A.ich.setVisible(false);snd(660,.08,'square',.04);
    await c.say('hm','Montags. Immer montags.',1300);
  },
  // Kapitel 2 → 3: durch den Flur zu B121
  async k3(c){
    c.bg('flur');play('cut');
    await c.card('RAUM B121 – DEUTSCH, HERR BECKER',1400);
    c.actor('ich','p_r1',-20,c.floor,{});c.actor('k1','c2_r1',GW+20,c.floor,{flip:true});
    c.walk('k1',-30,150,['c2_r1','c2_r2']);await c.walk('ich',150,120);
    await c.say('ich','B121 … B-Trakt, erster Stock. Wo war nochmal der B-Trakt?',1700);
    c.actor('k2','c1_idle',300,c.floor,{flip:true});
    await c.say('k2','Da lang! Und du bist voll spät, oder?',1400);
    await c.say('ich','Danke … und ja.',900);
    await c.fade(()=>{c.clear();c.bg('schwarz')});
    await c.card('*klopf klopf*',1200);
    await c.say({x:GW/2,y:120},'(HINTER DER TÜR) … UND DESHALB BRAUCHEN WIR DEN KONJUNKTIV!',1700);
    await c.say({x:GW/2,y:150},'Okay. Ganz ruhig. Herr Becker ist bestimmt gut gelaunt.',1600,false,'ich');
  },
  // Kapitel 3 → Toilettenschlüssel
  async klo(c){
    c.bg('klasse');play(null);
    c.actor('b','beck_n',330,c.floor,{});c.actor('ich','p_idle',112,c.floor,{depth:10});
    await c.say('b','Also: Wenn ich pünktlich gewesen wäre, hätte ich … na?',1700);
    snd(90,.5,'sawtooth',.05,-30);c.cam.shake(250,.006);await c.say('ich','*GRUMMEL*',900);
    await c.say('ich','Oh nein. Die Geflügelrolle. Und der Energy Drink …',1600);
    snd(80,.6,'sawtooth',.05,-20);c.cam.shake(300,.008);
    await c.say('b','Alles okay da hinten? Du bist ja ganz grün im Gesicht.',1700);
    c.tex('ich','p_throw');await c.say('ich','Herr Becker? Darf ich … ganz kurz … DRINGEND?',1500);
  },
  // Toilette → Kapitel 4: Gong zur großen Pause
  async k4(c){
    c.bg('klasse');play(null);
    c.actor('b','beck_n',330,c.floor,{});c.actor('ich','p_idle',112,c.floor,{depth:10});
    c.actor('k1','c1_idle',190,c.floor,{depth:10,flip:true});c.actor('k2','c3_idle',260,c.floor,{depth:10,flip:true});
    await c.say('b','… und bis morgen bildet ihr fünf Sätze im Konjunktiv II.',1700);
    await c.gong('09:35 UHR');
    c.walk('k2',-30,170,['c3_r1','c3_r2']);c.walk('k1',-30,150,['c1_r1','c1_r2']);
    await c.say('b','Halt! Ich war noch nicht fer… ach.',1300);
    c.actor('k3','c2_idle',40,c.floor,{});
    await c.say('k3','Hast du eigentlich für die Mathearbeit gelernt?',1500);
    await c.say('ich','Mathearbeit? HEUTE?!',1200);
    await c.say('k3','Nach der Pause. Viel Glück!',1100);
    c.walk('k3',-30,150,['c2_r1','c2_r2']);await c.walk('ich',-30,170);
  },
  // Kapitel 4 → 5: Gong, rein zur Mathearbeit
  async k5(c){
    c.bg('mathe');play(null);
    c.actor('au','aufs1',260,c.floor,{flip:true});
    await c.gong('09:50 UHR');
    await c.say('au','So, die Mathearbeit. Alle da? … Jemand fehlt. Wer wohl.',1700);
    await c.card('09:53 UHR',1100);
    c.actor('ich','p_r1',-20,c.floor,{});await c.walk('ich',110,190);
    await c.say('ich','*keuch* Bin da! Der Schnee … auf dem Schulhof … ganz glatt!',1700);
    await c.say('au','Drei Minuten zu spät. Zur MATHEARBEIT. Setz dich.',1600);
    await c.say('ich','(Den Spickzettel hab ich im Kopf … hoffentlich.)',1500);
  },

  // Kapitel 5 → 6: Abgabe, dann Englisch
  async k6(c){
    c.bg('mathe');play(null);
    c.actor('au','aufs1',260,c.floor,{flip:true});c.actor('ich','p_idle',110,c.floor,{});
    await c.gong('10:35 UHR');
    await c.say('au','Stifte weg! Abgabe!',1200);
    await c.say('ich','Puh. Das lief … irgendwie. Jetzt erst mal kurz durchatmen.',1600);
    await c.fade(()=>{c.clear();c.bg('englisch')});
    c.actor('pe','pepper1',300,c.floor,{flip:true});
    await c.gong('10:40 UHR');
    await c.say('pe','Good morning, everyone! Is everybody here? … Oh dear.',1700);
    await c.card('10:42 UHR',1000);
    c.actor('ich','p_r1',-20,c.floor,{});await c.walk('ich',120,190);
    await c.say('pe','You\'re late! Again!',1200);
    await c.say('ich','Sorry, Ms Pepper! The … äh … the snow!',1400);
    await c.say('pe','Lovely! At least you said it in English.',1600);
  },

  // Kapitel 6 → Lauf zum Kiosk
  async lauf(c){
    c.bg('englisch');play(null);
    c.actor('pe','pepper1',300,c.floor,{flip:true});c.actor('ich','p_idle',120,c.floor,{});
    await c.gong('11:25 UHR');
    await c.say('pe','Goodbye, everyone! See you tomorrow! On time, please.',1600);
    c.actor('k1','c3_r1',-20,c.floor,{});await c.walk('k1',70,170,['c3_r1','c3_r2']);
    await c.say('k1','Hey! Du hast heute KIOSK-DIENST! Die Schlange ist schon riesig!',1800);
    await c.say('ich','KIOSK-DIENST?! Der Kiosk ist ganz unten am Laubengang!',1700);
    await c.say('pe','Hurry up! You\'ll be late!',1200);
    await c.say('ich','Ich weiß. Ich bin IMMER zu spät.',1300);
  },

  // Kiosk → Kapitel 7: Turnhalle
  async k7(c){
    c.bg('halle');play(null);
    c.actor('ag','agil1',300,c.floor,{flip:true});
    await c.gong('11:40 UHR');
    for(let i=0;i<6;i++)snd(2600+(i%2)*300,.07,'square',.04,0,i*.08);
    await c.say('ag','*TRILLER* Alle aufstellen! … Da fehlt doch noch jemand?',1700);
    await c.card('11:44 UHR',1000);
    c.actor('ich','p_r1',-20,c.floor,{});await c.walk('ich',130,190);
    await c.say('ich','Hier! Umziehen hat gedauert. Ich hab noch Waffelkrümel an den Händen …',1800);
    await c.say('ag','Vier Minuten zu spät! Aber gut: Krümel an den Händen – dann klebt der Ball besser!',1900);
  },

  // Kapitel 7 → 8: Informatik, natürlich wieder zu spät
  async k8(c){
    c.bg('info');play(null);
    c.actor('by','byte1',150,c.floor,{flip:true});
    await c.gong('12:30 UHR');
    await c.say('by','So, Rechner hochfahren! Alle da? … Fast alle.',1600);
    await c.card('12:33 UHR',1000);
    c.actor('ich','p_r1',-20,c.floor,{});await c.walk('ich',90,190);
    await c.say('ich','Sorry! Umkleide … Schnürsenkel … Knoten!',1500);
    await c.say('by','Hast du es schon mal mit Aus- und wieder Einschalten probiert?',1800);
    await c.say('by','Setz dich. Robbi wartet schon. Der ist übrigens immer pünktlich.',1800);
  },
  // Kapitel 8 → Finale: zum Büro der Schulleitung
  async k9(c){
    c.bg('leitung');play(null);
    await c.gong('13:15 UHR');
    c.actor('ich','p_r1',-20,c.floor,{});await c.walk('ich',266,110);c.tex('ich','p_idle');
    await c.say('ich','Büro der Schulleitung. Pünktlich. Ausnahmsweise.',1700);
    for(let i=0;i<3;i++){snd(180,.06,'square',.06,0,i*.18);}
    await c.say({x:330,y:120},'*klopf klopf klopf*',1000);
    await c.say({x:330,y:110},'HEREIN!',1000);
    await c.say('ich','Okay. Tief durchatmen.',1200);
    await c.say({x:330,y:100},'Ah, da bist du ja. Die Akte ist schon ganz schön dick.',1900);
    await c.say('ich','Die Akte?! Ich bin doch erst seit heute Morgen zu spät …',1900);
    await c.walk('ich',310,60);c.A.ich.setVisible(false);snd(660,.08,'square',.04);
  },
  // Finale → Highscore: Schulschluss, nächster Morgen
  async ende(c){
    c.bg('schuleTag');play('cut');
    await c.card('13:26 UHR',1000);
    c.actor('ich','p_r1',330,c.floor,{flip:true});await c.walk('ich',200,90);c.tex('ich','p_idle');
    c.actor('b','beck_n',GW+20,c.floor,{});const t=c.add.image(0,0,'c_tuete').setScale(2).setDepth(21);
    c.time.addEvent({delay:16,loop:true,callback:()=>{if(c.A.b)t.setPosition(c.A.b.x-12,c.A.b.y-22)}});
    await c.walk('b',270,60,null);
    await c.say('b','Na? Was für ein Tag. Morgen pünktlich?',1500);
    await c.say('ich','Ganz bestimmt, Herr Becker! Versprochen!',1400);
    await c.say('b','Interessant. Das habe ich noch nie gehört.',1600);
    await c.walk('b',-40,60,null);
    await c.fade(()=>{c.clear();c.bg('schwarz');play(null)});
    await c.card('DIENSTAG, 07:51 UHR',1500);
    const biep=c.time.addEvent({delay:260,loop:true,callback:()=>snd(2100,.08,'square',.05)});
    await c.say({x:GW/2,y:110},'BIEP BIEP BIEP!',1300);await c.say({x:GW/2,y:150},'Keine Schlummertaste? … Dann eben Kissen drauf.',1700);biep.remove();
    await c.card('FERSPÄTET …\nSCHON WIEDER?',2000);
  }
};

class Cut extends Phaser.Scene{
  constructor(){super('cut')}
  create(d){
    const S=this;window.__zsCut=S;S.tok=(S.tok||0)+1;S.events.once('shutdown',()=>{S.alive=false;S.tok++});S.id=d.id;S.next=d.next;S.ndata=d.data;S.A={};S.alive=true;S.waiter=null;S.objs=[];S.cam=S.cameras.main;S.floor=GROUND;
    S.layer=S.add.container(0,0);
    // Kinobalken, Überspringen, Hinweis
    const ui=S.add.graphics().setDepth(90);ui.fillStyle(0x000000).fillRect(0,0,GW,12).fillRect(0,GH-12,GW,12);
    const sk=S.add.text(GW-4,2,'ÜBERSPRINGEN ▸▸',{fontFamily:F,fontSize:'6px',color:'#ffd23f',padding:{x:2,y:1}}).setOrigin(1,0).setDepth(91).setInteractive({useHandCursor:true});
    sk.on('pointerdown',(p,x,y,e)=>{e&&e.stopPropagation&&e.stopPropagation();S.finish()});
    S.hint=S.add.text(GW/2,GH-3,'ANTIPPEN: WEITER',{fontFamily:F,fontSize:'6px',color:'#9aa3ad'}).setOrigin(.5,1).setDepth(91);
    S.tweens.add({targets:S.hint,alpha:.3,duration:600,yoyo:true,repeat:-1});
    S.input.on('pointerdown',(p,over)=>{if(!over.includes(sk))S.tap()});
    S.input.keyboard.on('keydown-SPACE',()=>S.tap());S.input.keyboard.on('keydown-ENTER',()=>S.tap());S.input.keyboard.on('keydown-ESC',()=>S.finish());
    S.cam.fadeIn(250);
    const tok=S.tok;Promise.resolve().then(()=>CUTS[S.id](S)).then(()=>S.wait(400)).then(()=>{if(S.tok===tok)S.finish()});
  }
  finish(){
    const S=this;if(!S.alive)return;S.alive=false;S.waiter=null;
    S.cam.fadeOut(250,16,19,31);S.cam.once('camerafadeoutcomplete',()=>S.scene.start(S.next,S.ndata));
  }
  // ---------- Helfer für die Skripte ----------
  bg(k){CUT_BG[k](this)}
  clear(){const S=this;S.children.list.filter(o=>o.depth<90).forEach(o=>o.destroy());S.A={};S.time.removeAllEvents()}
  hold(){return new Promise(()=>{})}
  ok(tok){return this.alive&&this.tok===tok}
  wait(ms,tappable){const S=this,tok=S.tok;if(!S.alive)return S.hold();return new Promise(res=>{let done=false;const fin=()=>{if(done)return;done=true;if(S.waiter===fin)S.waiter=null;if(S.ok(tok))res()};S.time.delayedCall(ms,fin);if(tappable)S.waiter=fin})}
  tap(){const S=this;if(S.waiter)S.waiter()}
  actor(name,tex,x,y,o={}){const S=this;const a=S.add.image(x,y,tex).setOrigin(.5,1).setScale(o.scale||2).setDepth(o.depth||20);if(o.flip)a.setFlipX(true);a.base=tex;S.A[name]=a;return a}
  tex(name,k){this.A[name].setTexture(k)}
  tw(t,cfg){return this.tweens.add(Object.assign({targets:t},cfg))}
  walk(name,x,speed=80,frames){
    const S=this,a=S.A[name],tok=S.tok;if(!S.alive||!a)return S.hold();
    const fr=frames===undefined?(a.base.startsWith('p_')?['p_r1','p_r2']:[a.base,a.base]):frames;
    const left=x<a.x;
    // Sprites schauen von Haus aus nach rechts; Lehrkräfte (beck, aufs, pepper, agil, boss, hm) nach links
    const faceL=/^(beck|aufs|pepper|agil|boss|hm|byte)/.test(a.base);a.setFlipX(faceL?!left:left);
    const ev=fr?S.time.addEvent({delay:140,loop:true,callback:()=>a.setTexture(fr[(a.fi=(a.fi||0)+1)%2])}):null;
    return new Promise(res=>S.tweens.add({targets:a,x,duration:Math.abs(x-a.x)/speed*1000,onComplete:()=>{if(ev)ev.remove();if(fr&&a.active){const idle=a.base.startsWith('p_')?'p_idle':a.base.replace(/_r[12]$/,'_idle');a.setTexture(S.textures.exists(idle)?idle:a.base)}if(S.ok(tok))res()}}));
  }
  // Sprechblase über einer Figur (Name) oder an einer Stelle ({x,y}); wartet ms oder bis man antippt
  say(who,txt,ms=1500,noWait,voice){
    const S=this,tok=S.tok;if(!S.alive)return S.hold();
    let x,y;if(typeof who==='string'){const a=S.A[who];if(!a)return S.hold();x=a.x;y=a.y-a.displayHeight-6}else{x=who.x;y=who.y}
    const t=S.add.text(0,0,'',{fontFamily:F,fontSize:'8px',color:'#1d1a17',lineSpacing:3,wordWrap:{width:170},padding:{x:5,y:4}}).setOrigin(.5,1).setDepth(60);
    t.setText(txt);const w=t.width,h=t.height;t.setText('');
    const bx=Math.round(Phaser.Math.Clamp(x,w/2+4,GW-w/2-4)),by=Math.round(Math.max(h+16,y));t.setOrigin(0,0).setFixedSize(w,h).setPosition(Math.round(bx-w/2),by-h);
    const g=S.add.graphics().setDepth(59);g.fillStyle(0x1d1a17).fillRect(bx-w/2-1,by-h-1,w+2,h+2);g.fillStyle(0xffffff).fillRect(bx-w/2,by-h,w,h);
    if(typeof who==='string'){const tx=Phaser.Math.Clamp(x,bx-w/2+6,bx+w/2-6);g.fillStyle(0xffffff).fillTriangle(tx-4,by-1,tx+4,by-1,tx,by+5)}
    let n=0;const ev=S.time.addEvent({delay:24,repeat:txt.length-1,callback:()=>{n++;t.setText(txt.slice(0,n));if(n%3===0)snd(typeof who==='string'||voice?720:520,.03,'square',.02)}});
    const kill=()=>{ev.remove();t.destroy();g.destroy()};
    if(noWait){S.time.delayedCall(ms+txt.length*24,kill);return Promise.resolve()}
    return new Promise(res=>{
      const fin=()=>{if(n<txt.length){ev.remove();n=txt.length;t.setText(txt);S.waiter=fin;return}S.waiter=null;kill();if(S.ok(tok))res()};
      S.waiter=fin;S.time.delayedCall(txt.length*24+ms,()=>{if(S.waiter===fin){n=txt.length;fin()}})});
  }
  // Einblendung mitten im Bild (Uhrzeit, Ort, Geräusch)
  card(txt,ms=1400){
    const S=this;if(!S.alive)return S.hold();
    const t=S.add.text(GW/2,GH/2,txt,{fontFamily:F,fontSize:'12px',color:'#ffd23f',stroke:'#1d1a17',strokeThickness:5,align:'center'}).setOrigin(.5).setDepth(80).setAlpha(0);
    S.tweens.add({targets:t,alpha:1,duration:200});
    return S.wait(ms,true).then(()=>{S.tweens.add({targets:t,alpha:0,duration:200,onComplete:()=>t.destroy()})});
  }
  gong(time){const S=this;[659,523,587,392].forEach((f,i)=>snd(f,.7,'triangle',.08,0,i*.45));S.cam.flash(200,255,255,255);return S.card('GONG!  '+time,1600)}
  fade(mid){const S=this,tok=S.tok;if(!S.alive)return S.hold();return new Promise(res=>{S.cam.fadeOut(250,16,19,31);S.cam.once('camerafadeoutcomplete',()=>{if(!S.ok(tok))return;mid();S.cam.fadeIn(250);S.time.delayedCall(260,()=>{if(S.ok(tok))res()})})})}
}
