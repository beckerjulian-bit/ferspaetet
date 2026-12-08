// FERspätet! – Kapitel 2: Sekretariat
// Szene `Sek` (Flur + Dialogspiel).

// ================= KAPITEL 2: SEKRETARIAT =================
function makeTextures2(sc){
  const sec=(mouth,brow)=>['......hhhhhh........','.....hhhhhhhh.......','....hhhhhhhhhh......',brow||'....hhssssssshh.....','....hsgggsgggsh.....','....hsgwgsgwgsh.....','....hsgggsgggsh.....','....hhssssssshh.....',...mouth,'......sssssss.......','....ccccwwwcccc.....','...ccccccwcccccc....','..ccccccccccccccc...','..cccccccccccccccc..','..ccCcccccccccCccc..','..ccCcccccccccCccc..','..ccCcccccccccCccc..','..ccCcccccccccCccc..'];
  const SP={h:'#7a4a2a',s:'#f2c6a0',g:'#1d1a17',w:'#fff',k:'#1d1a17',c:'#d77fa1',C:'#b05f82',r:'#c0392b'};
  pix(sc,'sec_n',sec(['....hhsskkksshh.....','.....hsssssssh......']),SP);
  pix(sc,'sec_h',sec(['....hhskssskshh.....','.....hsskkkssh......']),SP);
  pix(sc,'sec_a',sec(['....hhsssssssshh....','.....hsskkkssh......'],'....hhkksskkhhh.....'),SP);
  // Flur
  // Flur vor dem Sekretariat (nach Fotos): cremefarbene Wände, runde Deckenleuchten, dunkle Türen mit gelber Zarge,
  // orange Raumschilder, gelbe Türschilder, Bilder: Friedrich Ebert im Goldrahmen, Gründungsurkunde, Kunst der Klassen
  canv(sc,'flur',192,GROUND,c=>{c.fillStyle='#f4ecd6';c.fillRect(0,0,192,GROUND);c.fillStyle='#fbf6e8';c.fillRect(0,0,192,16);c.fillStyle='#e6dcc0';c.fillRect(0,16,192,2);
    for(const x of[48,144]){c.fillStyle='rgba(255,250,220,.55)';c.beginPath();c.ellipse(x,10,26,9,0,0,7);c.fill();c.fillStyle='#fffdf2';c.beginPath();c.ellipse(x,8,14,4,0,0,7);c.fill();c.fillStyle='#e8e2d0';c.fillRect(x-14,8,28,1)}
    c.fillStyle='#ece2c6';c.fillRect(0,174,192,10);c.fillStyle='#d8ccae';c.fillRect(0,174,192,1)});
  canv(sc,'tuer',36,66,c=>{c.fillStyle='#e8b820';c.fillRect(0,0,36,66);c.fillStyle='#c99a10';c.fillRect(0,0,36,2);c.fillStyle='#3a3430';c.fillRect(4,4,28,62);c.fillStyle='#4a423c';c.fillRect(4,4,2,62);c.fillStyle='#c9ced4';c.fillRect(26,34,5,2);c.fillRect(27,36,2,3)});
  canv(sc,'fl_banner',12,46,c=>{c.fillStyle='#f0a050';c.fillRect(0,0,12,46);c.fillStyle='#fff';c.beginPath();c.arc(6,6,4,0,7);c.fill();mt(c,'A',5,4,'#f0a050');c.fillRect(1,11,10,1);c.fillStyle='#fff';c.fillRect(5,30,2,2);c.fillRect(4,32,4,5);c.fillRect(5,37,1,3);c.fillRect(6,37,1,3)});
  canv(sc,'fl_schild',16,14,c=>{c.fillStyle='#b8b2a4';c.fillRect(0,0,16,14);c.fillStyle='#f2c430';c.fillRect(1,1,14,12);c.fillStyle='#7a5a10';c.fillRect(4,4,8,1);c.fillRect(3,8,10,1)});
  canv(sc,'fl_ebert',30,40,c=>{c.fillStyle='#1d1a17';c.fillRect(0,0,30,40);c.fillStyle='#c9a240';c.fillRect(1,1,28,38);c.fillStyle='#e8cf78';for(let x=2;x<28;x+=3)c.fillRect(x,2,1,1);c.fillStyle='#efe8d8';c.fillRect(4,4,22,32);
    c.fillStyle='#8a8a86';c.fillRect(7,7,16,26);c.fillStyle='#6a6a66';c.fillRect(7,26,16,7);c.fillStyle='#2e2e2c';c.fillRect(9,25,12,8);c.fillStyle='#d8d6d0';c.fillRect(13,25,4,4);
    c.fillStyle='#c8c4bc';c.fillRect(11,12,8,9);c.fillStyle='#4a4846';c.fillRect(10,10,10,3);c.fillRect(11,18,8,5);c.fillRect(12,23,6,2);c.fillStyle='#2e2e2c';c.fillRect(12,15,2,1);c.fillRect(16,15,2,1);c.fillStyle='#c8c4bc';c.fillRect(13,19,4,1)});
  canv(sc,'fl_text',26,36,c=>{c.fillStyle='#d8d4cc';c.fillRect(0,0,26,36);c.fillStyle='#fff';c.fillRect(1,1,24,34);c.fillStyle='#b0aca4';for(let y=7;y<30;y+=3)c.fillRect(5,y,16-(y%2)*4,1);c.fillStyle='#8a867e';c.fillRect(6,4,14,1)});
  canv(sc,'fl_urkunde',30,46,c=>{c.fillStyle='#d8d4cc';c.fillRect(0,0,30,46);c.fillStyle='#f0dcae';c.fillRect(2,2,26,38);c.fillStyle='#6a4a2a';c.fillRect(6,4,18,2);
    for(let y=9;y<36;y+=4){c.fillStyle='#b8302a';c.fillRect(4,y,2,3);c.fillStyle='#8a6a4a';c.fillRect(7,y,18,1);c.fillRect(7,y+2,15,1)}
    c.fillStyle='#b8302a';c.fillRect(20,38,4,8);c.fillStyle='#d9a020';c.beginPath();c.arc(22,38,3,0,7);c.fill()});
  canv(sc,'fl_kunst',28,34,c=>{c.fillStyle='#6e737a';c.fillRect(0,0,28,34);c.fillStyle='#fff';c.fillRect(2,2,24,30);const r=rng(11),cs=['#f2c430','#3fa66b','#2f6fd6','#d9473b','#8a4fbf','#9fe0ff'];for(let i=0;i<14;i++){c.fillStyle=cs[i%6];c.fillRect(4+Math.floor(r()*18),4+Math.floor(r()*22),4,4)}});
  canv(sc,'sektuer',48,72,c=>{c.fillStyle='#1d1a17';c.fillRect(0,0,48,10);mt(c,'SEKRETARIAT',2,3,'#ffd23f');c.fillStyle='#e8e2d6';c.fillRect(4,12,40,60);c.fillStyle='#f4f4f4';c.fillRect(7,15,34,57);c.fillStyle='#bfdcef';c.fillRect(10,18,28,24);c.fillStyle='#f4f4f4';c.fillRect(23,18,2,24);c.fillStyle='#9aa3ad';c.fillRect(34,44,3,10);c.fillStyle='#fff';c.fillRect(10,46,20,10);mt(c,'BITTE',11,47,'#d9473b');c.fillStyle='#ffd23f';c.fillRect(10,58,20,4)});
  canv(sc,'pinnwand',56,36,c=>{c.fillStyle='#8a5a3a';c.fillRect(0,0,56,36);c.fillStyle='#c49a6c';c.fillRect(2,2,52,32);const r=rng(8),cs=['#fff','#ffd23f','#9fe0ff','#ffb3c7'];for(let i=0;i<9;i++){c.fillStyle=cs[i%4];c.fillRect(4+Math.floor(r()*40),4+Math.floor(r()*20),10,10);c.fillStyle='#d9473b';c.fillRect(8+Math.floor(r()*40),5+Math.floor(r()*20),2,2)}});
  canv(sc,'handyverbot',30,30,c=>{c.fillStyle='#fff';c.fillRect(0,0,30,30);c.fillStyle='#1d1a17';c.fillRect(11,6,8,16);c.fillStyle='#9fc6e8';c.fillRect(12,8,6,11);c.strokeStyle='#e33';c.lineWidth=2;c.beginPath();c.arc(15,14,11,0,7);c.stroke();c.beginPath();c.moveTo(7,6);c.lineTo(23,22);c.stroke();mt(c,'NEIN!',5,24,'#e33')});
  canv(sc,'schaukasten',64,40,c=>{c.fillStyle='#6e737a';c.fillRect(0,0,64,40);c.fillStyle='#bfdcef';c.fillRect(2,2,60,36);for(const [x,h] of[[8,18],[22,24],[38,14],[50,20]]){c.fillStyle='#ffd23f';c.fillRect(x,36-h,6,h-6);c.fillRect(x-2,36-h-4,10,5);c.fillStyle='#8a5a3a';c.fillRect(x-1,32,8,4)}});
  canv(sc,'feuerl',8,18,c=>{c.fillStyle='#e33';c.fillRect(1,4,6,14);c.fillStyle='#1d1a17';c.fillRect(2,0,4,4);c.fillRect(6,1,2,6)});
  canv(sc,'eimer',18,22,c=>{c.fillStyle='#8a5a3a';c.fillRect(12,0,2,14);c.fillStyle='#d8d2c0';c.fillRect(8,10,10,4);c.fillStyle='#2f6fd6';c.fillRect(1,10,14,12);c.fillStyle='#1f4fa0';c.fillRect(1,10,14,2);c.fillStyle='#9fe0ff';c.fillRect(3,12,10,1)});
  canv(sc,'warnschild',14,20,c=>{c.fillStyle='#ffd23f';c.beginPath();c.moveTo(1,20);c.lineTo(7,0);c.lineTo(13,20);c.fill();c.fillStyle='#1d1a17';c.fillRect(6,6,2,7);c.fillRect(6,15,2,2)});
  canv(sc,'rucksaecke',28,14,c=>{const cs=['#e2483d','#2f6fd6','#3fa66b'];cs.forEach((col,i)=>{c.fillStyle=col;c.fillRect(i*9,2+(i%2)*2,10,12-(i%2)*2);c.fillStyle='#1d1a17';c.fillRect(i*9+2,4+(i%2)*2,6,1)})});
  canv(sc,'wet',32,3,c=>{c.fillStyle='#9fe0ff';c.fillRect(0,0,32,2);c.fillStyle='#fff';c.fillRect(4,0,6,1);c.fillRect(20,1,5,1)});
  canv(sc,'linoleum',32,32,c=>{c.fillStyle='#b9a98a';c.fillRect(0,0,32,32);c.fillStyle='#a8977a';c.fillRect(0,0,32,2);c.fillRect(0,16,32,1);c.fillRect(16,0,1,32);c.fillStyle='#c9b99a';c.fillRect(5,6,2,1);c.fillRect(22,24,3,1)});
  // Sekretariat
  canv(sc,'sekbg',GW,GH,c=>{c.fillStyle='#dfe8d6';c.fillRect(0,0,GW,GH);c.fillStyle='#c9d4bf';c.fillRect(0,0,GW,10);c.fillStyle='#b9a98a';c.fillRect(0,176,GW,40);c.fillStyle='#a8977a';for(let x=0;x<GW;x+=32)c.fillRect(x,176,1,40);c.fillRect(0,176,GW,2);
    c.fillStyle='#f4f4f4';c.fillRect(14,24,90,70);c.fillStyle='#9fc6e8';c.fillRect(18,28,82,62);c.fillStyle='#e8eef6';for(let y=30;y<88;y+=4)c.fillRect(18,y,82,2);c.fillStyle='#fff';c.fillRect(18,86,82,4);
    c.fillStyle='#8a5a3a';c.fillRect(300,30,76,4);c.fillRect(300,62,76,4);c.fillRect(300,94,76,4);const oc=['#d9473b','#2f6fd6','#3fa66b','#ffd23f','#8a4fbf','#f28c28'];for(let s=0;s<3;s++)for(let k=0;k<9;k++){c.fillStyle=oc[(k+s*2)%6];c.fillRect(302+k*8,10+s*32,7,20);c.fillStyle='#fff';c.fillRect(304+k*8,14+s*32,3,6)}
    c.fillStyle='#fff';c.beginPath();c.arc(200,30,13,0,7);c.fill();c.strokeStyle='#1d1a17';c.lineWidth=2;c.stroke();c.fillStyle='#1d1a17';c.fillRect(199,20,2,11);c.fillRect(199,29,8,2);
    c.fillStyle='#c49a6c';c.fillRect(126,50,60,40);c.fillStyle='#8a5a3a';c.strokeStyle='#8a5a3a';c.lineWidth=2;c.strokeRect(126,50,60,40);const pc=['#fff','#ffd23f','#9fe0ff'];for(let i=0;i<6;i++){c.fillStyle=pc[i%3];c.fillRect(130+(i%3)*18,54+Math.floor(i/3)*17,14,13)}
    c.fillStyle='#d9d4c8';c.fillRect(20,128,52,48);c.fillStyle='#b8b2a4';c.fillRect(20,128,52,8);c.fillStyle='#4a4a52';c.fillRect(26,140,24,6);c.fillStyle='#3fd16b';c.fillRect(58,140,6,4);c.fillStyle='#fff';c.fillRect(30,120,32,8);
    });
  canv(sc,'tresen',236,70,c=>{c.fillStyle='#c49a6c';c.fillRect(0,6,236,64);c.fillStyle='#a87d50';for(let x=0;x<236;x+=20)c.fillRect(x,14,1,56);c.fillStyle='#e8d7bd';c.fillRect(0,0,236,8);c.fillStyle='#8a6232';c.fillRect(0,8,236,2);
    c.fillStyle='#ffd23f';c.fillRect(20,-0,0,0);});
  canv(sc,'tischkram',236,30,c=>{c.fillStyle='#b5603f';c.fillRect(206,18,14,12);c.fillStyle='#3f7a3a';for(const [x,y,r] of[[213,12,7],[207,15,5],[219,14,5],[213,5,4]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.fillStyle='#2a2a2e';c.fillRect(150,0,44,26);c.fillStyle='#4a4a52';c.fillRect(166,26,12,4);c.fillStyle='#fff';c.fillRect(30,16,14,14);c.fillStyle='#d9473b';c.fillRect(32,18,10,3);c.fillStyle='#1d1a17';c.fillRect(54,20,22,10);c.fillRect(52,18,6,4);c.fillRect(72,18,6,4);c.fillStyle='#ffd23f';c.beginPath();c.arc(12,26,5,Math.PI,0);c.fill();c.fillStyle='#1d1a17';c.fillRect(11,19,2,2)});
}

function makeTextures3(sc){
  // Schnurloses Mobilteil (kein Headset!), mit Hand, wird ans Ohr gehalten
  pix(sc,'hoerer',['.kkkk.','kgkgkk','kkkkkk','kddddk','kddddk','kkkkkk','klklkk','kkkkkk','sklkls','ssssss','.ssss.'],{k:'#2a2f38',g:'#5a6070',d:'#9fe0a0',l:'#8a929c',s:'#f2c6a0'});
  canv(sc,'planer',220,120,c=>{c.fillStyle='#1f4fa0';c.fillRect(0,0,220,120);c.fillStyle='#fffbe8';c.fillRect(6,6,102,108);c.fillRect(112,6,102,108);c.fillStyle='#d9d2bd';c.fillRect(108,6,4,108);
    mt(c,'STUNDENPLAN',14,12,'#1d1a17');c.fillStyle='#9fc6e8';for(let r=0;r<7;r++)c.fillRect(12,24+r*12,90,1);for(let k=0;k<6;k++)c.fillRect(12+k*18,24,1,72);mt(c,'MO DI MI DO FR',20,26,'#9aa3ad');
    c.fillStyle='#d9473b';c.beginPath();c.arc(70,66,8,0,7);c.fill();c.fillStyle='#fffbe8';c.beginPath();c.arc(70,66,6,0,7);c.fill();c.fillStyle='#d9473b';c.fillRect(66,63,2,2);c.fillRect(72,63,2,2);c.fillRect(66,69,8,1);
    mt(c,'GEFLÜGELROLLE!!!',118,16,'#d9473b');c.fillStyle='#2f6fd6';c.fillRect(140,40,6,30);c.beginPath();c.moveTo(136,40);c.lineTo(143,26);c.lineTo(150,40);c.fill();c.fillStyle='#f28c28';c.fillRect(140,70,6,6);
    mt(c,'TODO:',158,44,'#1d1a17');mt(c,'- PLANER',158,52,'#1d1a17');mt(c,'  PFLEGEN',158,60,'#1d1a17');mt(c,'(IRGENDWANN)',158,68,'#9aa3ad');c.fillStyle='#ffd23f';c.fillRect(120,96,40,10);mt(c,'NIX DA',126,98,'#1d1a17')});
}

// ---------- Kapitel 2: feste Szenenfolge ----------
const EXCUSES=['Ein Eichhörnchen hat meinen Schlüssel geklaut. Ich musste ihm bis in den Ebert-Park hinterher. Tut mir echt leid!','Unser Hund hat alle meine Socken versteckt, die lagen im Kühlschrank! Tut mir leid, kommt nicht wieder vor.','Mein Wecker stand plötzlich auf New Yorker Zeit. Ab heute stelle ich zwei Wecker, versprochen!'];
const SEKSTEPS=()=>[
 {q:'So, entschuldige bitte. Was kann ich für dich tun?',a:[['Guten Morgen! Ich weiß leider nicht, wo ich jetzt Unterricht habe. Könnten Sie mir bitte helfen?',2],['Wo hab ich jetzt Unterricht?',1],['Na endlich! Wo hab ich jetzt?',0]]},
 {q:'Das steht doch in deinem Schulplaner. Hol ihn mal raus und schau nach.',planner:true,a:[['Oh … der Stundenplan ist da gerade, sagen wir, noch in Planung.',2],['Da steht leider nichts drin.',1],['Wer schreibt denn heute noch was mit der Hand?',0]]},
 {q:'Noch in Planung. Soso. Und jetzt mal ganz ehrlich?',a:[['Ehrlich gesagt pflege ich meinen Planer nicht. Das tut mir leid. Ich trage heute alles ein, versprochen!',2],['Ich mach das irgendwann.',1],['Planer sind doch was für Streber.',0]]},
 {q:'Na gut. Dann schau ich unten im Plan nach. In welche Klasse gehst du?',a:[['In die 9a. Vielen Dank, dass Sie für mich nachschauen!',2],['9a.',1],['Das müssten Sie doch wissen.',0]]},
 {q:'*tippt* … Sag mal: Warum bist du heute nicht einfach früher aufgestanden?',a:[[Phaser.Utils.Array.GetRandom(EXCUSES),2],['Hab verschlafen.',1],['Warum stehen Sie denn immer so früh auf?',0]]}];
const CALL=['Sekretariat der Friedrich-Ebert-Realschule, guten Morgen.','Ah, du möchtest dich krankmelden. Was hast du denn?','Starke Schmerzen … im linken Zeh. Soso.','Nur im linken? Der rechte ist in Ordnung?','Hast du ihn schon gekühlt? … Gut.','Dann gute Besserung. Und denk an die Entschuldigung! Tschüss.'];
const SEKREACT={2:['Na, so lob ich mir das.','Höflich! Das hört man gern.','Schön gesagt.','Na also, geht doch.'],1:['Hm.','Aha.','Soso.','Na gut.']};

class Sek extends Phaser.Scene{
  constructor(){super('sek')}
  init(d){this.skipFlur=!!(d&&d.skipFlur)}
  create(){
    const S=this,k1=S.registry.get('k1')||{arrival:780,roll:false};
    S.gsec=S.skipFlur&&S.registry.get('k2t')?S.registry.get('k2t'):Math.max(k1.time||k1.arrival,660);S.hasRoll=!!k1.roll;S.phase='flur';S.dialog=null;S.paused=false;S.dbox=null;S.typeEv=null;S.face=1;S.coyote=0;S.jbuf=0;S.prevJump=false;S.runT=0;S.polite=0;S.patience=100;S.tries=0;S.good=0;S.answered=0;S.lbl=null;S.ui=[];window.__zsPaused=false;
    const W2=900;S.W2=W2;
    for(let x=0;x<W2;x+=192)S.add.image(x,0,'flur').setOrigin(0);
    // Türen mit gelber Zarge, orangem Raumbanner und gelbem Türschild (A-Trakt, Erdgeschoss)
    [[60,'004'],[300,'006'],[520,'007']].forEach(([x,n])=>{S.add.image(x,GROUND,'tuer').setOrigin(0,1);S.add.image(x-13,GROUND-14,'fl_banner').setOrigin(0,1);
      S.add.text(x-7,GROUND-46,n,{fontFamily:F,fontSize:'5px',color:'#fff'}).setOrigin(.5,0);S.add.image(x+42,GROUND-60,'fl_schild').setOrigin(0,0)});
    // Bilder an der Wand
    S.add.image(132,96,'fl_kunst').setOrigin(0);S.add.image(174,100,'fl_kunst').setOrigin(0).setFlipX(true);
    S.add.image(236,90,'handyverbot').setOrigin(0);S.add.text(251,124,'HANDYS AUS!',{fontFamily:F,fontSize:'5px',color:'#e33'}).setOrigin(.5,0);
    S.add.image(372,92,'fl_text').setOrigin(0);S.add.image(408,88,'fl_ebert').setOrigin(0);S.add.image(448,86,'fl_urkunde').setOrigin(0);
    S.add.text(423,132,'FRIEDRICH EBERT',{fontFamily:F,fontSize:'5px',color:'#7a6a4a'}).setOrigin(.5,0);
    S.add.image(640,94,'fl_kunst').setOrigin(0);S.add.image(750,140,'feuerl').setOrigin(0);
    S.add.image(810,GROUND,'sektuer').setOrigin(0,1);
    S.add.tileSprite(0,GROUND,W2,32,'linoleum').setOrigin(0);
    S.solids=S.physics.add.staticGroup();
    const solid=(x,key)=>{const im=S.add.image(x,GROUND,key).setOrigin(0,1);const r=S.add.rectangle(x+im.width/2,GROUND-im.height/2+1,im.width-4,im.height-2);r.setVisible(false);S.solids.add(r)};
    const fl=S.add.rectangle(W2/2,GROUND+20,W2,40);fl.setVisible(false);S.solids.add(fl);
    solid(230,'eimer');solid(420,'rucksaecke');solid(690,'eimer');
    S.WET=[[560,680]];S.add.tileSprite(560,GROUND-1,120,3,'wet').setOrigin(0);S.add.image(562,GROUND,'warnschild').setOrigin(0,1);
    S.add.text(582,GROUND-22,'VORSICHT, FRISCH GEWISCHT',{fontFamily:F,fontSize:'5px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:2,y:2}}).setOrigin(0,1);
    S.p=S.physics.add.sprite(30,GROUND-10,'p_idle').setOrigin(.5,1).setDepth(10).setScale(2);S.p.body.setSize(8,19).setOffset(3,2);S.p.setCollideWorldBounds(true);
    S.physics.world.setBounds(0,-100,W2,GH+200);S.physics.add.collider(S.p,S.solids);
    S.cameras.main.setBounds(0,0,W2,GH);S.cameras.main.startFollow(S.p,true,.12,.12);
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setScrollFactor(0).setDepth(50);
    S.hud=S.add.graphics().setScrollFactor(0).setDepth(49);
    S.tTime=T(GW-8,6,'',8).setOrigin(1,0);S.tBell=T(GW-8,17,'',5,'#ffd23f').setOrigin(1,0);
    S.btnM=T(GW/2-14,5,'♪',8);S.btnP=T(GW/2+4,5,'II',8);if(!music)S.btnM.setAlpha(.35);
    S.tMsg=T(GW/2,62,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(80);
    S.makeInput();
    S.events.once('shutdown',()=>clearInterval(songTimer));
    if(S.skipFlur){S.enterOffice(true);return}
    play('sekretariat');
    S.startDialog([['','KAPITEL 2: SEKRETARIAT'],['DU','Geschafft, ich bin drin! Aber wo hab ich eigentlich Unterricht?'],['DU','Handy darf ich nicht benutzen, also kein Untis. Bleibt nur eins: das Sekretariat.'],['','Das Sekretariat ist am Ende des Flurs. Dort gilt: höflich bleiben und nicht vorlaut werden!']]);
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000;let inp={};if(S.phase==='flur')inp=S.readInput();else{S.tg.clear();for(const id in S.btnT)S.btnT[id].setVisible(false)}
    S.drawHud();
    if(S.dialog||S.paused)return;
    if(S.phase==='flur'){
      const p=S.p,body=p.body;S.gsec+=dt*3;
      const onG=body.blocked.down||body.touching.down;S.coyote=onG?.1:S.coyote-dt;
      const dir=(inp.r?1:0)-(inp.l?1:0);if(dir)S.face=dir;
      const wet=onG&&S.WET.some(([a,b])=>p.x>a&&p.x<b),k=wet?.03:(onG?.35:.18),f=1-Math.pow(1-k,dt*60);
      body.velocity.x+=(dir*130-body.velocity.x)*f;
      const jp=inp.a&&!S.prevJump;S.prevJump=inp.a;S.jbuf=jp?.13:S.jbuf-dt;
      if(S.jbuf>0&&S.coyote>0){body.velocity.y=-330;S.coyote=0;S.jbuf=0;snd(520,.1,'square',.05,300)}
      body.setGravityY(!inp.a&&body.velocity.y<0?900:0);
      S.runT+=dt*Math.abs(body.velocity.x)/90;
      let key='p_idle';if(!onG)key='p_jump';else if(Math.abs(body.velocity.x)>12)key=Math.floor(S.runT*3)%2?'p_r1':'p_r2';
      p.setTexture(key).setFlipX(S.face<0);
      if(wet&&Math.abs(body.velocity.x)>40&&Math.random()<.04)S.msg('RUTSCH!',500);
      if(p.x>792)S.enterOffice();
    }else if(S.phase==='call'){
      S.gsec+=dt*3;S.callT+=dt;const li=Math.min(CALL.length-1,Math.floor(S.callT/2.6));
      if(li!==S.callLine){S.callLine=li;S.bubbleText.setText(CALL[li]);snd(330,.05,'triangle',.03)}
      if(S.callT>CALL.length*2.6+.6)S.endCall();
    }else if(S.phase==='ask'){
      S.qTime-=dt;S.patience=Math.max(0,S.patience-dt*1.2);S.gsec+=dt*3;
      if(S.qTime<=0)S.answer(-1);
      if(S.keys1){for(let i=0;i<S.keys1.length;i++)if(Phaser.Input.Keyboard.JustDown(S.keys1[i]))S.answer(i)}
    }
  }
  enterOffice(instant){
    const S=this;S.phase='office';S.p.body.enable=false;S.p.setVisible(false);
    const build=()=>{
      S.cameras.main.stopFollow();S.cameras.main.setBounds(0,0,GW,GH);S.cameras.main.setScroll(0,0);
      S.room=S.add.container(0,0).setDepth(20).setScrollFactor(0);
      S.room.add(S.add.image(0,0,'sekbg').setOrigin(0));
      S.secS=S.add.image(268,114,'sec_n').setOrigin(.5,1).setScale(3);S.room.add(S.secS);
      S.hoerer=S.add.image(242,64,'hoerer').setOrigin(.5,0).setScale(2.5).setAngle(-8);S.room.add(S.hoerer);
      S.room.add(S.add.image(148,112,'tresen').setOrigin(0,0));S.room.add(S.add.image(148,84,'tischkram').setOrigin(0,0));
      S.keys1=['ONE','TWO','THREE'].map(k=>S.input.keyboard.addKey(k));
      if(!instant)S.cameras.main.fadeIn(300);
      play('sekretariat');
      S.startDialog([['','Die Sekretärin telefoniert gerade …']],()=>S.startCall());
    };
    if(instant)build();else{S.cameras.main.fadeOut(300);S.cameras.main.once('camerafadeoutcomplete',build)}
  }
  bubble(){const S=this,g=S.add.graphics().setScrollFactor(0).setDepth(30);g.fillStyle(0xffffff).fillRect(6,36,214,64).lineStyle(2,0x1d1a17).strokeRect(6,36,214,64);g.fillStyle(0xffffff).fillTriangle(219,52,219,68,238,60);S.ui.push(g);const t=S.add.text(12,42,'',{fontFamily:F,fontSize:'8px',color:'#1d1a17',lineSpacing:3,wordWrap:{width:202}}).setScrollFactor(0).setDepth(31);S.ui.push(t);return t}
  buttons(opts,cb,startY){
    const S=this,ts=opts.map((o,i)=>S.add.text(16,0,(i+1)+' '+o,{fontFamily:F,fontSize:'8px',color:'#fff',wordWrap:{width:GW-36,useAdvancedWrap:true},lineSpacing:3}).setOrigin(0,0).setScrollFactor(0).setDepth(31));
    const hs=ts.map(t=>Math.max(20,Math.round(t.height)+8)),gap=3,total=hs.reduce((a,b)=>a+b,0)+gap*(hs.length-1);
    let y=Math.round(startY!=null?Math.min(startY,GH-6-total):GH-6-total);
    ts.forEach((t,i)=>{const h=hs[i],bg=S.add.rectangle(GW/2,y+h/2,GW-16,h,0x1d1a17,.94).setStrokeStyle(2,0xffffff).setScrollFactor(0).setDepth(30).setInteractive({useHandCursor:true});
      t.setPosition(14,Math.round(y+(h-t.height)/2));bg.on('pointerdown',()=>cb(i));bg.on('pointerover',()=>bg.setFillStyle(0x3a3f48,.95));bg.on('pointerout',()=>bg.setFillStyle(0x1d1a17,.94));S.ui.push(bg,t);y+=h+gap});
  }
  clearUI(){for(const u of this.ui)u.destroy();this.ui=[]}
  // Telefonat: nicht unterbrechen!
  startCall(){
    const S=this;S.clearUI();S.phase='call';S.callT=0;S.callLine=-1;S.hoerer.setVisible(true);S.secS.setTexture('sec_n');
    S.bubbleText=S.bubble();
    S.ui.push(S.add.text(GW/2,124,'WAS TUST DU?',{fontFamily:F,fontSize:'8px',color:'#ffd23f',backgroundColor:'#1d1a17',padding:{x:4,y:3}}).setOrigin(.5).setScrollFactor(0).setDepth(31));
    S.buttons(['Entschuldigung, ich hätte da mal eine kurze Frage …','Wegen einem Zeh?! Ernsthaft?','*Räuspert sich laut*'],i=>S.interrupt(i),137);
  }
  interrupt(i){
    const S=this;if(S.phase!=='call')return;S.phase='out';S.clearUI();S.secS.setTexture('sec_a');S.cameras.main.shake(150,.008);snd(160,.4,'sawtooth',.08,-80);play(null);
    S.startDialog([['SEKRETARIAT','*hält den Hörer zu* Siehst du nicht, dass ich telefoniere?!'],['SEKRETARIAT','Raus! Und warte draußen, bis ich fertig bin!'],['','LEVEL VORBEI: Beim Telefonieren unterbricht man nicht. Einfach warten und zuhören!']],()=>{
      S.clearUI();const g=S.add.graphics().setScrollFactor(0).setDepth(40);g.fillStyle(0x1d1a17,.92).fillRect(60,60,264,96).lineStyle(2,0xffd23f).strokeRect(60,60,264,96);S.ui.push(g);
      S.ui.push(S.add.text(GW/2,78,'LEVEL VORBEI',{fontFamily:F,fontSize:'12px',color:'#ff6b5e'}).setOrigin(.5).setScrollFactor(0).setDepth(41));
      const b=S.add.text(GW/2,124,'NOCHMAL VERSUCHEN',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:6,y:5}}).setOrigin(.5).setScrollFactor(0).setDepth(41).setInteractive({useHandCursor:true});S.ui.push(b);
      const again=()=>{S.registry.set('k2t',S.gsec);S.scene.restart({skipFlur:true})};b.on('pointerdown',again);S.input.keyboard.once('keydown-ENTER',again);
    });
  }
  endCall(){
    const S=this;S.clearUI();S.phase='office';S.hoerer.setVisible(false);S.polite+=10;S.msg('GUT GEWARTET! +10 HÖFLICHKEIT',1600);snd(784,.08);snd(1046,.12,'square',.05,0,.08);
    S.steps=SEKSTEPS();S.si=0;S.tries++;S.time.delayedCall(900,()=>S.nextQ());
  }
  nextQ(){
    const S=this;if(S.si>=S.steps.length){S.win();return}
    const st=S.steps[S.si];S.cur=st;S.clearUI();S.secS.setTexture('sec_n');
    const show=()=>{S.phase='ask';S.qTime=12;S.opts=Phaser.Utils.Array.Shuffle(st.a.slice());const t=S.bubble();t.setText(st.q);S.timerG=S.add.graphics().setScrollFactor(0).setDepth(31);S.ui.push(S.timerG);S.buttons(S.opts.map(o=>o[0]),i=>S.answer(i))};
    if(st.planner&&!st.shown){st.shown=true;S.phase='planner';const t=S.bubble();t.setText(st.q);
      S.time.delayedCall(1500,()=>{S.clearUI();const pl=S.add.image(GW/2,GH/2+8,'planer').setScrollFactor(0).setDepth(35).setScale(.2);S.ui.push(pl);snd(500,.15,'triangle',.05,200);
        S.tweens.add({targets:pl,scale:1.5,duration:350,ease:'Back.easeOut'});
        const h=S.add.text(GW/2,16,'DEIN SCHULPLANER … DER STUNDENPLAN IST LEER!',{fontFamily:F,fontSize:'8px',color:'#fff',backgroundColor:'#1d1a17',padding:{x:4,y:3}}).setOrigin(.5,0).setScrollFactor(0).setDepth(36);S.ui.push(h);
        S.time.delayedCall(3000,()=>{S.clearUI();show()})});
      return}
    show();
  }
  answer(i){
    const S=this;if(S.phase!=='ask')return;S.phase='react';S.answered++;S.gsec+=15;
    const v=i<0?-1:S.opts[i][1];let react,repeat=false;
    if(v===2){S.polite+=18;S.good++;react=Phaser.Utils.Array.GetRandom(SEKREACT[2]);S.secS.setTexture('sec_h');snd(784,.08);snd(1046,.12,'square',.05,0,.08)}
    else if(v===1){S.polite+=6;S.patience-=8;react=Phaser.Utils.Array.GetRandom(SEKREACT[1]);snd(440,.1,'triangle',.06)}
    else if(v===0){S.patience-=34;repeat=true;react='Wie bitte?! Nicht so vorlaut. Nochmal, und zwar höflich!';S.secS.setTexture('sec_a');S.cameras.main.shake(120,.006);snd(160,.25,'sawtooth',.07,-60)}
    else{S.patience-=15;repeat=true;react='Hallo? Ich hab dich was gefragt!';S.secS.setTexture('sec_a');snd(200,.2,'sawtooth',.06)}
    S.polite=Math.min(100,S.polite);S.patience=Math.max(0,S.patience);
    S.clearUI();S.ui.push(S.add.text(113,68,react,{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#fff',padding:{x:6,y:6},wordWrap:{width:176},align:'center'}).setOrigin(.5).setScrollFactor(0).setDepth(31));
    S.time.delayedCall(1500,()=>{if(S.patience<=0){S.fail();return}if(!repeat)S.si++;S.nextQ()});
  }
  fail(){const S=this;S.clearUI();S.gsec+=120;S.secS.setTexture('sec_a');S.startDialog([['SEKRETARIAT','So. Jetzt setzt du dich erst mal da hin und wartest, bis ich Zeit habe!'],['','Zwei Minuten später …'],['','Neuer Versuch. Diesmal höflich und nicht vorlaut!']],()=>{S.patience=100;S.polite=Math.max(0,S.polite-20);S.steps=SEKSTEPS();S.si=0;S.tries++;S.nextQ()})}
  win(){
    const S=this;S.clearUI();S.phase='done';S.secS.setTexture('sec_h');play(null);[523,659,784,1046,784,1046].forEach((f,i)=>snd(f,.15,'square',.06,0,i*.12));
    const lines=[['SEKRETARIAT','*schaut im Plan nach* 9a … da haben wir es.'],['SEKRETARIAT','Raum B121. Deutsch bei Herrn Becker. Und jetzt aber flott!']];
    if(S.hasRoll)lines.push(['SEKRETARIAT','Und die Geflügelrolle da in deiner Tasche isst du bitte erst in der Pause!']);
    lines.push(['DU','Herr Becker?! Oh nein. Der hat bestimmt schon einen Spruch parat …']);
    S.startDialog(lines,()=>{S.registry.set('k2',{time:S.gsec});S.registry.remove('k2t');const pts=Math.max(0,Math.round(S.polite)*10+(S.tries<=1?500:0));addScore(S,2,pts);S.scene.start('end',{ch:2,pts,arrival:S.gsec,good:S.good,answered:S.answered,tries:S.tries,polite:Math.round(S.polite)})});
  }
  msg(s,ms=1400){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  drawHud(){
    const S=this,g=S.hud;g.clear();g.fillStyle(0x1d1a17,.85);g.fillRect(GW-80,3,77,24);g.fillRect(GW/2-20,2,40,13);
    const late=S.gsec>600;S.tTime.setText(fmt(S.gsec)).setColor(late?'#ff6b5e':'#fff');S.tBell.setText(late?'ZU SPÄT!':'KLINGEL 08:00');
    if(['call','ask','react','planner','office'].includes(S.phase)&&S.room){
      g.fillStyle(0x1d1a17,.85).fillRect(4,3,142,30);
      if(!S.lbl){S.lbl=[S.add.text(8,6,'HÖFLICH',{fontFamily:F,fontSize:'8px',color:'#ffb3c7'}).setScrollFactor(0).setDepth(50),S.add.text(8,19,'GEDULD',{fontFamily:F,fontSize:'8px',color:'#9fe0ff'}).setScrollFactor(0).setDepth(50)]}
      g.fillStyle(0x444444).fillRect(66,6,78,7).fillRect(66,19,78,7);g.fillStyle(0xff6fa3).fillRect(66,6,.78*S.polite,7);g.fillStyle(S.patience<30?0xe33333:0x5ab8e6).fillRect(66,19,.78*S.patience,7);
      if(S.timerG&&S.phase==='ask'&&S.timerG.active){S.timerG.clear().fillStyle(0xdddddd).fillRect(14,90,180,3).fillStyle(S.qTime<4?0xe33333:0x1d1a17).fillRect(14,90,180*Math.max(0,S.qTime)/12,3)}
    }
  }
}
for(const m of['makeInput','readInput','toggleMusic','setPause','startDialog','showLine','advance'])Sek.prototype[m]=Level.prototype[m];
