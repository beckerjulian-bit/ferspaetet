// FERspätet! – Geheimlevel „Pausenkick“ auf dem Bolzplatz (aus Kapitel 4)
// Szene `Bolz`: Wer in der Pause den versteckten Fußball findet und damit zu einem Tor auf dem Ascheplatz geht, spielt
// drei gegen drei (plus Torwart) gegen die 9b. Arcade-Fußball in Draufsicht: Man steuert immer den eigenen Spieler am Ball
// bzw. den, der dem Ball am nächsten ist. A = Schuss (halten lädt, voll geladen = Superschuss), B = Pass oder Grätsche.
// Die eigene Mannschaft (9a) spielt nach rechts, grüne Leibchen; die 9b nach links, orange Leibchen.

const BZ={W:640,X0:30,X1:610,Y0:42,Y1:198,CY:120,GOAL:20,TIME:90};
// Grundpositionen (Mannschaft 0); Mannschaft 1 gespiegelt
const BZ_HOME=[{x:42,y:120,kp:1},{x:240,y:120},{x:190,y:76},{x:190,y:164}];
const BZ_NAMES=[['Lea','Mo','Emre','Ben'],['Tim','Aylin','Jan','Mia']];

function makeTexturesBolz(sc){
  // Platz: Ascheplatz mit Grasflecken und Schnee, Kreidelinien, Tore mit Netz, ringsum verschneiter Rasen und Zaun
  canv(sc,'bz_platz',BZ.W,GH,c=>{const R=rng(41),rn=n=>Math.floor(R()*n);
    c.fillStyle='#e9eef2';c.fillRect(0,0,BZ.W,GH);c.fillStyle='#cdd6c8';for(let i=0;i<400;i++)c.fillRect(rn(BZ.W),rn(GH),2,1);
    c.fillStyle='#5a6070';c.fillRect(0,22,BZ.W,2);for(let x=0;x<BZ.W;x+=8)c.fillRect(x,14,1,10);c.fillRect(0,14,BZ.W,1);
    c.fillStyle='#b5603f';c.fillRect(BZ.X0-6,BZ.Y0-6,BZ.X1-BZ.X0+12,BZ.Y1-BZ.Y0+12);
    for(let i=0;i<900;i++){c.fillStyle=R()<.5?'#c4704f':'#a5553a';c.fillRect(BZ.X0-6+rn(BZ.X1-BZ.X0+12),BZ.Y0-6+rn(BZ.Y1-BZ.Y0+12),1,1)}
    for(let i=0;i<26;i++){c.fillStyle='#7a8a4e';c.fillRect(BZ.X0+rn(BZ.X1-BZ.X0-20),BZ.Y0+rn(BZ.Y1-BZ.Y0-10),6+rn(14),3+rn(6))}
    for(let i=0;i<40;i++){c.fillStyle='#f4f8ff';c.fillRect(BZ.X0-6+rn(BZ.X1-BZ.X0+12),BZ.Y0-6+rn(BZ.Y1-BZ.Y0+12),2+rn(6),1+rn(2))}
    c.fillStyle='rgba(244,244,244,.75)';const L=(x,y,w,h)=>c.fillRect(x,y,w,h);
    L(BZ.X0,BZ.Y0,BZ.X1-BZ.X0,1);L(BZ.X0,BZ.Y1,BZ.X1-BZ.X0,1);L(BZ.X0,BZ.Y0,1,BZ.Y1-BZ.Y0);L(BZ.X1,BZ.Y0,1,BZ.Y1-BZ.Y0+1);L(BZ.W/2,BZ.Y0,1,BZ.Y1-BZ.Y0);
    c.strokeStyle='rgba(244,244,244,.75)';c.lineWidth=1;c.beginPath();c.arc(BZ.W/2+.5,BZ.CY+.5,24,0,7);c.stroke();
    for(const[x,d]of[[BZ.X0,1],[BZ.X1,-1]]){c.strokeRect(Math.min(x,x+d*52)+.5,BZ.CY-38+.5,52,76);c.fillRect(x+d*36,BZ.CY,1,1)}
    mt(c,'BOLZPLATZ FER',BZ.W/2-26,30,'#5a6070')});
  // Tor (von oben): Pfosten, Latte als Schatten, Netz
  canv(sc,'bz_tor',14,46,c=>{c.fillStyle='rgba(244,244,244,.35)';for(let y=0;y<46;y+=3)c.fillRect(0,y,12,1);for(let x=0;x<12;x+=3)c.fillRect(x,0,1,46);
    c.fillStyle='#f4f4f4';c.fillRect(11,0,3,46);c.fillRect(0,0,14,2);c.fillRect(0,44,14,2);c.fillStyle='#9aa3ad';c.fillRect(11,2,1,42)});
  pix(sc,'bz_ball',['.kww.','kwwkw','wkwww','wwwkk','.wkw.'],{k:'#1d1a17',w:'#f4f4f4'});
  // Spielerinnen und Spieler (erfunden): Kopf, Jacke, Leibchen, Hose, Schuhe – zur Seite gewandt
  const HEAD=['...hhhh...','..hhhhhh..','..hhsssh..','..hsssse..','...ssss...'];
  const TORSO=['..jvvvvj..','.jjvvvvjj.','.j.vvvv.j.','.g.vvvv.g.'];
  const LEGS={st:['...pppp...','...pppp...','...p..p...','...p..p...','..kk..kk..'],r1:['...pppp...','...pp.pp..','..pp...pp.','..p.....k.','.kk.......'],
    r2:['...pppp...','...pppp...','....pp....','....pp....','....kkk...'],kick:['...pppp...','...ppppppk','...pp.....','...pp.....','...kk.....']};
  const LOOKS=[[{h:'#d9473b',s:'#f2c6a0',j:'#2f6fd6',p:'#2a2f45'},{h:'#3a2a1a',s:'#c9915e',j:'#3a3f48',p:'#1d1a17'},{h:'#e8c25a',s:'#f2c6a0',j:'#8a4f9a',p:'#2a2f45'},{h:'#1d1a17',s:'#8a5a3a',j:'#d9473b',p:'#3a3f48'}],
    [{h:'#6a4526',s:'#f2c6a0',j:'#1f4fa0',p:'#1d1a17'},{h:'#1d1a17',s:'#d9a876',j:'#3fa66b',p:'#2a2f45'},{h:'#c9a040',s:'#f2c6a0',j:'#5a6070',p:'#1d1a17'},{h:'#7a3a1a',s:'#e8b890',j:'#2f2f3a',p:'#3a3f48'}]];
  LOOKS.forEach((team,t)=>team.forEach((L,i)=>{const kp=i===0,v=kp?(t?'#ffd23f':'#5ac8f0'):(t?'#f28c28':'#3fa66b');
    const pal={...L,v,g:kp?'#f4f4f4':L.s,k:'#1d1a17',e:'#1d1a17'};
    for(const f in LEGS)pix(sc,`bz_${t}${i}_${f}`,[...HEAD,...TORSO,...LEGS[f]],pal)}));
}

