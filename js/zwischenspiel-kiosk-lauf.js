// FERspätet! – Zwischenspiel: Kiosk-Dienst (Lauf)
// Szene `Pause2` (11:25 bis etwa 11:30), nutzt die Lauftechnik von `Klo` (Figur von hinten, 3 Spuren, A springen,
// B „DARF ICH MAL?“). Nach Englisch: über den B-Trakt-Flur zur Treppe (Treppenhaus nach Foto), runter und dann unter
// dem Laubengang am Schulhof entlang (nach Fotos: Ausgang mit Glastüren und Außentreppe, Fischgrätpflaster, Hochbeete
// mit Birken, Tischtennisplatten, bunter Kreis, Hüpfspiel, hinten die Aula mit Uhr) bis zur Glastür am Ende = Kiosk.
// Neu: Aufsichten mit gelbem Blickkegel auf dem Boden („NICHT RENNEN!“, durch Spurwechsel ausweichen; manche wechseln
// ihren Blick hin und her), ein Ball rollt quer über alle Spuren (mit „!“ angekündigt, drüberspringen), Glatteis.

// ================= ZWISCHENSPIEL: KIOSK-DIENST (LAUF) =================
const P2_START=12900;   // 11:25 Uhr
const P2_SEC=[null,
  {name:'B-TRAKT',L:150,v:9.5,stop:6,
   obs:[[20,'muell'],[34,'gruppe'],[50,'tuer'],[66,'lehrer'],[80,'muell2'],[96,'gruppe3'],[112,'tuer'],[126,'muell']],
   run:[58,118]},
  {name:'SCHULHOF',L:212,v:10.5,stop:8,
   obs:[[18,'gruppe'],[32,'aufsicht'],[40,'ssa'],[50,'ball'],[62,'eis'],[74,'gruppe3'],[86,'sv'],[96,'aufsicht2'],[108,'muell2'],[120,'ball'],[128,'wcj'],[138,'eis'],[150,'aufsicht'],[158,'wcm'],[173,'gruppe'],[182,'ball'],[194,'aufsicht2']],
   run:[86,158]}];

