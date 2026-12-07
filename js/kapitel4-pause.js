// Zu spät! – Kapitel 4: Die Pause
// Szene `Pause` (Schleichen in der Draufsicht).

// ================= KAPITEL 4: DIE PAUSE (Schleichen in der Draufsicht) =================
const PW=48,PH4=30,PT=16;
const PMAP=(()=>{const g=[];for(let r=0;r<PH4;r++)g.push(Array(PW).fill('g'));
  const rect=(c0,r0,c1,r1,ch)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)g[r][c]=ch};
  rect(2,1,30,8,'r');
  rect(3,10,11,12,'#');rect(14,10,33,12,'#');rect(30,10,33,22,'#');rect(30,16,33,17,'.');rect(30,21,35,22,'#');
  rect(3,13,29,22,'.');rect(14,17,16,19,'o');
  for(const[c,r]of[[6,15],[10,19],[20,15],[25,19],[18,21],[36,12],[38,18],[35,15]])g[r][c]='T';
  for(const[c,r]of[[8,17],[22,17],[12,14]])g[r][c]='P';
  for(const[c,r]of[[4,20],[4,21],[27,14],[28,14],[13,21],[24,22],[2,4],[2,5],[29,3],[29,4],[37,14],[37,15],[39,20]])g[r][c]='b';
  rect(26,20,27,21,'C');rect(17,9,22,9,'F');
  rect(3,23,29,24,'L');rect(3,25,10,27,'#');rect(14,26,18,28,'s');
  rect(34,23,46,28,'#');rect(36,22,39,22,'g');
  rect(40,10,40,21,'=');rect(41,10,46,21,'p');rect(42,13,45,17,'~');
  for(let c=0;c<PW;c++){g[0][c]='=';g[PH4-1][c]='=';}for(let r=0;r<PH4;r++){g[r][0]='=';g[r][PW-1]='=';}
  return g})();
