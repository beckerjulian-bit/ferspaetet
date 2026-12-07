// Zu spät! – Kapitel 6: Englisch
// Szene `Englisch` (Snake mit Kreide an der Tafel). Ms Pepper (erfundene Figur) nennt ein deutsches Wort, man zieht den
// Kreidestrich über die englischen Buchstaben in der richtigen Reihenfolge. Rote Denglisch-Wörter wandern über die Tafel
// („In English, please!“), der Schwamm wischt angekündigte Reihen. Nach jedem Wort spricht das iPad es auf Englisch vor.

// ================= KAPITEL 6: ENGLISCH =================
SONGS.englisch={ms:140,mel:[523,0,587,659,0,784,0,659,587,0,523,0,494,523,587,0,523,0,587,659,0,784,0,880,784,0,659,0,587,0,0,0],bas:[131,131,98,98,110,110,98,98]};
const ENG_START=10200,ENG_SPAN=2700,ENG_N=8;   // 10:40 Uhr (4. Stunde), 45 Minuten, 8 Wörter
const EC=24,ER=11,ECS=12,EX=82,EY=48;          // Raster auf der Tafel: 24×11 Felder à 12 px
// Wörter aus der Geschichte des Spiels (de = Ansage, en = an die Tafel)
const ENG_WORDS=[{de:'spät',en:'LATE'},{de:'Taube',en:'PIGEON'},{de:'Ausrede',en:'EXCUSE'},{de:'Hausaufgaben',en:'HOMEWORK'},{de:'Pause',en:'BREAK'},
  {de:'Lehrerin',en:'TEACHER'},{de:'Schnee',en:'SNOW'},{de:'Schlüssel',en:'KEY'},{de:'Tafel',en:'BOARD'},{de:'Kreide',en:'CHALK'},{de:'Uhr',en:'CLOCK'},
  {de:'Schule',en:'SCHOOL'},{de:'Frühstück',en:'BREAKFAST'},{de:'Toilette',en:'TOILET'},{de:'Treppe',en:'STAIRS'}];
// Denglisch: klingt englisch, ist es aber nicht. Das rote Wort wandert dabei als Falle über die Tafel.
const ENG_DENG=[{de:'Handy',en:'MOBILE',red:'HANDY'},{de:'Beamer',en:'PROJECTOR',red:'BEAMER'},{de:'Oldtimer',en:'CLASSIC',red:'OLDTIMER'}];
const ENG_RED=['HANDY','BEAMER','OLDTIMER','SMOKING'];
function engPick(){const w=Phaser.Utils.Array.Shuffle(ENG_WORDS.slice()).slice(0,ENG_N-2).sort((a,b)=>a.en.length-b.en.length);
  const d=Phaser.Utils.Array.Shuffle(ENG_DENG.slice());w.splice(2,0,d[0]);w.splice(5,0,d[1]);return w}
// Englische Sprachausgabe des Geräts (nur bei eingeschaltetem Ton)
function engSay(s){try{if(!music||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s.toLowerCase());u.lang='en-GB';u.rate=.85;speechSynthesis.speak(u)}catch(e){}}