// Türen am Laubengang (rechte Wand): Schulsozialarbeit und SV-Raum mit Glastür, Toiletten mit Milchglas; manche gehen auf
const P2_DOORS={ssa:{z:40,tex:'kd_ssa',col:0x8fb8cc,open:1},sv:{z:86,tex:'kd_sv',col:0x8fb8cc,open:.5},wcj:{z:128,tex:'kd_wcj',col:0xe4eef2,open:1},wcm:{z:158,tex:'kd_wcm',col:0xe4eef2,open:.5}};
function makeTexturesPause2(sc){
  const lbl=(key,lines)=>{const w=Math.max(...lines.map(l=>l.length))*4+3;canv(sc,key,w,lines.length*6+3,c=>{c.fillStyle='#f4f4f4';c.fillRect(0,0,w,lines.length*6+3);c.fillStyle='#3a4048';c.fillRect(0,0,w,1);lines.forEach((l,i)=>mt(c,l,2,2+i*6,'#1d1a17'))})};
  lbl('kd_ssa',['SCHUL-','SOZIALARBEIT']);lbl('kd_sv',['SV-RAUM']);lbl('kd_wcj',['WC','JUNGEN']);lbl('kd_wcm',['WC','MÄDCHEN']);
  // Aufsicht in gelber Warnweste (erfundene Figur), von vorne; ka2 mit erhobenem Arm
  const AP={H:'#7a5a3a',s:'#f2c6a0',e:'#1d1a17',m:'#b0503c',y:'#e8e020',R:'#c9ced4',p:'#2a2f45',k:'#1d1a17',c:'#5a6070'};
  const top=['....HHHH....','...HHHHHH...','...HssssH...','...sesses...','...ssssss...','....smms....','.....ss.....'];
  const vest=['..yyyyyyyy..','.cyyyyyyyyc.','.cRRRRRRRRc.','.cyyyyyyyyc.','.syyyyyyyys.','....RRRR....','....yyyy....','...pppppp...','...pp..pp...','...pp..pp...','...pp..pp...','...pp..pp...','..kkk..kkk..'];
  pix(sc,'ka1',[...top,...vest],AP);
  const up=vest.map((r,i)=>i===4?'.syyyyyyyy..':r);pix(sc,'ka2',[...top.map((r,i)=>i<4?r.slice(0,10)+'s'+r.slice(11):r),'..yyyyyyyyc.',...up.slice(1)],AP);
  pix(sc,'kball',['..rrr..','.rwwrr.','rrwrrrr','rrrrwrr','rrrwwrr','.rrrrr.','..rrr..'],{r:'#d9473b',w:'#f4f4f4'});
  // Hochbeet mit Birke, kahler Baum, Tischtennisplatte, Schild
  canv(sc,'kbirke',26,52,c=>{c.fillStyle='#8a8478';c.fillRect(0,44,26,8);c.fillStyle='#6b5a44';c.fillRect(2,42,22,3);c.fillStyle='#7a8a5a';for(let x=2;x<24;x+=3)c.fillRect(x,40+(x%2),2,3);
    c.fillStyle='#f0eee8';c.fillRect(12,6,3,36);c.fillStyle='#1d1a17';for(const y of[10,17,23,30,36])c.fillRect(12+(y%2),y,2,1);
    c.fillStyle='#8a6a50';for(const[x,y,dx]of[[13,8,-1],[14,12,1],[13,18,-1],[14,22,1]])for(let k=0;k<8;k++)c.fillRect(x+dx*k,y-Math.floor(k/2),1,1)});
  canv(sc,'kbaum',30,50,c=>{c.fillStyle='#5a4636';c.fillRect(14,20,3,30);
    for(const[x,y,dx]of[[15,22,-1],[16,18,1],[15,14,-1],[16,26,1],[15,10,1]])for(let k=0;k<12;k++)c.fillRect(x+dx*k,y-Math.floor(k*.7),1,1);
    c.fillStyle='rgba(90,70,54,.5)';for(let i=0;i<30;i++)c.fillRect(4+(i*7)%22,2+(i*5)%18,1,1)});
  // Nadelbaum mit Schnee, großer Laubbaum (Winter, dichte Krone), Hecke, Busch
  canv(sc,'ktanne',24,48,c=>{c.fillStyle='#5a4636';c.fillRect(11,40,3,8);
    for(let i=0;i<6;i++){const y=4+i*6,w=3+i*2;c.fillStyle=i%2?'#2f6b3e':'#3a7d47';c.fillRect(12-w,y,w*2+1,6);c.fillStyle='#24563a';c.fillRect(12-w,y+5,w*2+1,1);c.fillStyle='#f4f6f8';c.fillRect(12-w,y,Math.ceil(w*.8),1);c.fillRect(13+Math.floor(w*.3),y,Math.ceil(w*.6),1)}
    c.fillStyle='#f4f6f8';c.fillRect(11,2,3,2)});
  canv(sc,'kbaum2',40,52,c=>{c.fillStyle='#5a4636';c.fillRect(18,26,4,26);c.fillRect(14,30,4,2);c.fillRect(22,28,5,2);
    const bl=[[20,14,15],[11,20,10],[29,19,10],[20,24,11],[14,10,8],[27,10,8]];
    for(const[x,y,r]of bl){c.fillStyle='#4f6a3c';c.beginPath();c.arc(x,y,r,0,7);c.fill()}
    for(const[x,y,r]of bl){c.fillStyle='#5f7d47';c.beginPath();c.arc(x-2,y-2,r*.6,0,7);c.fill()}
    c.fillStyle='#6d4f3a';for(let i=0;i<26;i++)c.fillRect(6+(i*13)%28,4+(i*7)%26,1,2);
    c.fillStyle='#f4f6f8';for(const[x,y,r]of bl)c.fillRect(x-r*.6,y-r+1,r*1.1,2)});
  canv(sc,'khecke',40,10,c=>{c.fillStyle='#2f5a34';c.fillRect(0,3,40,7);c.fillStyle='#3d7344';for(let x=0;x<40;x+=4)c.fillRect(x,2+(x%8?0:1),3,5);c.fillStyle='#f4f6f8';c.fillRect(0,2,40,1);for(let x=1;x<40;x+=6)c.fillRect(x,3,3,1)});
  canv(sc,'kbusch',18,12,c=>{c.fillStyle='#35673c';c.beginPath();c.arc(9,8,8,Math.PI,0);c.fill();c.fillRect(1,8,16,4);c.fillStyle='#4a8550';c.beginPath();c.arc(7,6,4,0,7);c.fill();c.fillStyle='#f4f6f8';c.fillRect(5,1,8,2);c.fillRect(3,3,3,1)});
  canv(sc,'ktt',22,9,c=>{c.fillStyle='#8a8f94';c.fillRect(0,2,22,3);c.fillStyle='#a8adb2';c.fillRect(0,1,22,1);c.fillStyle='#1d1a17';c.fillRect(10,0,2,2);c.fillStyle='#6b7075';c.fillRect(3,5,3,4);c.fillRect(16,5,3,4)});
  canv(sc,'kskiosk',27,9,c=>{c.fillStyle='#d9473b';c.fillRect(0,0,27,9);mt(c,'KIOSK',3,2,'#fff')});
  canv(sc,'ksb',17,9,c=>{c.fillStyle='#2448a8';c.fillRect(0,0,17,9);c.fillStyle='#fff';c.fillRect(2,1,7,7);mt(c,'B',4,2,'#2448a8');c.fillStyle='#fff';c.fillRect(11,2,1,5);c.fillRect(12,3,1,3);c.fillRect(13,4,1,1)});
  // Treppenhaus im B-Trakt (nach Foto): weiße Wände, Terrazzo, Holzverkleidung, schwarzer Handlauf, runde Lampe
  canv(sc,'p2treppe',GW,GH,c=>{const R=rng(5);
    c.fillStyle='#ecebe6';c.fillRect(0,0,GW,GH);c.fillStyle='#dcdad3';c.fillRect(0,0,GW,14);
    c.fillStyle='#f8f8f6';c.beginPath();c.arc(300,70,16,0,7);c.fill();c.fillStyle='#d0cfc8';c.beginPath();c.arc(300,70,16,0,7);c.lineWidth=1;c.strokeStyle='#c0bfb8';c.stroke();
    c.fillStyle='#2448a8';c.fillRect(238,112,30,14);c.fillStyle='#fff';c.fillRect(241,114,10,10);mt(c,'B',245,117,'#2448a8');c.fillRect(256,116,2,6);c.fillRect(258,117,2,4);c.fillRect(260,118,1,2);
    // Stufen nach unten (rechts unten), Terrazzo
    for(let i=0;i<12;i++){const x=40+i*22,y=96+i*10;c.fillStyle=i%2?'#cfc6ac':'#d8d0b8';c.fillRect(x,y,GW,10);c.fillStyle='#b8ae92';c.fillRect(x,y,GW,1)}
    for(let i=0;i<500;i++){c.fillStyle=R()<.5?'#8a8270':'#efe8d4';const x=Math.floor(R()*GW),y=96+Math.floor(R()*120);if(x>40+(y-96)*2.2)c.fillRect(x,y,1,1)}
    // Holzverkleidung und Handlauf
    c.fillStyle='#7a3f22';for(let x=0;x<GW;x++){const y=40+x*.44;c.fillRect(x,y,1,26)}c.fillStyle='#5a2c16';for(let x=0;x<GW;x++)c.fillRect(x,66+x*.44,1,2);
    c.fillStyle='#1d1a17';for(let x=0;x<GW;x++){c.fillRect(x,30+x*.44,1,2)}for(let x=20;x<GW;x+=70)c.fillRect(x,30+x*.44,2,12);
    c.fillStyle='#1d1a17';for(let x=180;x<GW;x++)c.fillRect(x,46+x*.33,1,1);
  });
}