const PZONE=24; // halbe Kantenlänge der Handy-Ecken-Zone in Pixeln (3×3 Felder)
const PSOLID=new Set(['#','=','T','P','C','F','~','p']);
const PSPOTS=[{c:2,r:1,name:'SPORTPLATZ-ECKE'},{c:3,r:24,name:'LAUBENGANG-ECKE'},{c:34,r:20,name:'ECKE ZUR MENSA'}];
window.__zsMap=null;const PGUARDS=[[[5,3],[25,3],[25,6],[5,6]],[[28,2],[28,7],[15,7],[15,2]],[[5,14],[24,14],[24,18],[5,18]],[[20,21],[20,14],[28,16],[28,21]],[[4,23],[15,23]],[[12,24],[26,24]]];
window.__zsMap={get m(){return PMAP},get s(){return PSOLID},get p(){return PSPOTS}};
function makeTextures6(sc){
  canv(sc,'pausemap',PW*PT,PH4*PT,c=>{const R=rng(77);
    for(let r=0;r<PH4;r++)for(let q=0;q<PW;q++){const x=q*PT,y=r*PT,ch=PMAP[r][q];
      const base={g:'#5d8a4e',p:'#5d8a4e',r:'#b5603f',o:'#9aa3ad','.':'#9aa3ad',L:'#8a929c',s:'#e8d7a0',b:'#5d8a4e',C:'#9aa3ad',F:'#9aa3ad',P:'#9aa3ad',T:'#5d8a4e','=':'#3a5a3a','#':'#3a3f48','~':'#4a7ab0'}[ch]||'#5d8a4e';
      c.fillStyle=base;c.fillRect(x,y,PT,PT);
      if(ch==='.'||ch==='o'||ch==='C'||ch==='F'||ch==='P'){c.fillStyle='#8e979f';if((q+r)%2)c.fillRect(x,y,PT,1);c.fillRect(x+((r%2)*8),y,1,PT)}
      if(ch==='g'||ch==='p'||ch==='b'||ch==='T'){for(let i=0;i<5;i++){c.fillStyle=R()<.5?'#6b9a5a':'#4f7a42';c.fillRect(x+Math.floor(R()*15),y+Math.floor(R()*15),1,2)}c.fillStyle='#f4f8ff';for(let i=0;i<3;i++)c.fillRect(x+Math.floor(R()*15),y+Math.floor(R()*15),2,1)}
      if(ch==='r'){c.fillStyle='#c4704f';for(let i=0;i<4;i++)c.fillRect(x+Math.floor(R()*15),y+Math.floor(R()*15),1,1)}
      if(ch==='#'){c.fillStyle='#2e333b';c.fillRect(x,y+PT-1,PT,1);c.fillStyle='#f4f8ff';if(R()<.5)c.fillRect(x+Math.floor(R()*10),y+Math.floor(R()*10),5,2)}
      if(ch==='='){c.fillStyle='#4f7a42';c.fillRect(x+2,y+2,PT-4,PT-4);c.fillStyle='#f4f8ff';c.fillRect(x+3,y+2,6,2)}
      if(ch==='~'){c.fillStyle='#6a9ad0';c.fillRect(x+2,y+5,6,1);c.fillRect(x+8,y+11,5,1)}
      if(ch==='L'){c.fillStyle='#a7aeb6';c.fillRect(x,y,PT,2);c.fillStyle='#7a828c';c.fillRect(x+7,y,2,PT)}
      if(ch==='s'){c.fillStyle='#d4c088';c.fillRect(x+3,y+4,2,1);c.fillRect(x+10,y+9,2,1)}}
    // Spielfeldlinien
    c.strokeStyle='#f4f4f4';c.lineWidth=1;c.strokeRect(3*PT+8,1*PT+8,27*PT,7*PT);c.beginPath();c.moveTo(16*PT+8,PT+8);c.lineTo(16*PT+8,8*PT+8);c.stroke();c.beginPath();c.arc(16*PT+8,4*PT+16,20,0,7);c.stroke();
    // Bunte Bodenmarkierung
    const cx=15*PT+8,cy=18*PT+8,cols=['#e33','#ffd23f','#3fa66b','#2f6fd6','#f28c28','#8a4fbf'];cols.forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,20,i*Math.PI/3,(i+1)*Math.PI/3);c.fill()});
    // Baeume, Pflanzkuebel, Bueste, Container, Fahrradstaender
    for(let r=0;r<PH4;r++)for(let q=0;q<PW;q++){const x=q*PT,y=r*PT,ch=PMAP[r][q];
      if(ch==='T'){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(x+10,y+11,9,0,7);c.fill();c.fillStyle='#7a6450';c.beginPath();c.arc(x+8,y+8,8,0,7);c.fill();c.strokeStyle='#4a3a2a';c.lineWidth=1;for(let k=0;k<6;k++){const a2=k*Math.PI/3;c.beginPath();c.moveTo(x+8,y+8);c.lineTo(x+8+Math.cos(a2)*7,y+8+Math.sin(a2)*7);c.stroke()}c.fillStyle='#5a4030';c.fillRect(x+7,y+7,3,3);c.fillStyle='#f4f8ff';c.fillRect(x+3,y+4,4,2);c.fillRect(x+10,y+10,4,2);c.fillRect(x+9,y+2,3,1)}
      if(ch==='P'){c.fillStyle='#7a828c';c.fillRect(x+1,y+1,14,14);c.fillStyle='#4f7a42';c.fillRect(x+3,y+3,10,10);c.fillStyle='#f4f8ff';c.fillRect(x+4,y+4,5,2)}
      if(ch==='b'){c.fillStyle='#2f5a2a';c.beginPath();c.arc(x+8,y+8,8,0,7);c.fill();c.fillStyle='#3f7a3a';c.beginPath();c.arc(x+6,y+6,5,0,7);c.fill();c.fillStyle='#f4f8ff';c.fillRect(x+4,y+3,4,1)}
      if(ch==='C'){c.fillStyle='#2f6fd6';c.fillRect(x,y,PT,PT);c.fillStyle='#1f4fa0';c.fillRect(x,y+5,PT,1);c.fillRect(x,y+10,PT,1);c.fillStyle='#f4f8ff';c.fillRect(x,y,PT,2)}
      if(ch==='F'){c.fillStyle='#5f6b77';c.fillRect(x,y+7,PT,2);for(let k=2;k<PT;k+=5)c.fillRect(x+k,y+3,1,10)}}
    mt(c,'SPORTPLATZ',12*PT,1*PT+3,'#fff');mt(c,'SCHULHOF',12*PT,13*PT+4,'#1d1a17');mt(c,'LAUBENGANG',15*PT,23*PT+5,'#1d1a17');mt(c,'WC',6*PT,26*PT,'#fff');mt(c,'MENSA',39*PT,25*PT,'#fff');
    mt(c,'FRIEDRICH-EBERT-PARK',41*PT,11*PT,'#fff');mt(c,'BETRETEN VERBOTEN',41*PT+4,19*PT+6,'#ffd23f');mt(c,'SPIELPLATZ',14*PT,29*PT-11,'#1d1a17');
  });
  pix(sc,'guard',['...hhhh...','..hhhhhh..','.yyhsshyy.','yyyyyyyyyy','yyy.yy.yyy','yyyyyyyyyy','.yyyyyyyy.','..pp..pp..'],{h:'#5a4030',s:'#f2c6a0',y:'#ffd23f',p:'#2a2f45'});
  pix(sc,'phoneI',['kkkkk','kbbbk','kbwbk','kbbbk','kbbbk','kkwkk'],{k:'#1d1a17',b:'#9fd8ff',w:'#fff'});
  pix(sc,'boerek',['..yyyyyyy..','.yYyYyYyYy.','yYyyYyyYyYy','.yYyYyYyYy.','..yyyyyyy..'],{y:'#f0c060',Y:'#c4893a'});
  pix(sc,'durst',['.kkkk.','kooook','kowwok','kooook','kooook','kkkkkk'],{k:'#1d1a17',o:'#f28c28',w:'#fff'});
}