class Bolz extends Phaser.Scene{
  constructor(){super('bolz')}
  create(){
    const S=this;window.__zsBolz=S;window.__zsPaused=false;S.paused=false;S.dialog=null;S.dbox=null;S.typeEv=null;
    S.score=[0,0];S.t=BZ.TIME;S.state='intro';S.freeze=0;S.charge=0;S.prevA=false;S.prevB=false;S.ctrl=null;S.swT=0;S.goalsShot=0;S.supers=0;
    S.add.image(0,0,'bz_platz').setOrigin(0);
    S.add.image(BZ.X0-12,BZ.CY-23,'bz_tor').setOrigin(0).setDepth(BZ.CY);S.add.image(BZ.X1+12,BZ.CY-23,'bz_tor').setOrigin(1,0).setFlipX(true).setDepth(BZ.CY);
    S.shadowG=S.add.graphics().setDepth(1);S.fx=S.add.graphics().setDepth(400);
    S.pl=[];for(let t=0;t<2;t++)for(let i=0;i<4;i++){const h=BZ_HOME[i],x=t?BZ.W-h.x:h.x;
      const p={t,i,kp:!!h.kp,x,y:h.y,hx:x,hy:h.y,face:t?-1:1,vx:0,vy:0,stun:0,slide:0,cd:0,run:0,kick:0,spr:S.add.image(x,h.y,`bz_${t}${i}_st`).setOrigin(.5,1).setScale(1.5)};
      p.tag=S.add.text(0,0,BZ_NAMES[t][i],{fontFamily:F,fontSize:'5px',color:t?'#ffd9a8':'#c8f5c8'}).setOrigin(.5,1).setDepth(390);S.pl.push(p)}
    S.ball={x:BZ.W/2,y:BZ.CY,z:0,vx:0,vy:0,vz:0,owner:null,last:0,passTo:null,sup:0,spr:S.add.image(0,0,'bz_ball').setDepth(300)};
    S.cameras.main.setBounds(0,0,BZ.W,GH);
    // HUD und Touch-Steuerung
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setScrollFactor(0).setDepth(500);
    S.hud=S.add.graphics().setScrollFactor(0).setDepth(499);S.tScore=T(GW/2,4,'',8,'#ffd23f').setOrigin(.5,0);S.tTime=T(GW-8,4,'').setOrigin(1,0);
    S.btnM=T(8,4,'♪',8);S.btnP=T(24,4,'II',8);
    S.tBig=T(GW/2,90,'',16,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',6).setAlign('center').setDepth(520);
    S.tMsg=T(GW/2,40,'',7,'#fff').setOrigin(.5).setStroke('#1d1a17',3).setDepth(520);
    S.pad=S.add.graphics().setScrollFactor(0).setDepth(505);S.padC={x:46,y:166,r:32};S.btnA={x:300,y:184,r:18};S.btnB={x:348,y:160,r:18};
    S.lblA=T(300,184,'A',8).setOrigin(.5).setDepth(506);S.lblB=T(348,160,'B',8).setOrigin(.5).setDepth(506);
    S.lblA2=T(300,160,'SCHUSS',5).setOrigin(.5).setDepth(506);S.lblB2=T(348,136,'PASS',5).setOrigin(.5).setDepth(506);
    S.touch=S.sys.game.device.input.touch;S.cur=S.input.keyboard.createCursorKeys();S.kA=S.input.keyboard.addKey('SPACE');S.kB=S.input.keyboard.addKey('X');S.input.addPointer(3);
    S.input.on('pointerdown',p=>{unlock();if(S.dialog){S.advance();return}if(S.paused){S.setPause(false);return}
      if(p.y<16&&p.x<18){music=!music;S.btnM.setAlpha(music?1:.35);return}if(p.y<16&&p.x>20&&p.x<36){S.setPause(true);return}S.touch=true});
    S.input.keyboard.on('keydown',e=>{if(S.dialog&&['Space','Enter','KeyX'].includes(e.code)){S.advance();return}if(e.code==='KeyP')S.setPause(!S.paused);if(e.code==='KeyM'){music=!music;S.btnM.setAlpha(music?1:.35)}});
    S.events.once('shutdown',()=>{window.__zsBolz=null});
    play('bolz');
    const A=S.touch?'A':'die Leertaste',B=S.touch?'B':'X';
    S.startDialog([['','GEHEIMLEVEL: PAUSENKICK AUF DEM BOLZPLATZ'],['','9a gegen 9b, drei gegen drei plus Torwart. Ihr spielt nach rechts.'],
      ['',`Du steuerst den Spieler mit dem gelben Pfeil. ${A} halten und loslassen: Schuss. Voll aufgeladen gibt es einen SUPERSCHUSS!`],
      ['',`${B} am Ball: Pass. ${B} ohne Ball: Grätsche – aber nur von der Seite oder von hinten, sonst ist es Foul.`],['','Anderthalb Minuten, bis die Aufsicht pfeift. Anstoß!']],()=>S.kickoff(0));
  }
  setPause(v){this.paused=v;window.__zsPaused=v;this.msg(v?'PAUSE – TIPPEN':'',v?99999:1)}
  msg(s,ms=1200){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);if(ms<99999)this.tweens.add({targets:t,alpha:0,delay:ms,duration:250})}
  big(s,ms=1200){const t=this.tBig;t.setText(s).setAlpha(1).setScale(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,scale:{from:1.4,to:1},duration:250});this.tweens.add({targets:t,alpha:0,delay:ms,duration:250})}
  whistle(n=1){for(let i=0;i<n;i++){snd(2900,.12,'square',.04,-200,i*.2);snd(3100,.12,'triangle',.03,-200,i*.2)}}
  kickoff(team){
    const S=this,b=S.ball;S.state='play';S.freeze=1.1;
    for(const p of S.pl){p.x=p.hx;p.y=p.hy;p.vx=p.vy=0;p.stun=p.slide=0;p.cd=0;p.face=p.t?-1:1}
    const c=S.pl.find(p=>p.t===team&&p.i===1);c.x=BZ.W/2+(team?14:-14);c.y=BZ.CY;
    b.x=BZ.W/2;b.y=BZ.CY;b.z=b.vx=b.vy=b.vz=0;b.owner=null;b.passTo=null;b.sup=0;S.give(c);S.whistle();if(team===0)S.ctrl=c;
  }
  give(p){const b=this.ball;b.owner=p;b.last=p.t;b.passTo=null;b.sup=0;b.vx=b.vy=b.vz=0;b.z=0;if(p.t===0&&!p.kp)this.ctrl=p}
  release(p){const b=this.ball;if(b.owner===p)b.owner=null;p.cd=.3}
  // Schuss aufs Tor des Gegners; aim: -1 … 1 (oben/unten im Tor)
  shoot(p,pow,aim,sup){
    const S=this,b=S.ball;S.release(p);p.kick=.25;const gx=p.t?BZ.X0-4:BZ.X1+4,gy=BZ.CY+aim*(BZ.GOAL-4),d=Math.hypot(gx-b.x,gy-b.y);
    const sp=sup?330:170+150*pow;b.vx=(gx-b.x)/d*sp;b.vy=(gy-b.y)/d*sp;b.vz=sup?20:30+70*pow*(Math.random()<.5?1:.4);b.sup=sup?1:0;b.last=p.t;b.shotT=0;
    if(sup){S.supers++;S.big('SUPERSCHUSS!',700);snd(150,.5,'sawtooth',.06,900);noise(.3,.08)}else snd(160,.08,'square',.07,-60);
    if(p.t===0)S.goalsShot++}
  pass(p,to){const S=this,b=S.ball;S.release(p);p.kick=.2;const lead=.35,tx=to.x+to.vx*lead,ty=to.y+to.vy*lead,d=Math.max(1,Math.hypot(tx-b.x,ty-b.y)),sp=Math.min(240,110+d*.9);
    b.vx=(tx-b.x)/d*sp;b.vy=(ty-b.y)/d*sp;b.vz=d>110?70:18;b.passTo=to;b.last=p.t;snd(220,.06,'square',.05,-40)}
  mates(p){return this.pl.filter(q=>q.t===p.t&&q!==p&&!q.kp)}
  opps(t){return this.pl.filter(q=>q.t!==t)}
  // bester Mitspieler: möglichst weit vorn, frei, nicht zu weit weg
  bestMate(p,dirX,dirY){const S=this,fw=p.t?-1:1;let best=null,bs=-1e9;
    for(const q of S.mates(p)){const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<20||d>260)continue;const free=Math.min(...S.opps(p.t).map(o=>Math.hypot(o.x-q.x,o.y-q.y)));
      let sc=dx*fw*.6+Math.min(free,60)-d*.25;if(dirX||dirY){const dot=(dx*dirX+dy*dirY)/d;sc+=dot*80}if(sc>bs){bs=sc;best=q}}return best}
  goal(team){
    const S=this;S.score[team]++;S.state='goal';S.freeze=2.6;S.ball.owner=null;
    S.big(team===0?'TOOOR!':'TOR FÜR DIE 9B',1800);if(team===0){[523,659,784,1046,784,1046].forEach((f,i)=>snd(f,.14,'square',.06,0,i*.1));noise(1.2,.06)}else snd(200,.5,'sawtooth',.06,-80);
    S.cameras.main.shake(200,.006);S.time.delayedCall(2400,()=>{if(S.state==='goal')S.kickoff(team?0:1)})}
  out(side){ // Ball im Aus: Einwurf / Abstoß / Ecke vereinfacht – der Gegner der letzten Berührung bekommt den Ball
    const S=this,b=S.ball,t=b.last?0:1;S.state='play';S.freeze=.7;S.whistle();
    if(side==='y'){b.y=Phaser.Math.Clamp(b.y,BZ.Y0+4,BZ.Y1-4);b.x=Phaser.Math.Clamp(b.x,BZ.X0+8,BZ.X1-8)}
    else{const left=b.x<BZ.W/2,defT=left?0:1;if(t===defT){const k=S.pl.find(p=>p.t===t&&p.kp);b.x=k.x;b.y=k.y;b.z=b.vx=b.vy=b.vz=0;S.give(k);k.hold=.8;S.msg('ABSTOSS',800);return}
      b.x=left?BZ.X0+4:BZ.X1-4;b.y=b.y<BZ.CY?BZ.Y0+4:BZ.Y1-4;S.msg('ECKE!',800)}
    b.z=b.vx=b.vy=b.vz=0;const near=S.pl.filter(p=>p.t===t&&!p.kp).sort((a,c)=>Math.hypot(a.x-b.x,a.y-b.y)-Math.hypot(c.x-b.x,c.y-b.y))[0];near.x=b.x;near.y=b.y;S.give(near)}
  endMatch(){
    const S=this;S.state='end';S.whistle(3);play(null);const[u,v]=S.score,pts=(u>v?600:u===v?300:100)+u*80;
    S.big('ABPFIFF!',1400);
    S.time.delayedCall(1300,()=>S.startDialog([['AUFSICHT','*pfeif* Schluss jetzt! Gleich gongt es.'],
      ['9B',u>v?'Okay, okay … Revanche morgen!':u===v?'Unentschieden. Morgen gibt es Elfmeterschießen!':'Ha! Die 9b ist einfach besser.'],
      ['',`Endstand ${u}:${v}. ${u>v?'Sieg!':u===v?'Unentschieden.':'Knapp verloren.'} Bonus: ${pts} Punkte.`],['DU','Und jetzt schnell zurück … der Spickzettel!']],()=>{
      const P=S.scene.get('pause');if(!P||!P.sys.isPaused()){S.scene.start('title');return}S.scene.stop();S.scene.resume('pause');P.onBolz({us:u,them:v,points:pts})}))}
  // ---------- Eingabe ----------
  readInput(){const S=this,k=S.cur;let vx=0,vy=0;if(k.left.isDown)vx-=1;if(k.right.isDown)vx+=1;if(k.up.isDown)vy-=1;if(k.down.isDown)vy+=1;let a=S.kA.isDown,b=S.kB.isDown;
    if(S.touch)for(const p of S.input.manager.pointers){if(!p.isDown)continue;const dx=p.x-S.padC.x,dy=p.y-S.padC.y,d=Math.hypot(dx,dy);if(d<S.padC.r+16&&d>5){vx=dx/d;vy=dy/d}
      if(Math.hypot(p.x-S.btnA.x,p.y-S.btnA.y)<S.btnA.r+8)a=true;if(Math.hypot(p.x-S.btnB.x,p.y-S.btnB.y)<S.btnB.r+8)b=true}
    const n=Math.hypot(vx,vy);if(n>1){vx/=n;vy/=n}if(window.__zsBolzBot)return window.__zsBolzBot(S);return{vx,vy,a,b}}
  drawPad(inp){const S=this,g=S.pad;g.clear();const on=S.touch&&!S.dialog;[S.lblA,S.lblB,S.lblA2,S.lblB2].forEach(t=>t.setVisible(on));if(!on)return;const P=S.padC;
    g.fillStyle(0x1d1a17,.4).fillCircle(P.x,P.y,P.r).lineStyle(2,0xffffff,.55).strokeCircle(P.x,P.y,P.r);
    for(const[b,o]of[[S.btnA,inp.a],[S.btnB,inp.b]]){g.fillStyle(0x1d1a17,o?.75:.4).fillCircle(b.x,b.y,b.r).lineStyle(2,0xffffff,o?.9:.5).strokeCircle(b.x,b.y,b.r)}
    if(S.charge>0){const w=Math.min(1,S.charge/1);g.fillStyle(0x1d1a17,.8).fillRect(S.btnA.x-20,S.btnA.y+22,40,5).fillStyle(w>=1?0xff5a3a:0xffd23f).fillRect(S.btnA.x-20,S.btnA.y+22,40*w,5)}}
  // ---------- Spiel ----------
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000,inp=S.readInput(),b=S.ball;S.drawPad(inp);S.drawHud();
    if(S.dialog||S.paused||S.state==='intro'){S.render(time);return}
    if(S.state==='play'&&S.freeze<=0){S.t-=dt;if(S.t<=0){S.t=0;S.endMatch()}}
    S.freeze=Math.max(0,S.freeze-dt);const live=S.state==='play'&&S.freeze<=0;
    // Wen steuere ich? Unseren Spieler am Ball, sonst den nächsten zum Ball
    if(b.owner&&b.owner.t===0&&!b.owner.kp)S.ctrl=b.owner;
    else if(!(b.owner&&b.owner.t===0)){S.swT-=dt;const field=S.pl.filter(p=>p.t===0&&!p.kp),dist=p=>Math.hypot(p.x-b.x,p.y-b.y)-(b.passTo===p?60:0);
      const best=field.reduce((a,c)=>dist(c)<dist(a)?c:a);if(!S.ctrl||S.ctrl.kp||(S.swT<=0&&dist(best)<dist(S.ctrl)-12)){if(S.ctrl!==best)S.swT=.35;S.ctrl=best}}
    for(const p of S.pl){p.stun=Math.max(0,p.stun-dt);p.cd=Math.max(0,p.cd-dt);p.kick=Math.max(0,p.kick-dt);p.foulCd=Math.max(0,(p.foulCd||0)-dt)}
    if(live){
      // Steuerung der eigenen Figur
      const c=S.ctrl;
      if(c&&!c.stun){
        if(c.slide>0){c.slide-=dt}else{const sp=b.owner===c?70:78;c.vx=inp.vx*sp;c.vy=inp.vy*sp;if(inp.vx)c.face=Math.sign(inp.vx)}
        if(inp.a&&b.owner===c)S.charge+=dt;
        if(!inp.a&&S.prevA&&b.owner===c){const pow=Math.min(1,S.charge/.8);S.shoot(c,pow,inp.vy||((Math.random()-.5)*1.2),S.charge>=1);S.charge=0}
        if(!inp.a)S.charge=0;
        if(inp.b&&!S.prevB){if(b.owner===c){const m=S.bestMate(c,inp.vx,inp.vy);if(m)S.pass(c,m)}else if(c.slide<=0&&!c.cd){c.slide=.32;const d=Math.hypot(inp.vx,inp.vy)||1;c.vx=(inp.vx||c.face)/d*165;c.vy=inp.vy/d*165;snd(120,.15,'sawtooth',.05,-40);noise(.15,.05)}}}
      S.prevA=inp.a;S.prevB=inp.b;
      for(const p of S.pl)if(p!==S.ctrl||p.kp)S.ai(p,dt);
      for(const p of S.pl){if(p.stun){p.vx*=.8;p.vy*=.8}p.x=Phaser.Math.Clamp(p.x+p.vx*dt,BZ.X0-14,BZ.X1+14);p.y=Phaser.Math.Clamp(p.y+p.vy*dt,BZ.Y0-4,BZ.Y1+6);if(Math.abs(p.vx)>3&&!(p===S.ctrl&&p.slide>0))p.face=Math.sign(p.vx);p.run+=dt*Math.hypot(p.vx,p.vy)/22}
      // Grätsche: trifft den Ballführer von der Seite oder von hinten → Ball frei; von vorn → Foul (Freistoß für den Gegner)
      const c2=S.ctrl,o=b.owner;if(c2&&c2.slide>0&&o&&o.t===1&&Math.hypot(c2.x-o.x,c2.y-o.y)<11){const front=(c2.x-o.x)*o.face>6&&Math.abs(c2.y-o.y)<6;
        if(front&&!c2.foulCd){c2.foulCd=2;c2.slide=0;c2.stun=.6;S.msg('FOUL! VON VORN GEHT DAS NICHT.',1300);S.whistle()}else if(!front){S.release(o);o.stun=.7;b.vx=c2.vx*.6;b.vy=c2.vy*.6+(Math.random()-.5)*40;b.vz=40;S.msg('BALL ERKÄMPFT!',800);snd(500,.08,'square',.05)}}
      S.updBall(dt)}
    else{for(const p of S.pl){p.vx=p.vy=0}if(b.owner)S.stick(b.owner)}
    S.render(time);
  }
  stick(p){const b=this.ball,mv=Math.hypot(p.vx,p.vy);const dx=mv>5?p.vx/mv:p.face,dy=mv>5?p.vy/mv:0;b.x=p.x+dx*6;b.y=p.y+1+dy*4;b.z=Math.abs(Math.sin(p.run*3))*(mv>5?2:0)}
  updBall(dt){
    const S=this,b=S.ball;
    if(b.owner){const p=b.owner;S.stick(p);
      // Gegner am Ballführer: Ball wird abgenommen (bei KI etwas seltener gegen dich, damit es fair bleibt)
      for(const q of S.pl){if(q.t===p.t||q.stun||q.kp||q===S.ctrl)continue;if(Math.hypot(q.x-p.x,q.y-p.y)<9){const rate=p.t===0?.9:1.4;if(Math.random()<rate*dt){S.release(p);p.stun=.45;S.give(q);q.cd=0;if(p.t===0)S.msg('BALL WEG!',700);snd(300,.06,'square',.05);break}}}
      return}
    b.x+=b.vx*dt;b.y+=b.vy*dt;b.vz-=330*dt;b.z+=b.vz*dt;if(b.sup){b.y+=Math.sin(b.shotT*18)*90*dt;b.shotT+=dt}else b.shotT=(b.shotT||0)+dt;
    if(b.z<=0){b.z=0;if(Math.abs(b.vz)>40){b.vz=-b.vz*.45;snd(120,.03,'triangle',.04)}else b.vz=0;const f=Math.pow(.42,dt);b.vx*=f;b.vy*=f}else{const f=Math.pow(.93,dt);b.vx*=f;b.vy*=f}
    // Torwart: hält, wenn er nah genug an der Flugbahn ist
    for(const k of S.pl.filter(p=>p.kp&&!p.stun)){const toward=k.t===0?b.vx<0:b.vx>0,dx=Math.abs(b.x-k.x);
      if(toward&&dx<7&&b.z<20){const reach=b.sup?5:11;if(Math.abs(b.y-k.y)<reach){if(b.sup&&Math.random()<.5){b.vx*=-.4;b.vy+=(Math.random()-.5)*120;b.sup=0;S.msg('ABGEWEHRT!',700)}else{S.give(k);k.hold=.9;S.msg(k.t===0?'GEHALTEN!':'GEHALTEN …',700)}snd(400,.06,'square',.05);return}}}
    // Ball annehmen
    const spd=Math.hypot(b.vx,b.vy);
    for(const p of S.pl){if(p.stun||p.cd>0||(p.kp&&b.last===p.t&&spd>30))continue;const reach=p.kp?9:7;if(b.z<9&&Math.hypot(p.x-b.x,p.y-b.y)<reach&&(spd<190||b.passTo===p||p.kp)){S.give(p);if(p.kp)p.hold=.8;snd(240,.04,'square',.04);break}}
    if(b.owner)return;
    // Tor oder Aus
    if(b.x<BZ.X0||b.x>BZ.X1){if(Math.abs(b.y-BZ.CY)<BZ.GOAL&&b.z<16){S.goal(b.x<BZ.X0?1:0);b.x=Phaser.Math.Clamp(b.x,BZ.X0-10,BZ.X1+10);b.vx=b.vy=0;return}S.out('x');return}
    if(b.y<BZ.Y0-2||b.y>BZ.Y1+2)S.out('y')}
  // ---------- KI ----------
  ai(p,dt){
    const S=this,b=S.ball,fw=p.t?-1:1,ownGoalX=p.t?BZ.X1:BZ.X0,oppGoalX=p.t?BZ.X0:BZ.X1,mySp=p.t?60:64,mv=(tx,ty,sp)=>{const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);if(d<2){p.vx=p.vy=0;return}p.vx=dx/d*Math.min(sp,d*4);p.vy=dy/d*Math.min(sp,d*4)};
    if(p.stun){p.vx=p.vy=0;return}
    if(p.kp){
      if(b.owner===p){p.hold=(p.hold||0)-dt;p.vx=p.vy=0;if(p.hold<=0){const m=S.bestMate(p,fw,0);if(m)S.pass(p,m);else{S.release(p);b.vx=fw*180;b.vz=60}}return}
      let ty=Phaser.Math.Clamp(b.y,BZ.CY-BZ.GOAL+3,BZ.CY+BZ.GOAL-3);const toward=p.t===0?b.vx<-40:b.vx>40;
      if(!b.owner&&toward&&Math.abs(b.vx)>1){const tt=(p.x-b.x)/b.vx;if(tt>0&&tt<1.2)ty=Phaser.Math.Clamp(b.y+b.vy*tt,BZ.CY-BZ.GOAL-2,BZ.CY+BZ.GOAL+2)}
      const near=Math.abs(b.x-ownGoalX)<60&&!(b.owner&&b.owner.t===p.t);const tx=ownGoalX+fw*(near?16:10);mv(tx,ty,toward?95:55);return}
    const has=b.owner&&b.owner.t===p.t,carrier=b.owner===p;
    if(carrier){ // nur die 9b führt den Ball per KI (bei uns steuerst du den Ballführer)
      const dG=Math.hypot(oppGoalX-p.x,BZ.CY-p.y),press=S.opps(p.t).filter(o=>!o.kp&&Math.hypot(o.x-p.x,o.y-p.y)<22&&(o.x-p.x)*fw>-4);
      if(dG<150&&Math.random()<dt*(dG<95?3:1.2)){S.shoot(p,.45+Math.random()*.45,(Math.random()-.5)*1.7,Math.random()<.12);return}
      if(press.length&&Math.random()<dt*1.6){const m=S.bestMate(p,0,0);if(m){S.pass(p,m);return}}
      const weave=Math.sin(S.time.now/400+p.i)*30,dodge=press.length?(press[0].y>p.y?-40:40):0;mv(oppGoalX,BZ.CY+weave+dodge,mySp*.9);return}
    if(has){ // freilaufen: vor dem Ballführer, auseinandergezogen
      const o=b.owner,lane=p.i===2?-46:46;mv(Phaser.Math.Clamp(o.x+fw*70,BZ.X0+30,BZ.X1-30),Phaser.Math.Clamp(BZ.CY+lane+(o.y-BZ.CY)*.3,BZ.Y0+10,BZ.Y1-10),mySp);return}
    // Verteidigen: der Nächste geht zum Ball, die anderen stellen sich zwischen Ball und eigenes Tor
    const team=S.pl.filter(q=>q.t===p.t&&!q.kp&&(p.t===1||q!==S.ctrl)),dist=q=>Math.hypot(q.x-b.x,q.y-b.y),chaser=team.reduce((a,c)=>dist(c)<dist(a)?c:a);
    if(p===chaser&&(p.t===1||!S.ctrl||dist(S.ctrl)>dist(p)+30||p.t===0&&b.passTo===p)){const lead=b.owner?0:.25;mv(b.x+b.vx*lead,b.y+b.vy*lead,mySp);return}
    const hx=Phaser.Math.Clamp(p.hx+(b.x-BZ.W/2)*.55,BZ.X0+24,BZ.X1-24),hy=p.hy+(b.y-BZ.CY)*.35;
    const gx=(hx+ownGoalX)/2*.3+hx*.7;mv(gx,hy,mySp*.8)}
  // ---------- Zeichnen ----------
  render(time){
    const S=this,b=S.ball,cam=S.cameras.main;cam.scrollX=Phaser.Math.Clamp(b.x-GW/2,0,BZ.W-GW);
    const sh=S.shadowG;sh.clear();sh.fillStyle(0x000000,.22);
    for(const p of S.pl){const mvn=Math.hypot(p.vx,p.vy)>8,f=p.kick>0||p.slide>0?'kick':mvn?(Math.floor(p.run*2)%2?'r1':'r2'):'st';
      p.spr.setTexture(`bz_${p.t}${p.i}_${f}`).setPosition(Math.round(p.x),Math.round(p.y)).setFlipX(p.face<0).setDepth(p.y+2).setAngle(p.slide>0?p.face*-70:0).setAlpha(p.stun>0&&Math.floor(time/80)%2?.5:1);
      sh.fillEllipse(p.x,p.y,14,5);p.tag.setPosition(Math.round(p.x),Math.round(p.y-23)).setVisible(p!==S.ctrl)}
    sh.fillStyle(0x000000,.3).fillEllipse(b.x,b.y+1,6,3);
    b.spr.setPosition(Math.round(b.x),Math.round(b.y-b.z-2)).setDepth(b.y+3);
    const fx=S.fx;fx.clear();
    if(b.sup&&!b.owner){for(let i=1;i<6;i++){fx.fillStyle(i<3?0xffd23f:0xff5a3a,.7-i*.1).fillCircle(b.x-b.vx*.012*i,b.y-b.z-2-b.vy*.012*i,3-i*.4)}}
    const c=S.ctrl;if(c){const y=c.y-30+Math.sin(time/120)*2;fx.fillStyle(0xffd23f).fillTriangle(c.x-4,y,c.x+4,y,c.x,y+5)}}
  drawHud(){const S=this,h=S.hud;h.clear().fillStyle(0x1d1a17,.9).fillRect(0,0,GW,16);
    S.tScore.setText(`9A  ${S.score[0]} : ${S.score[1]}  9B`);const s=Math.ceil(S.t);S.tTime.setText(`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`).setColor(S.t<15?'#ff6b5e':'#fff')}
}
for(const m of['startDialog','showLine','advance'])Bolz.prototype[m]=Level.prototype[m];