function makeTextures8(sc){
  canv(sc,'eraum',GW,GH,c=>{const R=rng(66);
    c.fillStyle='#e6dcc4';c.fillRect(0,0,GW,GH);c.fillStyle='#d8cdb2';c.fillRect(0,150,72,4);
    // Tafel mit Holzrahmen, Kreidespuren, Ablage
    c.fillStyle='#6a4526';c.fillRect(72,20,312,172);c.fillStyle='#8a5c33';c.fillRect(74,22,308,168);
    c.fillStyle='#2f5a3f';c.fillRect(77,24,302,162);
    for(let i=0;i<260;i++){c.fillStyle=R()<.5?'rgba(255,255,255,.05)':'rgba(255,255,255,.03)';c.fillRect(77+R()*296,24+R()*156,2+R()*10,1+R()*2)}
    c.fillStyle='rgba(244,244,234,.35)';c.fillRect(EX-2,44,EC*ECS+4,1);
    c.fillStyle='#7a5230';c.fillRect(70,190,316,5);c.fillStyle='#5a3a1e';c.fillRect(70,195,316,2);
    c.fillStyle='#f4f4ea';c.fillRect(120,187,9,3);c.fillStyle='#ffe680';c.fillRect(134,188,7,2);c.fillStyle='#ff9a8a';c.fillRect(300,188,6,2);
    c.fillStyle='#e8c040';c.fillRect(330,185,16,5);c.fillStyle='#3fa06a';c.fillRect(330,184,16,2);
    // Boden
    c.fillStyle='#b98f5e';c.fillRect(0,197,GW,19);c.fillStyle='#a87d50';for(let x=0;x<GW;x+=24)c.fillRect(x,197,1,19);
    // Poster links: „ENGLISH ONLY“
    c.fillStyle='#f4f4ea';c.fillRect(8,26,56,22);c.fillStyle='#2448a8';c.fillRect(8,26,56,3);mt(c,'ENGLISH',22,32,'#c8283a');mt(c,'ONLY!',26,40,'#2448a8');
  });
  const PP={H:'#c9a86a',s:'#f2c6a0',e:'#1d1a17',m:'#c8283a',o:'#5a1a1a',c:'#2f8a8a',w:'#f4f4f4',T:'#f4f4f4',k:'#7a5a3a',t:'#3a3f48',b:'#1d1a17'};
  const top=['.....HHH......','....HHHHH.....','...HHHHHHH....','...HssssssH...','...HsessesH...'];
  const body=['.....ssss.....','...ccwwwwcc...','..cccwwwwccc..','..cccwwwwcccTT','..cc.wwww.csTT','..cc.cccc.....','..ss.cccc.....','....kkkkkk....','....kkkkkk....','...kkkkkkkk...','...kkkkkkkk...','.....tt.tt....','.....tt.tt....','.....tt.tt....','....bbb.bbb...'];
  pix(sc,'pepper1',[...top,'....ssmmss....',...body],PP);
  pix(sc,'pepper2',[...top,'....ssooss....',...body],PP);
  pix(sc,'eschwamm',['gggggggggggg','gggggggggggg','yyyyyyyyyyyy','yyyyyyyyyyyy','yyyyyyyyyyyy','yyyyyyyyyyyy'],{g:'#3fa06a',y:'#e8c040'});
}

