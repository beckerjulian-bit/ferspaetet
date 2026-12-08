// FERspätet! – Kapitel 3, Stufe 3: Hausaufgabenkontrolle
// Szene `BeckerTop` (Draufsicht).

// ---------- Kapitel 3, Stufe 3: Hausaufgabenkontrolle in der Draufsicht ----------
const MAZE=['######################','#.........PP.........#','#....................#','#.DD.DD.DD..DD.DD.DD.#','#....................#','#.DD.DD.DD..DD.DD.DD.#','#....................#','#.DD.DD.DD..DD.DD.DD.#','#....................#','#.DD.DD.DD..DD.DD.DD.#','#....................#','######################'];
const TS=16,MX=16,MY=22;
function makeTextures5(sc){
  canv(sc,'topRoom',GW,GH,c=>{c.fillStyle='#1d1a17';c.fillRect(0,0,GW,GH);
    for(let r=0;r<MAZE.length;r++)for(let q=0;q<MAZE[r].length;q++){const x=MX+q*TS,y=MY+r*TS,ch=MAZE[r][q];
      if(ch==='#'){c.fillStyle='#ece9e2';c.fillRect(x,y,TS,TS);c.fillStyle='#d6d2c8';c.fillRect(x,y+TS-2,TS,2)}
      else{c.fillStyle=(q+r)%2?'#a8572c':'#a2532a';c.fillRect(x,y,TS,TS)}
      if(ch==='D'){c.fillStyle='#e8d2a8';c.fillRect(x+1,y+2,TS-2,TS-6);c.fillStyle='#c9ad80';c.fillRect(x+1,y+TS-5,TS-2,1);c.fillStyle='#2f6fd6';c.fillRect(x+4,y+TS-3,6,3);c.fillStyle='#d9a85c';c.fillRect(x+5,y+TS-2,4,2)}
      if(ch==='P'){c.fillStyle='#b9824a';c.fillRect(x,y+2,TS,TS-4);c.fillStyle='#8a6232';c.fillRect(x,y+TS-3,TS,1)}}
    c.fillStyle='#2f5a48';c.fillRect(MX+5*TS,MY+2,12*TS,8);mt(c,'KONJUNKTIV II',MX+9*TS,MY+3,'#f4f4f4');
    c.fillStyle='#1f3a8a';c.fillRect(MX,MY+9*TS,4,2*TS);c.fillStyle='#9fd8ff';c.fillRect(MX+21*TS+12,MY+2*TS,4,7*TS);
  });
  pix(sc,'topP',['...wwww...','..hhhhhh..','.hhhhhhhh.','.bhssssshb','bbjsskssjb','bbjjjjjjjb','.bjjjjjjb.','..jjjjjj..'],{w:'#f4f4f4',h:'#d9473b',s:'#f2c6a0',k:'#1d1a17',b:'#f28c28',j:'#2f6fd6'});
  pix(sc,'topB',['...hHhhHh....','..hhhhhhhhh..','.hhHhhhhHhhh.','.hhhhhhhhhhh.','.jhgsssssghj.','jjjjjjzjjjjjj','jjjjjjzjjjjjj','.jjjjjzjjjjj.','..jjjjjjjjj..'],{h:'#1d1a17',H:'#3a2e26',g:'#c9d4dc',s:'#e9b991',j:'#7d8a6e',z:'#c9c9c9'});
}
class BeckerTop extends Phaser.Scene{
  constructor(){super('beckertop')}
  init(d){this.d=d||{}}
  create(){
    const S=this,d=S.d;S.gsec=d.gsec||1200;S.hp=3;S.lost=d.lost||0;S.tries=(d.tries||0)+1;S.wrong=0;S.hw=0;S.dialog=null;S.paused=false;S.dbox=null;S.typeEv=null;S.running=false;S.boost=0;S.fast=0;S.caughtN=0;window.__zsPaused=false;
    S.add.image(0,0,'topRoom').setOrigin(0);
    S.pl={c:1,r:10,dir:[0,0],next:[0,0],spr:S.add.image(0,0,'topP').setDepth(10)};
    S.bk={c:10,r:2,dir:[0,0],spr:S.add.image(0,0,'topB').setDepth(10)};
    S.place(S.pl);S.place(S.bk);
    S.words=[];S.drink=null;
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setDepth(50);
    S.hud=S.add.graphics().setDepth(49);S.hearts=[0,1,2].map(i=>S.add.image(8+i*10,6,'heart').setOrigin(0).setDepth(50));
    S.tHw=T(GW/2,5,'',7,'#ffd23f').setOrigin(.5,0);S.tTime=T(GW-8,5,'',7).setOrigin(1,0);S.tMsg=T(GW/2,GH/2,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4).setDepth(60);
    S.tMute=T(44,4,'♪',8);S.tPause=T(60,4,'II',8);
    S.pad=S.add.graphics().setDepth(55);S.padC={x:44,y:168,r:30};S.touch=S.sys.game.device.input.touch;
    S.cur=S.input.keyboard.createCursorKeys();S.input.addPointer(3);
    S.input.on('pointerdown',p=>{unlock();S.touch=true;if(S.dialog){S.advance();return}if(S.paused){S.paused=false;window.__zsPaused=false;return}
      if(p.y<16&&p.x>38&&p.x<54){music=!music;S.tMute.setAlpha(music?1:.35);return}if(p.y<16&&p.x>56&&p.x<72){S.paused=true;window.__zsPaused=true;S.msg('PAUSE – TIPPEN',99999);return}});
    S.input.keyboard.on('keydown',e=>{if(S.dialog&&['Space','Enter','KeyX','ArrowUp'].includes(e.code))S.advance();else if(e.code==='KeyP'){S.paused=!S.paused;window.__zsPaused=S.paused}});
    S.events.once('shutdown',()=>clearInterval(songTimer));
    S.startDialog([['','PERSPEKTIVWECHSEL: Der Klassenraum von oben!'],['HERR BECKER','So, Hausaufgabenkontrolle. Ich komm jetzt zu dir …'],['','STUFE 3 VON 3: Sammle 10 grüne Konjunktiv-II-Formen ein, bevor Herr Becker dich erwischt!'],['','Indikativ-Formen machen ihn schneller.'],['','Steuerung: Steuerkreuz unten links oder Pfeiltasten. Ein Energy Drink macht dich kurz schneller.']],()=>S.go());
  }
  go(){const S=this;S.running=true;for(let i=0;i<4;i++)S.spawnWord(true);for(let i=0;i<2;i++)S.spawnWord(false);play('hausaufgaben')}
  open(c,r){const row=MAZE[r];return !!row&&row[c]==='.'}
  center(c,r){return[MX+c*TS+TS/2,MY+r*TS+TS/2]}
  place(o){const[x,y]=this.center(o.c,o.r);o.x=x;o.y=y;o.spr.setPosition(x,y)}
  freeTile(){for(let k=0;k<200;k++){const c=1+Math.floor(Math.random()*20),r=1+Math.floor(Math.random()*10);if(!this.open(c,r))continue;if(Math.abs(c-this.pl.c)+Math.abs(r-this.pl.r)<4)continue;if(this.words.some(w=>w.c===c&&w.r===r))continue;return[c,r]}return[5,6]}
  // Wörter nur in den waagerechten Gängen, mit Abstand: die 8-Pixel-Schrift ist breiter als ein Feld
  wordTile(){for(let k=0;k<300;k++){const r=2+2*Math.floor(Math.random()*5),c=2+Math.floor(Math.random()*18);if(!this.open(c,r))continue;if(Math.abs(c-this.pl.c)+Math.abs(r-this.pl.r)<4)continue;if(this.words.some(w=>w.r===r&&Math.abs(w.c-c)<5))continue;return[c,r]}return this.freeTile()}
  spawnWord(ok){const S=this,[c,r]=S.wordTile(),[x,y]=S.center(c,r),w=ok?Phaser.Utils.Array.GetRandom(KONJ_OK):Phaser.Utils.Array.GetRandom(KONJ_BAD);
    const t=S.add.text(x,y,w,{fontFamily:F,fontSize:'8px',color:'#fff',backgroundColor:ok?'#2f7a52':'#9a3a2e',padding:{x:2,y:2}});t.setPosition(Math.round(x-t.width/2),Math.round(y-t.height/2)).setDepth(5);t.x0=t.x;t.c=c;t.r=r;t.ok=ok;S.words.push(t);
    S.tweens.add({targets:t,alpha:.65,duration:550,yoyo:true,repeat:-1})}
  tileOf(o){return[Math.round((o.x-MX-TS/2)/TS),Math.round((o.y-MY-TS/2)/TS)]}
  step(o,speed,dt,decide){
    let dist=speed*dt;
    for(let guard=0;guard<4&&dist>0;guard++){
      const[cx,cy]=this.center(o.c,o.r),atC=Math.abs(o.x-cx)<.01&&Math.abs(o.y-cy)<.01;
      if(atC){decide(o);if(!o.dir[0]&&!o.dir[1])return;if(!this.open(o.c+o.dir[0],o.r+o.dir[1])){o.dir=[0,0];return}o.c+=o.dir[0];o.r+=o.dir[1]}
      const[tx,ty]=this.center(o.c,o.r),rem=Math.abs(tx-o.x)+Math.abs(ty-o.y);
      if(dist>=rem){o.x=tx;o.y=ty;dist-=rem}else{o.x+=Math.sign(tx-o.x)*dist;o.y+=Math.sign(ty-o.y)*dist;dist=0}
    }
    o.spr.setPosition(Math.round(o.x),Math.round(o.y));
  }
  chase(o){const S=this,goal=[S.pl.c,S.pl.r];const key=(c,r)=>c+','+r,prev={},q=[[o.c,o.r]];prev[key(o.c,o.r)]=null;
    while(q.length){const[c,r]=q.shift();if(c===goal[0]&&r===goal[1])break;for(const[dc,dr]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[c+dc,r+dr],k=key(n[0],n[1]);if(prev[k]!==undefined||!S.open(n[0],n[1]))continue;prev[k]=[c,r];q.push(n)}}
    let cur=goal,k=key(cur[0],cur[1]);if(prev[k]===undefined){o.dir=[0,0];return}
    while(prev[k]&&!(prev[k][0]===o.c&&prev[k][1]===o.r)){cur=prev[k];k=key(cur[0],cur[1])}
    o.dir=[cur[0]-o.c,cur[1]-o.r];if(Math.abs(o.dir[0])+Math.abs(o.dir[1])!==1)o.dir=[0,0]}
  msg(s,ms=1000){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  caught(){const S=this;S.hp--;S.lost++;S.caughtN++;S.gsec+=15;snd(160,.3,'sawtooth',.08,-80);S.cameras.main.shake(200,.01);
    if(S.hp<=0){S.running=false;for(const w of S.words)w.destroy();S.words=[];S.startDialog([['HERR BECKER',`${S.hw} von 10? Hätte, hätte, Fahrradkette!`],['HERR BECKER','Wenn du die Hausaufgaben gemacht hättest, wäre das jetzt nicht so peinlich.'],['','Stufe 3 nochmal!']],()=>{S.hp=3;S.hw=0;S.tries++;S.pl.c=1;S.pl.r=10;S.pl.dir=[0,0];S.pl.next=[0,0];S.bk.c=10;S.bk.r=2;S.bk.dir=[0,0];S.place(S.pl);S.place(S.bk);S.go()});return}
    S.msg('ERWISCHT! „Na, wo sind die Hausaufgaben?“',1400);S.pl.c=1;S.pl.r=10;S.pl.dir=[0,0];S.pl.next=[0,0];S.bk.c=10;S.bk.r=2;S.bk.dir=[0,0];S.place(S.pl);S.place(S.bk);S.freeze=1.2}
  win(){const S=this;S.running=false;for(const w of S.words)w.destroy();S.words=[];play(null);[523,659,784,1046,784,1046].forEach((f,i)=>snd(f,.15,'square',.06,0,i*.12));
    S.startDialog([['HERR BECKER','*liest* „Hätte, wäre, würde …“ Konjunktiv II. Sogar korrekt.'],['HERR BECKER','Wenn ich nicht wüsste, dass du das gerade eben erst geschrieben hast, wäre ich beeindruckt.'],['HERR BECKER','Setz dich. Und ab heute wird der Schulplaner gepflegt. Ich schau ihn mir nächste Woche an.'],['DU','Versprochen! … Wann ist eigentlich Pause?']],()=>{
      S.registry.set('k3',{time:S.gsec});const pts=Math.max(0,1000+(S.d.hits||0)*20-S.lost*100-S.wrong*50);addScore(S,3,pts);S.scene.start('end',{ch:3,pts,arrival:S.gsec,hits:S.d.hits||0,thrown:S.d.thrown||0,lost:S.lost,tries:S.tries,wrong:S.wrong})})}
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000;
    // Steuerkreuz
    let want=null;const k=S.cur;if(k.left.isDown)want=[-1,0];else if(k.right.isDown)want=[1,0];else if(k.up.isDown)want=[0,-1];else if(k.down.isDown)want=[0,1];
    if(S.touch){for(const p of S.input.manager.pointers){if(!p.isDown)continue;const dx=p.x-S.padC.x,dy=p.y-S.padC.y;if(Math.hypot(dx,dy)<S.padC.r+14&&Math.hypot(dx,dy)>4)want=Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]}}
    const g=S.pad;g.clear();if(S.touch&&!S.dialog){const P=S.padC;g.fillStyle(0x1d1a17,.45).fillCircle(P.x,P.y,P.r);g.lineStyle(2,0xffffff,.6).strokeCircle(P.x,P.y,P.r);g.fillStyle(0xffffff,.8);
      g.fillTriangle(P.x,P.y-24,P.x-6,P.y-14,P.x+6,P.y-14);g.fillTriangle(P.x,P.y+24,P.x-6,P.y+14,P.x+6,P.y+14);g.fillTriangle(P.x-24,P.y,P.x-14,P.y-6,P.x-14,P.y+6);g.fillTriangle(P.x+24,P.y,P.x+14,P.y-6,P.x+14,P.y+6)}
    S.hud.clear();S.hud.fillStyle(0x1d1a17,.9).fillRect(0,0,GW,18);S.hearts.forEach((h,i)=>h.setTexture(i<S.hp?'heart':'heart0'));
    S.tHw.setText(`HAUSAUFGABE ${S.hw}/10`);S.tTime.setText(fmt(S.gsec)).setColor(S.gsec>600?'#ff6b5e':'#fff');
    if(S.dialog||S.paused||!S.running)return;
    if(want)S.pl.next=want;S.gsec+=dt*3;S.boost=Math.max(0,S.boost-dt);S.fast=Math.max(0,S.fast-dt);
    if(S.freeze>0){S.freeze-=dt;return}
    const pd=o=>{const n=o.next;if((n[0]||n[1])&&S.open(o.c+n[0],o.r+n[1]))o.dir=n.slice()};
    S.step(S.pl,S.boost>0?95:68,dt,pd);S.pl.spr.setFlipX(S.pl.dir[0]<0);
    S.step(S.bk,(S.fast>0?70:50)+S.hw*1.2,dt,o=>S.chase(o));S.bk.spr.setFlipX(S.bk.dir[0]<0);
    S.pl.spr.setTint(S.boost>0&&Math.floor(time/80)%2?0xbfff9a:0xffffff);S.bk.spr.setTint(S.fast>0&&Math.floor(time/80)%2?0xff8a80:0xffffff);
    const[pc,pr]=S.tileOf(S.pl);
    for(const w of S.words.slice()){const[wx,wy]=S.center(w.c,w.r);if(Math.hypot(wx-S.pl.x,wy-S.pl.y)<9){S.words.splice(S.words.indexOf(w),1);w.destroy();
      if(w.ok){S.hw++;S.msg(w.text.toUpperCase()+' – RICHTIG!',700);snd(784,.08);snd(1046,.1,'square',.05,0,.08);if(S.hw>=10){S.win();return}S.spawnWord(true);if((S.hw===3||S.hw===7)&&!S.drink){const[c,r]=S.freeTile(),[x,y]=S.center(c,r);S.drink=S.add.image(x,y,'drink').setDepth(5);S.drink.c=c;S.drink.r=r}}
      else{S.wrong++;S.fast=4;S.msg(w.text.toUpperCase()+'? INDIKATIV!',900);snd(160,.2,'sawtooth',.06,-60);S.cameras.main.shake(100,.006);S.spawnWord(false)}}}
    if(S.drink&&Math.hypot(S.drink.x-S.pl.x,S.drink.y-S.pl.y)<9){S.drink.destroy();S.drink=null;S.boost=6;S.msg('ENERGY DRINK! TURBO!',900);snd(400,.3,'sawtooth',.06,600)}
    if(Math.hypot(S.bk.x-S.pl.x,S.bk.y-S.pl.y)<10)S.caught();
  }
}
for(const m of['startDialog','showLine','advance'])BeckerTop.prototype[m]=Level.prototype[m];