class Pause extends Phaser.Scene{
  constructor(){super('pause')}
  create(){
    const S=this;S.gsec=6300;S.hp=3;S.parts=0;S.caughtN=0;S.susp=0;S.dialog=null;S.paused=false;S.dbox=null;S.typeEv=null;S.running=false;S.boost=0;S.hasDurst=false;S.drinkT=0;S.distract=0;S.inv=0;S.prevA=false;S.phoneT=0;S.suspN=0;window.__zsPaused=false;
    S.add.image(0,0,'pausemap').setOrigin(0);
    // Handy-Ecken: leuchtende Bodenzone (3×3 Felder), hüpfendes Handy, Schild „HANDY-ECKE“
    S.zoneG=S.add.graphics().setDepth(3);S.arrowG=S.add.graphics().setScrollFactor(0).setDepth(48);
    S.spots=PSPOTS.map(sp=>{const x=sp.c*PT+8,y=sp.r*PT+8;const m=S.add.image(x,y-2,'phoneI').setScale(2).setDepth(7);S.tweens.add({targets:m,y:y-7,duration:450,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
      const up=y>3*PT;const lbl=S.add.text(x,up?y-PZONE-2:y+PZONE+2,'HANDY-ECKE',{fontFamily:F,fontSize:'5px',color:'#fff',backgroundColor:'#1f4fa0',padding:{x:2,y:2}}).setOrigin(.5,up?1:0).setDepth(7);return{...sp,x,y,prog:0,done:false,m,lbl}});
    S.items=[{k:'boerek',x:38*PT+8,y:22*PT+8},{k:'durst',x:9*PT+8,y:21*PT+8},{k:'durst',x:36*PT+8,y:19*PT+8}].map(o=>{o.spr=S.add.image(o.x,o.y,o.k).setDepth(4);S.tweens.add({targets:o.spr,y:o.y-2,duration:500,yoyo:true,repeat:-1});return o});
    S.cones=S.add.graphics().setDepth(6);
    S.guards=PGUARDS.map((path,i)=>{const[c,r]=path[0];const g={path,wi:1,x:c*PT+8,y:r*PT+8,ang:0,wait:0,spr:S.add.image(c*PT+8,r*PT+8,'guard').setDepth(8),q:S.add.text(0,0,'',{fontFamily:F,fontSize:'6px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:2,y:1}}).setOrigin(.5,1).setDepth(20).setVisible(false)};return g});
    S.p={x:28*PT+8,y:15*PT+8,spr:S.add.image(0,0,'topP').setDepth(9)};
    S.phoneSpr=S.add.image(0,0,'phoneI').setDepth(12).setVisible(false);
    S.cameras.main.setBounds(0,0,PW*PT,PH4*PT);S.cameras.main.startFollow(S.p.spr,true,.15,.15);
    const T=(x,y,s,sz=7,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setScrollFactor(0).setDepth(50);
    S.hud=S.add.graphics().setScrollFactor(0).setDepth(49);S.hearts=[0,1,2].map(i=>S.add.image(8+i*10,6,'heart').setOrigin(0).setScrollFactor(0).setDepth(50));
    S.tInfo=T(80,4,'',7,'#ffd23f');S.tTime=T(GW-8,4,'').setOrigin(1,0);S.tMsg=T(GW/2,GH/2-30,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4).setDepth(60);
    S.tMute=T(44,4,'♪',8);S.tPause=T(60,4,'II',8);S.tSusp=T(8,20,'VERDACHT',5,'#ff9f80');
    S.pad=S.add.graphics().setScrollFactor(0).setDepth(55);S.padC={x:46,y:166,r:32};S.btnA={x:300,y:184,r:16};S.btnB={x:346,y:168,r:20};
    S.lblA=T(300,184,'A',8).setOrigin(.5);S.lblB=T(346,168,'B',8).setOrigin(.5);S.touch=S.sys.game.device.input.touch;
    S.ui=S.add.graphics().setScrollFactor(0).setDepth(58);S.tPhone=T(GW/2,150,'',6,'#1d1a17').setOrigin(.5).setDepth(59);
    S.cur=S.input.keyboard.createCursorKeys();S.kB=S.input.keyboard.addKey('X');S.kA=S.input.keyboard.addKey('SPACE');S.input.addPointer(3);
    S.input.on('pointerdown',p=>{unlock();S.touch=true;if(S.dialog){S.advance();return}if(S.paused){S.paused=false;window.__zsPaused=false;S.tMsg.setAlpha(0);return}
      if(p.y<16&&p.x>38&&p.x<54){music=!music;S.tMute.setAlpha(music?1:.35);return}if(p.y<16&&p.x>56&&p.x<72){S.paused=true;window.__zsPaused=true;S.msg('PAUSE – TIPPEN',99999)}});
    S.input.keyboard.on('keydown',e=>{if(S.dialog&&['Space','Enter','KeyX','ArrowUp'].includes(e.code))S.advance();else if(e.code==='KeyP'){S.paused=!S.paused;window.__zsPaused=S.paused}});
    S.events.once('shutdown',()=>clearInterval(songTimer));
    play('office');
    S.startDialog([['','KAPITEL 4: DIE PAUSE'],['','09:35 Uhr. Gong! Große Pause. Draußen liegt Schnee.'],['DU','Nächste Stunde Mathearbeit … und ich hab nichts gelernt.'],['DU','Die KI auf meinem Handy könnte mir einen Spickzettel bauen. Aber Handys sind auf dem Schulhof verboten.'],['DU','Also ab in die Ecken, wo keine Aufsicht hinguckt: hinten am Sportplatz, ganz hinten am Laubengang und an der Ecke zur Mensa.'],['','Halte an jeder Handy-Ecke B gedrückt, bis der Spickzettel-Teil geladen ist. Bleib aus den gelben Blickfeldern der Aufsichten, sonst: Handy weg!'],['','In Büschen bist du unsichtbar. Den Durstlöscher trinkst du mit A aus. Der Knall lenkt alle Aufsichten in der Nähe ab. Der Gong kommt um 09:50.']],()=>{S.running=true;play('becker')});
  }
  solidAt(x,y){const c=Math.floor(x/PT),r=Math.floor(y/PT);if(r<0||c<0||r>=PH4||c>=PW)return true;return PSOLID.has(PMAP[r][c])}
  tileAt(x,y){const c=Math.floor(x/PT),r=Math.floor(y/PT);return(PMAP[r]||[])[c]}
  move(o,dx,dy){const h=4;if(dx){const nx=o.x+dx;if(!this.solidAt(nx+Math.sign(dx)*h,o.y-h)&&!this.solidAt(nx+Math.sign(dx)*h,o.y+h))o.x=nx}if(dy){const ny=o.y+dy;if(!this.solidAt(o.x-h,ny+Math.sign(dy)*h)&&!this.solidAt(o.x+h,ny+Math.sign(dy)*h))o.y=ny}}
  los(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/5);for(let i=1;i<n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,ch=this.tileAt(x,y);if(ch==='#'||ch==='='||ch==='C'||ch==='T')return false}return true}
  sees(g){const S=this;if(g.dist>0)return false;const p=S.p,dx=p.x-g.x,dy=p.y-g.y,d=Math.hypot(dx,dy);if(d>78)return false;let a=Math.atan2(dy,dx)-g.ang;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>0.55)return false;if(S.tileAt(p.x,p.y)==='b')return false;return S.los(g.x,g.y,p.x,p.y)}
  msg(s,ms=1200){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);if(ms<99999)this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  shout(g,s,ms=1200){g.q.setText(s).setVisible(true);if(g.qEv)g.qEv.remove();g.qEv=this.time.delayedCall(ms,()=>g.q.setVisible(false))}
  caught(g){
    const S=this;if(S.inv>0)return;S.hp--;S.caughtN++;S.inv=2.5;S.phoneT=0;for(const sp of S.spots)if(!sp.done)sp.prog=0;S.shout(g,'HANDY HER!',1500);S.cameras.main.shake(200,.01);snd(1400,.15,'square',.06);snd(1400,.15,'square',.06,0,.2);S.gsec+=30;
    if(S.hp<=0){S.running=false;S.startDialog([['AUFSICHT','So. Das Handy kannst du dir nach der Schule bei der Schulleitung abholen.'],['DU','Neeeein!'],['','Kapitel 4 nochmal! Diesmal unauffälliger.']],()=>S.scene.restart());return}
    S.msg('ERWISCHT! HANDY WEG. +30 S',1500);S.p.x=28*PT+8;S.p.y=15*PT+8}
  bang(){const S=this;S.msg('KNALL!',900);noise(.4,.25);snd(90,.4,'sawtooth',.1,-40);S.cameras.main.shake(250,.012);
    for(const g of S.guards){const d=Math.hypot(g.x-S.p.x,g.y-S.p.y);if(d<200){g.dist=4.5;g.ang=Math.atan2(S.p.y-g.y,S.p.x-g.x)+Math.PI;S.shout(g,'WAS WAR DAS?!',1600)}}
    const r=S.add.circle(S.p.x,S.p.y,6,0xffffff,0).setStrokeStyle(2,0xffffff).setDepth(15);S.tweens.add({targets:r,radius:120,alpha:0,duration:600,onComplete:()=>r.destroy()})}
  finish(full){
    const S=this;S.running=false;S.ui.clear();S.tPhone.setText('');play(null);
    const lines=full?[['','Spickzettel komplett! Die KI hat geliefert:'],['HANDY','Binomische Formeln: (a+b)² = a² + 2ab + b². Satz des Pythagoras: a² + b² = c². Prozentwert: W = G · p : 100.'],['DU','Perfekt. Jetzt nur noch unbemerkt in die Mathearbeit …'],['','GONG! Die Pause ist vorbei.']]
      :[['','GONG! Die Pause ist vorbei.'],['DU',`Mist, der Spickzettel ist nur zu ${S.parts} von 3 fertig …`],['DU','Na ja. Vielleicht hätte ich einfach lernen sollen.']];
    [523,659,784].forEach((f,i)=>snd(f,.15,'square',.05,0,i*.12));
    S.startDialog(lines,()=>{const left=Math.max(0,7200-S.gsec),pts=Math.max(0,S.parts*400+(full?600:0)+Math.round(left*1.5)-S.caughtN*150-S.suspN*50);addScore(S,4,pts);S.registry.set('k4',{parts:S.parts,time:S.gsec});
      S.scene.start('end',{ch:4,pts,arrival:S.gsec,parts:S.parts,caught:S.caughtN,susp:S.suspN})});
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000;
    let vx=0,vy=0;const k=S.cur;if(k.left.isDown)vx-=1;if(k.right.isDown)vx+=1;if(k.up.isDown)vy-=1;if(k.down.isDown)vy+=1;
    let bDown=S.kB.isDown,aDown=S.kA.isDown;
    if(S.touch)for(const p of S.input.manager.pointers){if(!p.isDown)continue;const dx=p.x-S.padC.x,dy=p.y-S.padC.y,d=Math.hypot(dx,dy);if(d<S.padC.r+14&&d>5){vx=dx/d;vy=dy/d}
      if(Math.hypot(p.x-S.btnB.x,p.y-S.btnB.y)<S.btnB.r+8)bDown=true;if(Math.hypot(p.x-S.btnA.x,p.y-S.btnA.y)<S.btnA.r+8)aDown=true}
    // HUD + Steuerung zeichnen
    const g=S.pad;g.clear();const showPad=S.touch&&!S.dialog;S.lblA.setVisible(showPad);S.lblB.setVisible(showPad);
    if(showPad){const P=S.padC;g.fillStyle(0x1d1a17,.45).fillCircle(P.x,P.y,P.r).lineStyle(2,0xffffff,.6).strokeCircle(P.x,P.y,P.r);g.fillStyle(0xffffff,.8).fillTriangle(P.x,P.y-25,P.x-6,P.y-15,P.x+6,P.y-15).fillTriangle(P.x,P.y+25,P.x-6,P.y+15,P.x+6,P.y+15).fillTriangle(P.x-25,P.y,P.x-15,P.y-6,P.x-15,P.y+6).fillTriangle(P.x+25,P.y,P.x+15,P.y-6,P.x+15,P.y+6);
      for(const[b,on]of[[S.btnA,aDown],[S.btnB,bDown]]){g.fillStyle(0x1d1a17,on?.75:.4).fillCircle(b.x,b.y,b.r).lineStyle(2,0xffffff,on?.9:.5).strokeCircle(b.x,b.y,b.r)}}
    const h=S.hud;h.clear();h.fillStyle(0x1d1a17,.9).fillRect(0,0,GW,16);S.hearts.forEach((hh,i)=>hh.setTexture(i<S.hp?'heart':'heart0'));
    S.tInfo.setText(`SPICKZETTEL ${S.parts}/3`);S.tTime.setText(fmt(S.gsec)+' / GONG 09:50').setColor(S.gsec>6900?'#ff6b5e':'#fff');
    h.fillStyle(0x1d1a17,.85).fillRect(4,18,82,10).fillStyle(0x444444).fillRect(46,20,38,6).fillStyle(S.susp>70?0xe33333:0xff9f80).fillRect(46,20,.38*S.susp,6);
    S.drawZones(time);
    if(S.dialog||S.paused||!S.running){S.drawCones();S.arrowG.clear();return}
    S.gsec+=dt*6;if(S.gsec>=7200){S.finish(false);return}
    S.inv=Math.max(0,S.inv-dt);S.boost=Math.max(0,S.boost-dt);
    // Durstloescher austrinken
    if(S.hasDurst&&aDown){S.drinkT+=dt;vx*=.3;vy*=.3;if(S.drinkT>=1.6){S.hasDurst=false;S.drinkT=0;S.bang()}}else if(!aDown)S.drinkT=0;
    if(aDown&&!S.prevA&&!S.hasDurst)S.msg('KEIN DURSTLÖSCHER',700);S.prevA=aDown;
    // Handy
    const spot=S.spots.find(sp=>!sp.done&&Math.abs(sp.x-S.p.x)<=PZONE&&Math.abs(sp.y-S.p.y)<=PZONE);
    S.phoneOut=bDown;if(bDown){vx=0;vy=0}
    const sp=(S.boost>0?100:62);S.move(S.p,vx*sp*dt,vy*sp*dt);
    S.p.spr.setPosition(Math.round(S.p.x),Math.round(S.p.y)).setFlipX(vx<0).setVisible(!(S.inv>0&&Math.floor(time/80)%2));
    S.p.spr.setAlpha(S.tileAt(S.p.x,S.p.y)==='b'?.5:1);
    S.phoneSpr.setVisible(bDown).setPosition(S.p.x+7,S.p.y-9);
    S.ui.clear();S.tPhone.setText('').setColor('#1d1a17');
    if(spot&&!bDown){S.ui.fillStyle(0x1f4fa0).fillRect(GW/2-100,137,200,15).lineStyle(2,0xffffff).strokeRect(GW/2-100,137,200,15);S.tPhone.setColor('#fff').setY(145).setText((S.touch?'B':'X')+' HALTEN: SPICKZETTEL LADEN')}
    if(bDown&&spot){spot.prog+=dt/3;const w=120;S.ui.fillStyle(0xf4f4f4).fillRect(GW/2-w/2-4,136,w+8,28).lineStyle(2,0x1d1a17).strokeRect(GW/2-w/2-4,136,w+8,28).fillStyle(0xdddddd).fillRect(GW/2-w/2,154,w,5).fillStyle(0x2f6fd6).fillRect(GW/2-w/2,154,w*Math.min(1,spot.prog),5);
      S.tPhone.setText(['KI: Mach mir einen Spickzettel …','KI: Schreibe Formeln …','KI: Fast fertig …'][Math.min(2,Math.floor(spot.prog*3))]).setY(144);
      if(Math.floor(time/200)%2)snd(1500,.02,'square',.015);
      if(spot.prog>=1){spot.done=true;S.parts++;spot.m.destroy();spot.lbl.setText('ERLEDIGT').setBackgroundColor('#3fa66b');S.msg(`SPICKZETTEL-TEIL ${S.parts}/3!`,1300);[784,988,1175].forEach((f,i)=>snd(f,.08,'square',.05,0,i*.07));if(S.parts>=3){S.finish(true);return}}}
    else if(bDown&&!spot&&!S.noSpotMsg){S.noSpotMsg=true;S.msg('HIER IST ES ZU RISKANT!',900);S.time.delayedCall(1200,()=>S.noSpotMsg=false)}
    // Items
    for(const it of S.items){if(it.got)continue;if(Math.hypot(it.x-S.p.x,it.y-S.p.y)<10){it.got=true;it.spr.destroy();
      if(it.k==='boerek'){S.boost=8;S.msg('BÖREK-KÄSESTANGE! TURBO!',1200);snd(400,.3,'sawtooth',.06,600)}else{S.hasDurst=true;S.msg('DURSTLÖSCHER! A HALTEN ZUM AUSTRINKEN',1600);snd(700,.1,'square',.05)}}}
    // Aufsichten
    let seen=false;
    for(const gd of S.guards){
      if(gd.dist>0){gd.dist-=dt}else if(gd.wait>0){gd.wait-=dt;gd.ang+=dt*1.6*(gd.wi%2?1:-1)}
      else{const[c,r]=gd.path[gd.wi],tx=c*PT+8,ty=r*PT+8,dx=tx-gd.x,dy=ty-gd.y,d=Math.hypot(dx,dy);
        if(d<1.5){gd.wi=(gd.wi+1)%gd.path.length;gd.wait=1+Math.random()*.8}else{const sp2=26;gd.x+=dx/d*Math.min(d,sp2*dt);gd.y+=dy/d*Math.min(d,sp2*dt);const ta=Math.atan2(dy,dx);let da=ta-gd.ang;da=Math.atan2(Math.sin(da),Math.cos(da));gd.ang+=da*Math.min(1,dt*6)}}
      gd.spr.setPosition(Math.round(gd.x),Math.round(gd.y));gd.q.setPosition(gd.x,gd.y-9);
      if(S.inv<=0&&S.sees(gd)){seen=true;if(S.phoneOut){S.caught(gd);break}if(S.susp<5)S.shout(gd,'HM?',800)}}
    if(seen&&!S.phoneOut)S.susp=Math.min(100,S.susp+dt*40);else S.susp=Math.max(0,S.susp-dt*12);
    if(S.susp>=100){S.susp=0;S.suspN++;S.gsec+=30;S.msg('„WAS SCHLEICHST DU HIER RUM?“ +30 S',1600);S.p.x=15*PT+8;S.p.y=16*PT+8;S.inv=1.5}
    S.drawCones();
  }
  drawZones(time){
    const S=this,g=S.zoneG,Z=PZONE,pulse=.5+.5*Math.sin(time/220);g.clear();
    for(const sp of S.spots){
      if(sp.done){g.fillStyle(0x3fa66b,.22).fillRect(sp.x-Z,sp.y-Z,2*Z,2*Z).lineStyle(1,0x3fa66b,.9).strokeRect(sp.x-Z+.5,sp.y-Z+.5,2*Z-1,2*Z-1);continue}
      g.fillStyle(0x3fd0ff,.16+.16*pulse).fillRect(sp.x-Z,sp.y-Z,2*Z,2*Z);
      g.lineStyle(2,0x3fd0ff,.55+.45*pulse).strokeRect(sp.x-Z+1,sp.y-Z+1,2*Z-2,2*Z-2);
      // weiße Eckwinkel
      g.fillStyle(0xffffff,.95);for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const cx=sp.x+sx*Z-(sx>0?6:0),cy=sp.y+sy*Z-(sy>0?2:0);g.fillRect(cx,cy,6,2);g.fillRect(sp.x+sx*Z-(sx>0?2:0),sp.y+sy*Z-(sy>0?6:0),2,6)}
      if(sp.prog>0){g.lineStyle(3,0xffffff,1).beginPath().arc(sp.x,sp.y,12,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,sp.prog)).strokePath()}}
    // Pfeile am Bildschirmrand zu Handy-Ecken außerhalb des Bildes
    const a=S.arrowG;a.clear();if(!S.running||S.dialog)return;const cam=S.cameras.main,top=20,m=10;
    for(const sp of S.spots){if(sp.done)continue;const sx=sp.x-cam.scrollX,sy=sp.y-cam.scrollY;if(sx>0&&sx<GW&&sy>top&&sy<GH)continue;
      const cx=GW/2,cy=(GH+top)/2,dx=sx-cx,dy=sy-cy,k=Math.min((GW/2-m)/Math.abs(dx||1e-6),((GH-top)/2-m)/Math.abs(dy||1e-6)),px=cx+dx*k,py=cy+dy*k,ang=Math.atan2(dy,dx);
      const tri=(r,col,al)=>{a.fillStyle(col,al).fillTriangle(px+Math.cos(ang)*r,py+Math.sin(ang)*r,px+Math.cos(ang+2.4)*r,py+Math.sin(ang+2.4)*r,px+Math.cos(ang-2.4)*r,py+Math.sin(ang-2.4)*r)};
      tri(10,0x1d1a17,.9);tri(7,0x3fd0ff,.7+.3*pulse)}
  }
  drawCones(){
    const S=this,g=S.cones;g.clear();
    for(const gd of S.guards){const col=gd.dist>0?0x9aa3ad:0xffd23f;g.fillStyle(col,.22);const pts=[{x:gd.x,y:gd.y}];
      for(let i=0;i<=10;i++){const a=gd.ang-0.55+1.1*i/10;let L=78;for(let d=6;d<=78;d+=6){const ch=S.tileAt(gd.x+Math.cos(a)*d,gd.y+Math.sin(a)*d);if(ch==='#'||ch==='='||ch==='C'||ch==='T'){L=d;break}}pts.push({x:gd.x+Math.cos(a)*L,y:gd.y+Math.sin(a)*L})}
      g.fillPoints(pts,true)}
  }
}
for(const m of['startDialog','showLine','advance'])Pause.prototype[m]=Level.prototype[m];