class Englisch extends Phaser.Scene{
  constructor(){super('englisch')}
  create(){
    const S=this;window.__zsPaused=false;S.paused=false;S.dialog=null;S.dbox=null;S.typeEv=null;S.state='intro';S.gsec=ENG_START;
    S.words=engPick();S.wi=0;S.hp=3;S.heartsLost=0;S.wrongAll=0;S.dengHits=0;S.tries=1;S.pts=0;S.wipes=0;
    S.tiles=[];S.haz=[];S.body=[];S.dir=[1,0];S.queue=[];S.turns=[];S.squeakCd=0;S.sp=null;S.spT=9;
    S.add.image(0,0,'eraum').setOrigin(0);
    S.gl=S.add.graphics().setDepth(5);S.gfx=S.add.graphics().setDepth(4);
    S.pep=S.add.image(36,148,'pepper1').setOrigin(.5,1).setScale(2).setDepth(6);
    S.sponge=S.add.image(0,0,'eschwamm').setDepth(12).setVisible(false);
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setDepth(50);
    S.tPrompt=T(EX,30,'',8,'#ffe680').setDepth(8);S.tLine=T(EX,30,'',8,'#f4f4ea').setDepth(8);
    S.hud=S.add.graphics().setDepth(49);S.hearts=[0,1,2].map(i=>S.add.image(6+i*10,6,'heart').setOrigin(0).setDepth(50));
    S.tWord=T(42,5,'',8,'#ffd23f');S.btnM=T(GW/2-14,5,'♪',8);S.btnP=T(GW/2+4,5,'II',8);S.tTime=T(GW-6,5,'',8).setOrigin(1,0);
    S.tMsg=T(EX+EC*ECS/2,EY+EC*ECS/4-20,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4).setDepth(60);
    S.say=S.add.text(36,100,'',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:3,y:3},align:'center',lineSpacing:3,wordWrap:{width:62}}).setOrigin(.5,1).setDepth(30).setVisible(false);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(80);
    S.warn=T(EX-8,0,'!',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',3).setDepth(31).setVisible(false);
    // Eingabe: Steuerkreuz unten links, Wischen auf der Tafel, Pfeiltasten/WASD
    S.pad=S.add.graphics().setDepth(55);S.padC={x:36,y:176,r:22};S.touch=S.sys.game.device.input.touch;S.input.addPointer(3);
    S.input.on('pointerdown',p=>{unlock();S.warmSpeech();if(S.dialog){S.advance();return}if(S.paused){S.setPause(false);return}
      if(p.y<18&&Math.abs(p.x-(GW/2-10))<9){S.toggleMusic();return}if(p.y<18&&Math.abs(p.x-(GW/2+12))<9){S.setPause(true);return}
      S.touch=true;p.sw={x:p.x,y:p.y}});
    S.input.on('pointermove',p=>{if(!p.isDown||!p.sw||p.x<70||S.paused)return;const dx=p.x-p.sw.x,dy=p.y-p.sw.y;if(Math.hypot(dx,dy)<12)return;
      S.queueDir(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);p.sw={x:p.x,y:p.y}});
    S.input.keyboard.on('keydown',e=>{
      if(S.dialog){if(['Space','Enter','KeyX','ArrowUp'].includes(e.code))S.advance();return}
      if(e.code==='KeyP'||e.code==='Escape'){S.setPause(!S.paused);return}if(e.code==='KeyM'){S.toggleMusic();return}
      const d={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]}[e.code];if(d)S.queueDir(d)});
    S.events.once('shutdown',()=>{clearInterval(songTimer);try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}});
    play('office');
    const ctl=S.touch?'Wisch auf der Tafel in die Richtung oder nimm das Steuerkreuz':'Steuern mit den Pfeiltasten';
    S.startDialog([['','KAPITEL 6: ENGLISCH'],['','10:40 Uhr. Ms Pepper kommt mit einer Tasse Tee herein.'],
      ['MS PEPPER','Good morning, everyone! Vocabulary at the board today. Who wants to go first?'],['DU','Alle gucken weg. Nur ich nicht schnell genug …'],
      ['','Ms Pepper sagt ein deutsches Wort. Du schreibst das englische Wort mit Kreide an die Tafel.'],
      ['','Zieh den Kreidestrich über die Buchstaben, in der richtigen Reihenfolge.'],
      ['',ctl+'. Die Kreide hält nie an!'],
      ['','Falsche Buchstaben kosten ein Stück Strich. Tafelrand und eigener Strich kosten ein Herz.'],
      ['','Rote Wörter sind Denglisch. Nicht berühren!'],['MS PEPPER','Otherwise: In English, please!'],
      ['','Ein „!“ am Tafelrand heißt: Gleich wischt Ms Pepper diese Reihe mit dem Schwamm.']],()=>{play('englisch');S.startWord(0)});
  }
  warmSpeech(){if(this.spoke||!window.speechSynthesis)return;this.spoke=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}
  toggleMusic(){music=!music;this.btnM.setAlpha(music?1:.35);if(!music)try{speechSynthesis.cancel()}catch(e){}}
  setPause(v){this.paused=v;window.__zsPaused=v;this.pauseT.setVisible(v)}
  msg(s,ms=1000){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  talk(s,ms=1300){const S=this;S.say.setText(s).setVisible(true);S.talkT=ms/1000;if(S.sayEv)S.sayEv.remove();S.sayEv=S.time.delayedCall(ms,()=>S.say.setVisible(false))}
  queueDir(d){const S=this,last=S.queue.length?S.queue[S.queue.length-1]:S.dir;if(d[0]===last[0]&&d[1]===last[1]||d[0]===-last[0]&&d[1]===-last[1])return;if(S.queue.length<2)S.queue.push(d)}
  cx(c){return EX+c*ECS+ECS/2}
  cy(r){return EY+r*ECS+ECS/2}
  // ---------- Wort aufbauen ----------
  clearBoard(){const S=this;for(const t of S.tiles)t.t.destroy();S.tiles=[];for(const h of S.haz)h.ts.forEach(t=>t.destroy());S.haz=[];S.sp=null;S.sponge.setVisible(false);S.warn.setVisible(false);S.gfx.clear()}
  startWord(i){
    const S=this;S.clearBoard();S.wi=i;S.w=S.words[i];S.idx=0;S.wrongW=0;S.len=4;S.int=.25-i*.012;S.hzInt=1.15-i*.05;S.acc=0;S.spT=i===0?14:8+Math.random()*4;
    S.tPrompt.setText(S.w.de.toUpperCase()+' =');S.tLine.setColor('#f4f4ea');S.updLine();
    // Denglisch-Wörter (rot), jedes in einer eigenen Reihe
    const n=1+Math.floor(i/3),reds=Phaser.Utils.Array.Shuffle(ENG_RED.filter(r=>r!==S.w.red));if(S.w.red)reds.unshift(S.w.red);
    const rows=Phaser.Utils.Array.Shuffle([1,3,5,7,9]).slice(0,n);
    rows.forEach((r,k)=>{const txt=reds[k],c=Phaser.Math.Between(0,EC-txt.length),h={txt,r,c,dir:Math.random()<.5?-1:1,t:Math.random()*S.hzInt,ts:[]};
      for(let q=0;q<txt.length;q++)h.ts.push(S.add.text(0,0,txt[q],{fontFamily:F,fontSize:'8px',color:'#ff8a7a'}).setOrigin(.5).setDepth(7));S.haz.push(h);S.placeHaz(h)});
    S.spawnSnake();
    for(const ch of S.w.en)S.addTile(ch);
    const pool='ABCDEFGHIKLMNOPRSTUWY'.split('').filter(ch=>!S.w.en.includes(ch));Phaser.Utils.Array.Shuffle(pool).slice(0,3+Math.floor(i/2)).forEach(ch=>S.addTile(ch));
    S.state='play';S.freeze=1.2;
    S.talk(S.w.red?`"${S.w.de.toUpperCase()}"? THAT'S NOT ENGLISH!`:`"${S.w.de.toUpperCase()}" IN ENGLISH?`,1800);
    if(S.w.red)S.msg('DENGLISCH-ALARM!',1200);snd(660,.08,'square',.04);snd(880,.1,'square',.04,0,.08);
  }
  updLine(){const S=this;S.tLine.setText(S.w.en.split('').map((ch,k)=>k<S.idx?ch:'_').join(' ')).setX(Math.round(EX+S.tPrompt.width+8))}
  hazRow(r){return this.haz.some(h=>h.r===r)}
  hazAt(c,r){return this.haz.some(h=>h.r===r&&c>=h.c&&c<h.c+h.txt.length)}
  placeHaz(h){h.ts.forEach((t,q)=>t.setPosition(this.cx(h.c+q),this.cy(h.r)))}
  freeCell(){
    const S=this,hd=S.body[0];
    for(let k=0;k<400;k++){const c=Phaser.Math.Between(0,EC-1),r=Phaser.Math.Between(0,ER-1);
      if(S.hazRow(r)||S.body.some(b=>b[0]===c&&b[1]===r))continue;if(hd&&Math.abs(c-hd[0])+Math.abs(r-hd[1])<4)continue;
      if(S.tiles.some(t=>Math.abs(t.c-c)<=1&&Math.abs(t.r-r)<=1))continue;return[c,r]}
    for(let r=0;r<ER;r++)for(let c=0;c<EC;c++)if(!S.hazRow(r)&&!S.body.some(b=>b[0]===c&&b[1]===r)&&!S.tiles.some(t=>t.c===c&&t.r===r))return[c,r];return[0,0]}
  addTile(ch){const S=this,[c,r]=S.freeCell(),t={ch,c,r,t:S.add.text(S.cx(c),S.cy(r),ch,{fontFamily:F,fontSize:'8px',color:'#f4f4ea'}).setOrigin(.5).setDepth(7)};S.tiles.push(t);return t}
  moveTile(t){const[c,r]=this.freeCell();t.c=c;t.r=r;t.t.setPosition(this.cx(c),this.cy(r))}
  spawnSnake(){
    const S=this,rows=Phaser.Utils.Array.Shuffle([2,4,6,8,0,10].filter(r=>!S.hazRow(r))),r=rows[0];
    S.body=[];for(let k=0;k<S.len;k++)S.body.push([S.len-k,r]);S.dir=[1,0];S.queue=[];S.acc=0;
    for(const t of S.tiles)if(t.r===r&&t.c<=S.len+3)S.moveTile(t);
  }
  // ---------- Spielablauf ----------
  tick(){
    const S=this;if(S.queue.length){const d=S.queue.shift();if(!(d[0]===-S.dir[0]&&d[1]===-S.dir[1])){S.dir=d;S.turned()}}
    const h=S.body[0],n=[h[0]+S.dir[0],h[1]+S.dir[1]];
    if(n[0]<0||n[1]<0||n[0]>=EC||n[1]>=ER){S.hurt('wand');return}
    if(S.body.slice(0,S.body.length-1).some(b=>b[0]===n[0]&&b[1]===n[1])){S.hurt('selbst');return}
    S.body.unshift(n);while(S.body.length>S.len)S.body.pop();
    if(S.hazAt(n[0],n[1])){S.hurt('deng');return}
    const t=S.tiles.find(t=>t.c===n[0]&&t.r===n[1]);if(t)S.eat(t);
  }
  turned(){const S=this,now=S.time.now;S.turns=S.turns.filter(x=>now-x<1500);S.turns.push(now);
    if(S.turns.length>=5&&S.squeakCd<=0){S.squeakCd=6;S.turns=[];S.msg('QUIIIETSCH!',900);snd(2400,.35,'square',.03,600);snd(2600,.3,'sawtooth',.02,-500,.1);S.talk('OH DEAR, MY EARS!',1200)}}
  eat(t){
    const S=this,need=S.w.en[S.idx];
    if(t.ch===need){t.t.destroy();S.tiles.splice(S.tiles.indexOf(t),1);S.idx++;S.len++;S.updLine();snd(660+S.idx*60,.08,'square',.05);
      if(S.idx>=S.w.en.length)S.wordDone();return}
    S.wrongW++;S.wrongAll++;S.len=Math.max(3,S.len-1);while(S.body.length>S.len)S.body.pop();S.moveTile(t);
    S.msg('FALSCHER BUCHSTABE!',800);S.talk(`NOT QUITE! WE NEED "${need}".`,1300);snd(180,.2,'sawtooth',.06,-60);S.cameras.main.shake(100,.005);
  }
  wordDone(){
    const S=this;S.state='done';S.sp=null;S.sponge.setVisible(false);S.warn.setVisible(false);
    const p=Math.max(40,100-S.wrongW*15)+(S.w.red?50:0);S.pts+=p;S.tLine.setColor('#ffe680');
    S.msg(S.w.en+'! +'+p,1300);S.talk(S.w.red?'LOVELY! THAT IS PROPER ENGLISH.':'LOVELY!',1400);engSay(S.w.en);[659,784,988,1319].forEach((f,i)=>snd(f,.12,'square',.05,0,i*.09));
    S.time.delayedCall(1500,()=>{
      // Tafel wischen
      S.sponge.setVisible(true).setScale(3).setPosition(EX-20,EY+ER*ECS/2);snd(200,.5,'triangle',.03,-60);
      S.tweens.add({targets:[...S.tiles.map(t=>t.t),...S.haz.flatMap(h=>h.ts),S.tPrompt,S.tLine],alpha:0,duration:500});
      S.tweens.add({targets:S.sponge,x:EX+EC*ECS+20,duration:600});
      S.time.delayedCall(650,()=>{S.body=[];S.tweens.killTweensOf([S.tPrompt,S.tLine]);S.tPrompt.setAlpha(1);S.tLine.setAlpha(1);S.sponge.setVisible(false);
        if(S.wi+1>=S.words.length)S.endChapter();else S.startWord(S.wi+1)});
    });
  }
  hurt(kind){
    const S=this;if(S.state!=='play')return;S.hp--;S.heartsLost++;
    const m={wand:'AN DEN TAFELRAND GEMALT!',selbst:'ÜBER DEN EIGENEN STRICH!',deng:'DENGLISCH ERWISCHT!',schwamm:'WEGGEWISCHT!'}[kind];
    if(kind==='deng'){S.dengHits++;S.talk('IN ENGLISH, PLEASE!',1400)}else if(kind==='schwamm')S.talk('SORRY, DEAR!',1100);else S.talk('OH DEAR!',1000);
    S.msg(m,1000);snd(150,.3,'sawtooth',.07,-70);S.cameras.main.shake(160,.008);
    if(S.hp<=0){S.state='fail';S.sp=null;S.sponge.setVisible(false);S.warn.setVisible(false);
      S.time.delayedCall(700,()=>S.startDialog([['MS PEPPER',"Oh dear. Let's try that word again, shall we?"],['','Das Wort nochmal von vorne, mit 3 neuen Herzen.']],()=>{S.tries++;S.hp=3;S.startWord(S.wi)}));return}
    S.spawnSnake();S.freeze=1;
  }
  // Schwamm: Reihe wird angekündigt („!“), dann gewischt. Was vom Kreidestrich in der Reihe liegt, wird abgeschnitten (kein Herz).
  updSponge(dt,time){
    const S=this;if(S.wi===0&&S.spT>0){S.spT-=dt;if(S.spT>0)return}
    if(!S.sp){S.spT-=dt;if(S.spT>0)return;const hr=S.body[0][1];const r=Math.random()<.5?hr:Phaser.Math.Between(0,ER-1);S.sp={r,ph:'warn',t:1.4,col:-1};snd(1200,.06,'square',.04);snd(1200,.06,'square',.04,0,.18);S.talk('MIND THE SPONGE!',1100);return}
    const sp=S.sp;
    if(sp.ph==='warn'){sp.t-=dt;S.warn.setPosition(EX-6,S.cy(sp.r)).setVisible(Math.floor(time/120)%2===0);
      S.gfx.clear().fillStyle(0xffd23f,.12+.08*Math.sin(time/80)).fillRect(EX,EY+sp.r*ECS,EC*ECS,ECS);
      if(sp.t<=0){sp.ph='sweep';sp.x=EX-10;S.warn.setVisible(false);S.sponge.setVisible(true).setScale(1).setPosition(sp.x,S.cy(sp.r));snd(180,.7,'triangle',.03,-40)}return}
    sp.x+=EC*ECS/0.9*dt;S.sponge.setPosition(Math.round(sp.x),S.cy(sp.r));
    S.gfx.clear().fillStyle(0x24503a,.8).fillRect(EX,EY+sp.r*ECS+1,Math.max(0,sp.x-EX),ECS-2);
    const col=Math.floor((sp.x-EX)/ECS);
    while(sp.col<col&&sp.col<EC-1){sp.col++;
      const k=S.body.findIndex(b=>b[0]===sp.col&&b[1]===sp.r);
      if(k>=0){S.body=S.body.slice(0,Math.max(1,k));S.len=Math.max(3,S.body.length);S.msg('STRICH WEGGEWISCHT!',700);snd(300,.15,'square',.04,-100)}}
    if(sp.x>EX+EC*ECS+10){S.sp=null;S.sponge.setVisible(false);S.spT=8+Math.random()*4-S.wi*.4;S.wipes++;S.gfx.clear()}
  }
  endChapter(){
    const S=this;S.state='end';S.gsec=ENG_START+ENG_SPAN;play(null);
    S.startDialog([['MS PEPPER',`Lovely! ${ENG_N} words, all in proper English.`],['MS PEPPER','Homework: learn them by heart. See you tomorrow!'],['DU','Hausaufgaben. Schon wieder.']],()=>{
      const pts=Math.max(0,S.pts-S.heartsLost*30);addScore(S,6,pts);S.registry.set('k6',{wrong:S.wrongAll});
      S.scene.start('end',{ch:6,pts,arrival:S.gsec,words:ENG_N,wrong:S.wrongAll,deng:S.dengHits,lost:S.heartsLost,tries:S.tries})});
  }
  draw(time){
    const S=this,g=S.gl;g.clear();const b=S.body;if(!b.length)return;
    const blink=S.freeze>0&&Math.floor(time/120)%2===0;if(blink)return;
    g.lineStyle(4,0xf2f2e6,.9);for(let k=1;k<b.length;k++)g.lineBetween(S.cx(b[k-1][0]),S.cy(b[k-1][1]),S.cx(b[k][0]),S.cy(b[k][1]));
    g.fillStyle(0xf2f2e6,.9);for(const p of b)g.fillRect(S.cx(p[0])-2,S.cy(p[1])-2,4,4);
    g.fillStyle(0x2f5a3f,.6);for(let k=0;k<b.length;k++){const x=S.cx(b[k][0]),y=S.cy(b[k][1]);g.fillRect(x-1+(k*7)%3,y-1+(k*5)%3,1,1)}
    // Kreidestück vorne
    const hx=S.cx(b[0][0])+S.dir[0]*3,hy=S.cy(b[0][1])+S.dir[1]*3;g.fillStyle(0xffffff);if(S.dir[0])g.fillRect(hx-4,hy-2,8,4);else g.fillRect(hx-2,hy-4,4,8);
    g.fillStyle(0xf2c6a0);if(S.dir[0])g.fillRect(hx-S.dir[0]*6-2,hy-3,4,6);else g.fillRect(hx-3,hy-S.dir[1]*6-2,6,4);
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000;
    // Anzeige
    S.hud.clear();S.hud.fillStyle(0x1d1a17,.92).fillRect(0,0,GW,18);S.hearts.forEach((h,i)=>h.setTexture(i<S.hp?'heart':'heart0'));
    S.tWord.setText(`WORT ${Math.min(ENG_N,S.wi+1)}/${ENG_N}`);S.tTime.setText(fmt(S.gsec));
    S.talkT=Math.max(0,(S.talkT||0)-dt);S.pep.setTexture(S.talkT>0&&Math.floor(time/140)%2?'pepper2':'pepper1');
    const P=S.padC,pg=S.pad;pg.clear();let pd=null;
    if(S.touch&&!S.dialog){for(const p of S.input.manager.pointers){if(!p.isDown)continue;const dx=p.x-P.x,dy=p.y-P.y;if(Math.hypot(dx,dy)<P.r+10&&Math.hypot(dx,dy)>3)pd=Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]}
      pg.fillStyle(0x1d1a17,.45).fillCircle(P.x,P.y,P.r);pg.lineStyle(2,0xffffff,.6).strokeCircle(P.x,P.y,P.r);pg.fillStyle(0xffffff,.8);
      pg.fillTriangle(P.x,P.y-19,P.x-5,P.y-11,P.x+5,P.y-11);pg.fillTriangle(P.x,P.y+19,P.x-5,P.y+11,P.x+5,P.y+11);pg.fillTriangle(P.x-19,P.y,P.x-11,P.y-5,P.x-11,P.y+5);pg.fillTriangle(P.x+19,P.y,P.x+11,P.y-5,P.x+11,P.y+5)}
    if(pd)S.queueDir(pd);
    S.draw(time);
    if(S.dialog||S.paused||S.state!=='play')return;
    S.gsec=Math.min(ENG_START+ENG_SPAN-60,S.gsec+dt*4);S.squeakCd=Math.max(0,S.squeakCd-dt);
    // Denglisch-Wörter wandern
    for(const h of S.haz){h.t+=dt;if(h.t>=S.hzInt){h.t=0;if(h.c+h.dir<0||h.c+h.dir+h.txt.length>EC)h.dir*=-1;h.c+=h.dir;S.placeHaz(h);
      const hd=S.body[0];if(S.freeze<=0&&hd&&S.hazAt(hd[0],hd[1])){S.hurt('deng');return}}}
    if(S.freeze>0){S.freeze-=dt;return}
    S.updSponge(dt,time);if(S.state!=='play')return;
    S.acc+=dt;while(S.acc>=S.int&&S.state==='play'){S.acc-=S.int;S.tick()}
  }
}
for(const m of['startDialog','showLine','advance'])Englisch.prototype[m]=Level.prototype[m];