class Pause2 extends Klo{
  get song(){return 'lauf'}
  constructor(){super('pause2')}
  get secs(){return P2_SEC}
  get clockRate(){return 7}
  get goal(){return this.sec===1?'TREPPE':'KIOSK'}
  create(){
    const S=this;window.__zsPaused=false;window.__zsLauf=S;S.paused=false;S.dialog=null;S.dbox=null;S.typeEv=null;S.running=false;
    S.gsec=P2_START;S.hits=0;S.polite=0;S.tries=1;S.urg0={1:10,2:20};S.urg=10;S.cx=0;S.prevL=false;S.prevR=false;S.prevA=false;S.prevB=false;
    S.g=S.add.graphics().setDepth(0);S.fx=S.add.graphics().setDepth(400);S.objs=[];S.shots=[];
    S.pl={lane:0,x:0,jy:0,vy:0,spr:S.add.image(0,0,'kp1').setOrigin(.5,1)};
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setScrollFactor(0).setDepth(501);
    S.hud=S.add.graphics().setDepth(500);
    S.tSec=T(6,5,'',8,'#ffd23f');S.tUrg=T(84,5,'EILE',8);S.btnM=T(GW/2-14,5,'♪',8);S.btnP=T(GW/2+4,5,'II',8);
    S.tTime=T(GW-6,5,'',8).setOrigin(1,0);S.tDist=T(GW/2,22,'',8,'#fff').setOrigin(.5,0).setStroke('#1d1a17',3);
    S.tMsg=T(GW/2,70,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4).setDepth(502);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(560);
    S.makeInput();
    S.events.once('shutdown',()=>clearInterval(songTimer));
    S.buildSection(1);S.render(0);play('lauf');
    const A=S.touch?'A':'die Leertaste',B=S.touch?'B':'X',LR=S.touch?'◀ ▶':'Die Pfeiltasten';
    S.startDialog([['','ZWISCHENSPIEL: KIOSK-DIENST'],['','11:25 Uhr. Gong! Große Pause.'],
      ['DU','Mist, ich hab Kiosk-Dienst! Um halb muss der Kiosk offen sein.'],
      ['','Über den Flur zur Treppe, runter und dann unter dem Laubengang entlang bis zur Glastür am Ende.'],
      ['',`${LR} wechseln die Spur, mit ${A} springst du. Mit ${B} rufst du „DARF ICH MAL?“.`],
      ['','Draußen haben die Aufsichten ein Auge auf alle. Lauf nicht durch ihren gelben Blick!'],
      ['','Jeder Zusammenstoß kostet Zeit, und die Schlange vor dem Kiosk wird länger. Ist das EILE-Meter voll, musst du den Abschnitt nochmal laufen.']],()=>S.go());
  }
  // ---------- neue Hindernisse ----------
  addKind(kind,z,add,X){
    const S=this;
    if(kind==='aufsicht'||kind==='aufsicht2'){const sweep=kind==='aufsicht2',c=Math.random()<.5?[-1,0]:[0,1];
      add({kind:'aufsicht',tex:'ka1',x:-KL.HW-.5,z,h:1.75,hw:0,hd:0,cover:c,sweep,ph:Math.random()*2})}
    else if(kind==='ball')add({kind:'ball',tex:'kball',x:-7.5,z,h:.42,hw:.4,hd:.6,low:true});
    else if(P2_DOORS[kind]){const d=P2_DOORS[kind];if(Math.random()<d.open)add({kind:'tuer',tex:'kwarn',side:1,x:KL.HW-.6,y:3.7,z,h:.7,hw:0,hd:.5,open:0,deco:true,col:d.col,glass:true})}
    else if(kind==='eis'){const ls=Phaser.Utils.Array.Shuffle([-1,0,1]).slice(0,Math.random()<.5?1:2);ls.forEach(l=>S.objs.push({kind:'eis',x:X(l),z,hw:1,hd:2,low:true,flat:true}))}
  }
  updObj(o,r,dt,time){
    const S=this;
    if(o.kind==='aufsicht'&&o.sweep&&!o.done&&r>9){const k=Math.floor(time/1500+o.ph)%2;o.cover=k?[0,1]:[-1,0]}  // kurz vorher bleibt der Blick stehen (fair)
    if(o.kind==='ball'){
      if(!o.go&&r<16){o.go=true;o.say=S.add.text(0,0,'!',{fontFamily:F,fontSize:'16px',color:'#ffd23f',stroke:'#1d1a17',strokeThickness:4}).setOrigin(.5,1);
        snd(1200,.06,'square',.04);snd(1200,.06,'square',.04,0,.15);S.msg('BALL VON LINKS! '+(S.touch?'A':'LEERTASTE')+': SPRINGEN',1100);S.time.delayedCall(1300,()=>{if(o.say){o.say.destroy();o.say=null}})}
      if(o.go){o.x+=6.2*dt;o.spr.setAngle(o.x*90);if(o.x>5.5){o.gone=true;o.vis=false}}}
  }
  hitTest(o,r){
    const S=this;
    if(o.kind==='aufsicht'){if(o.done||r>1||r<-2.5)return false;const lane=Math.round(S.pl.x/KL.LANE);
      if(o.cover.includes(lane)){o.done=true;o.spr.setTexture('ka2');return true}return false}
  }
  // ---------- Kulisse ----------
  decorate(n,add,R){
    const S=this;S.tape=[];
    if(n===1){add({kind:'deco',tex:'ksb',x:0,y:4.1,z:S.L,h:.55,deco:true});return}
    for(let z=14;z<S.L+20;z+=R(26,34))add({kind:'deco',tex:'kbirke',x:-R(7,10),z,h:4.6,deco:true});
    for(let z=40;z<S.L;z+=R(45,60))add({kind:'deco',tex:'ktt',x:-R(12,15),z,h:.8,deco:true});
    // Rasen hinter dem Hof: Hecken, Büsche, Nadel- und Laubbäume
    for(let z=6;z<S.L+20;z+=R(10,16)){const hk=R(0,1);add({kind:'deco',tex:hk?'khecke':'kbusch',x:-R(16,17)-(hk?1:0),z,h:hk?1.1:1.3,deco:true})}
    for(let z=0;z<S.L+60;z+=R(9,15)){const k=R(0,2);add({kind:'deco',tex:k===0?'kbaum':k===1?'ktanne':'kbaum2',x:-R(21,34),z:z+20,h:k===2?10:k===1?9:8,deco:true})}
    for(const k in P2_DOORS){const d=P2_DOORS[k];add({kind:'deco',tex:d.tex,x:KL.HW-.35,y:3.45,z:d.z,h:.42,deco:true})}
    add({kind:'deco',tex:'kskiosk',x:0,y:3.85,z:S.L,h:.75,deco:true});
  }
  scenery(h){
    const S=this,{g,col,poly,wq,fq,face,cz,ze,HW,CH,ZN}=h,L=S.L,to=cz+ze;
    if(S.sec===1){
      Klo.prototype.scenery.call(S,Object.assign({},h,{b:true}));
      // Am Ende kein WC, sondern der Durchgang zum Treppenhaus
      face(-1.7,1.7,0,4.1,L,'#ecebe6');face(-1.7,1.7,3.9,4.1,L,'#c9c4b8');
      const r=L-cz;if(r>=ZN&&r<=ze+.01){
        const p=(x,y)=>S.P(x,y,r);g.fillStyle(col('#d8d0b8'));for(let i=0;i<5;i++){const a=p(-1.7,-.25*i),b=p(1.7,-.25*i-.22);g.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1])}
        g.lineStyle(Math.max(1,6/r),col('#7a3f22'));const a1=p(-1.6,2.6),a2=p(1.6,.4);g.lineBetween(a1[0],a1[1],a2[0],a2[1]);
        g.lineStyle(Math.max(1,2/r),col('#1d1a17'));const b1=p(-1.6,3.1),b2=p(1.6,.9);g.lineBetween(b1[0],b1[1],b2[0],b2[1]);
        const lp=p(1.1,3.2);g.fillStyle(col('#f8f8f6')).fillCircle(lp[0],lp[1],Math.max(1,.35*KL.F/r));g.lineStyle(1,col('#c0bfb8')).strokeCircle(lp[0],lp[1],Math.max(1,.35*KL.F/r))}
      return}
    // Schulhof: Himmel, Pflaster, links offener Hof, rechts Gebäude, oben das Dach des Laubengangs
    g.fillStyle(col('#c4dcef')).fillRect(0,0,GW,KL.H0);g.fillStyle(col('#dceaf4')).fillRect(0,KL.H0-12,GW,12);g.fillStyle(col('#7f9a62')).fillRect(0,KL.H0,GW/2,GH-KL.H0);g.fillStyle(col('#e6e6e2')).fillRect(GW/2,0,GW/2,GH);
    // Märkisches Gymnasium in der Ferne: langer Bau mit blauer Fassade, Fensterbändern, flachem Dach; davor die Mensa
    const rm=125-cz*.25;if(rm>ZN){const fm=(x1,x2,y1,y2,c)=>{const p=S.P(x1,y2,rm),q=S.P(x2,y1,rm);g.fillStyle(col(c)).fillRect(p[0],p[1],q[0]-p[0],q[1]-p[1])};
      fm(-190,-80,0,11,'#2f5fb0');fm(-190.8,-79.2,11,11.8,'#62666d');for(const y of[1.4,4.6,7.8]){fm(-188,-82,y,y+1.6,'#a9c6e6');for(let x=-188;x<-82;x+=4)fm(x,x+.5,y,y+1.6,'#1f3f80')}
      fm(-150,-136,11.8,14.5,'#2f5fb0');fm(-150.5,-135.5,14.5,15.2,'#62666d');fm(-148,-138,12.3,13.8,'#a9c6e6');
      fm(-120,-92,0,4.2,'#d8d4cc');fm(-120.5,-91.5,4.2,4.8,'#62666d');fm(-118,-94,.9,3.4,'#7fa3b8')}
    // Aula weit hinten (Backstein, Uhr, rote Tür, dunkles Dach)
    const ra=115-cz*.3;if(ra>ZN){const fa=(x1,x2,y1,y2,c)=>{const p=S.P(x1,y2,ra),q=S.P(x2,y1,ra);g.fillStyle(col(c)).fillRect(p[0],p[1],q[0]-p[0],q[1]-p[1])};
      fa(-75,-52,0,8,'#b5523a');fa(-75.4,-51.6,8,8.6,'#5a6068');fa(-66,-62,0,2.8,'#8a2a2a');const cc=S.P(-56.5,5.6,ra);g.fillStyle(col('#fffbe8')).fillCircle(cc[0],cc[1],Math.max(1,.7*KL.F/ra));
      g.fillStyle(col('#1d1a17')).fillRect(cc[0],cc[1]-Math.max(1,.5*KL.F/ra),1,Math.max(1,.5*KL.F/ra))}
    // Pflaster im Fischgrätmuster: Hof heller, unter dem Laubengang dunkler
    poly([S.P(-15,0,ZN),S.P(-HW,0,ZN),S.P(-HW,0,ze),S.P(-15,0,ze)],'#b89383');fq(-15.6,-15,0,L+20,'#9a9690');
    for(let z=Math.floor(cz);z<Math.min(to,cz+70);z++){const h=Math.sin(z*78.233)*43758.5453,f=h-Math.floor(h);if(f<.6)fq(-60+f*30,-48+f*30,z,z+.5+f,'#f4f6f8',0,.8);if(f>.3)fq(-30+f*8,-26+f*8,z,z+.3,'#6f8a54')}
    poly([S.P(-HW,0,ZN),S.P(HW,0,ZN),S.P(HW,0,ze),S.P(-HW,0,ze)],'#8f6e5e');
    for(let z=Math.floor(cz);z<Math.min(to,cz+70);z++)for(let x=-HW;x<HW;x+=.8)if(((z+Math.round(x/.8))%2)===0)fq(x,x+.8,z,z+.5,'#9a7766');
    for(let z=Math.floor(cz/2)*2;z<Math.min(to,cz+90);z+=2)fq(-15,-HW,z,z+.15,'#a8826f');
    for(let z=Math.floor(cz);z<Math.min(to,cz+60);z++){const h=Math.sin(z*12.9898)*43758.5453,f=h-Math.floor(h);if(f<.55)fq(-HW-1.5-f*12,-HW-.9-f*12,z,z+.4+f*.6,'#f4f6f8',0,.85)}
    // Hüpfspiel (Start) und bunter Kreis auf dem Hof
    const hcol=['#d9473b','#2f6fd6','#ffd23f','#3fa66b'];for(let i=0;i<8;i++)fq(-6.2+(i%2?.6:0),-5.4+(i%2?.6:0),6+i*1.1,6.8+i*1.1,hcol[i%4],0,.85);
    const kc=[['#d9473b',-10,-8],['#ffd23f',-8,-6],['#2f6fd6',-10,-8],['#3fa66b',-8,-6]];kc.forEach(([c,x1,x2],i)=>fq(x1,x2,70+(i>1?2:0),72+(i>1?2:0),c,0,.85));
    // Glatteis-Flecken und Blickkegel der Aufsichten
    for(const o of S.objs){if(o.kind!=='aufsicht')continue;const r=o.z-cz;if(r<ZN-3||r>45)continue;
      const xl=Math.min(...o.cover)*KL.LANE-1.15,xr=Math.max(...o.cover)*KL.LANE+1.15,c=o.done?'#ff9a3a':'#ffd23f';
      poly([S.P(o.x,0,Math.max(ZN,r)),S.P(xl,0,Math.max(ZN,r+1)),S.P(xl,0,Math.max(ZN,r-2.5))],c,.35);
      fq(xl,xr,o.z-2.5,o.z+1,c,0,.38);fq(xl,xr,o.z+.9,o.z+1,c,0,.9);fq(xl,xr,o.z-2.5,o.z-2.4,c,0,.9)}
    // Gebäude rechts: Backsteinsockel, Fensterband, weiße Blende; Glastüren
    wq(1,0,L,0,1.1,'#a5523e');wq(1,0,L,1.1,3.3,'#7fa3b8');wq(1,0,L,2.9,3.3,'#a9c6d6');wq(1,0,L,3.3,CH,'#e6e6e2');
    for(let z=Math.max(0,Math.floor(cz/3)*3);z<to&&z<L;z+=3)wq(1,z,z+.2,1.1,3.3,'#dcdcd8');
    if(!(3+3<cz||3>to)){wq(1,3,5.6,0,3.3,'#f4f4f4');wq(1,3.15,5.45,.05,3.15,'#9cc6dc')}
    // Türen am Laubengang: dunkler Rahmen, Glas bzw. Milchglas; offen = dunkel dahinter
    for(const k in P2_DOORS){const d=P2_DOORS[k];if(d.z+1<cz||d.z-1>to)continue;const o=S.objs.find(q=>q.kind==='tuer'&&q.z===d.z),op=o&&o.open>.2;
      wq(1,d.z-1,d.z+1,0,2.9,'#3a4048');wq(1,d.z-.88,d.z+.88,.08,2.8,op?'#2a2f38':(d.col===0xe4eef2?'#e4eef2':'#8fb8cc'));if(!op&&d.col!==0xe4eef2)wq(1,d.z-.5,d.z-.3,.3,2.6,'#c9e2ee',.7)}
    // Ende des Laubengangs: Backsteinwand mit verspiegelter Glastür (Kiosk-Eingang) – frontal, man sieht nicht hindurch
    face(-HW-.3,HW,0,CH,L,'#a5523e');for(let y=.3;y<CH;y+=.45)face(-HW-.3,HW,y,y+.05,L,'#8e4434');
    face(-1.75,1.75,0,3.35,L,'#2e333a');face(-1.6,-.06,.08,3.2,L,'#7d93a3');face(.06,1.6,.08,3.2,L,'#7d93a3');
    {const r=L-cz;if(r>=ZN&&r<=ze+.01)for(const[x0,w]of[[-1.5,.5],[-.9,.22],[.2,.5],[.85,.2]]){poly([S.P(x0,.1,r),S.P(x0+w,.1,r),S.P(x0+w+.7,3.18,r),S.P(x0+.7,3.18,r)],'#b9ccd8',.55)}
      face(-.3,-.15,1.2,1.9,L,'#c9ced4');face(.15,.3,1.2,1.9,L,'#c9ced4')}
    // Dach des Laubengangs mit Trägern, Blende links, Säulen
    poly([S.P(-HW-.3,CH,ZN),S.P(HW,CH,ZN),S.P(HW,CH,ze),S.P(-HW-.3,CH,ze)],'#e9ebec');
    for(let z=Math.max(0,Math.floor(cz/6)*6);z<to&&z<L;z+=6)fq(-HW-.3,HW,z,z+.3,'#c9ced4',CH);
    wq(-1,0,L,CH-.55,CH,'#f4f4f4');wq(-1,0,L,CH-.6,CH-.55,'#9aa3ad');
    for(let z=Math.max(0,Math.floor(cz/6)*6);z<to&&z<=L;z+=6)face(-HW-.12,-HW+.12,0,CH-.55,z,'#3a4048');
  }
  // ---------- Abschnittsende ----------
  endSection(){
    const S=this;S.running=false;S.v=0;play(null);
    if(S.sec===1){
      // Treppe runter: Bild vom Treppenhaus, Figur läuft die Stufen hinab
      const pic=S.add.image(0,0,'p2treppe').setOrigin(0).setDepth(520).setAlpha(0),fig=S.add.image(60,96,'kp1').setOrigin(.5,1).setScale(2.4).setDepth(521).setAlpha(0);
      const t=S.add.text(GW/2,40,'TREPPE RUNTER!',{fontFamily:F,fontSize:'12px',color:'#ffd23f',stroke:'#1d1a17',strokeThickness:5}).setOrigin(.5).setDepth(522).setAlpha(0);
      S.tweens.add({targets:[pic,fig,t],alpha:1,duration:250});
      S.tweens.add({targets:fig,x:330,y:206,duration:1500,delay:250,ease:'Linear',onUpdate:()=>fig.setTexture(Math.floor(S.time.now/90)%2?'kp1':'kp2')});
      for(let i=0;i<10;i++)snd(i%2?260:220,.05,'square',.04,0,.3+i*.15);
      S.time.delayedCall(1900,()=>{S.cameras.main.fadeOut(250,16,19,31);S.cameras.main.once('camerafadeoutcomplete',()=>{[pic,fig,t].forEach(o=>o.destroy());
        S.urg0[2]=Math.round(Phaser.Math.Clamp(15+(S.urg-30)*.3,15,35));S.buildSection(2);S.render(0);S.cameras.main.fadeIn(300);S.go()})});
      return}
    const pts=Math.max(0,300+Math.round((100-S.urg)*5)+S.polite*25-S.hits*40);addScore(S,'lauf',pts);
    S.registry.set('p2',{hits:S.hits,polite:S.polite,pts,tries:S.tries});
    [523,659,784,1046].forEach((f,i)=>snd(f,.15,'square',.06,0,i*.12));
    S.startDialog([['','Die Glastür am Ende vom Laubengang. Daneben das Schild: KIOSK.'],['DU','Gerade noch rechtzeitig!']],()=>S.scene.start('kiosk'));
  }
}
