// FERspätet! – Kapitel 8: Informatik
// Szene `Info` (6. Stunde, 12:30–13:15, man kommt um 12:33): Im Computerraum programmiert man den Roboter Robbi auf dem
// Smartboard mit Befehlskarten (vorwärts, links drehen, rechts drehen, Licht an, ab Level 5 die Funktion F), bis alle
// Lampen leuchten. Frau Byte (erfundene Figur) gibt Tipps. Fehlversuche kosten nur Punkte. Vor dem letzten Level kommt
// die Durchsage: nach der Stunde ins Büro der Schulleitung.

// ================= KAPITEL 8: INFORMATIK =================
const INF_START=16800,INF_LATE=180,INF_SPAN=2700;   // 12:30 Uhr (6. Stunde), man kommt 3 Minuten zu spät
const IC=8,IR=6,IS=20,IX=14,IY=34;                  // Spielfeld auf dem Smartboard: 8×6 Felder à 20 px
// Karten: '.' Boden, 'L' Lampe, '#' Tisch (Hindernis), ' ' leer (Robbi fällt vom Tisch). s = [x, y, Richtung 0 rechts 1 unten 2 links 3 oben]
const INF_LEVELS=[
  {name:'GERADEAUS',map:['        ','        ','....L   ','        ','        ','        '],s:[0,2,0],main:6,f:0,opt:5,
   intro:'Mit dem Pfeil fährt Robbi ein Feld vor. Mit der Glühbirne macht er Licht an.',tip:'Viermal vor, dann Licht an!'},
  {name:'UM DIE ECKE',map:['        ','    L   ','    .   ','.....   ','        ','        '],s:[0,3,0],main:8,f:0,opt:8,
   intro:'Mit den Dreh-Pfeilen dreht sich Robbi auf der Stelle nach links oder rechts.',tip:'Erst bis zur Ecke, dann nach LINKS drehen.'},
  {name:'ZWEI LAMPEN',map:['        ',' L...L  ',' .      ',' .      ','        ','        '],s:[1,3,3],main:10,f:0,opt:9,
   intro:'Alle Lampen müssen leuchten. Robbi schaut gerade nach oben.',tip:'Zwei vor, Licht, nach rechts drehen, vier vor, Licht.'},
  {name:'TISCHE IM WEG',map:['....#   ','###.#   ','  #...L ','  ##### ','        ','        '],s:[0,0,0],main:12,f:0,opt:11,
   intro:'Vorsicht, Tische! Wer dagegen fährt, macht BONK.',tip:'Drei vor, rechts drehen, zwei vor, links drehen, drei vor, Licht.'},
  {name:'TREPPE',map:['      L ','     .. ','    ..  ','   ..   ','  ..    ',' ..     '],s:[1,5,0],main:8,f:6,opt:10,
   intro:'Tippe auf FUNKTION F, um die lila Zeile zu füllen. Tippe auf PROGRAMM, um zurückzuwechseln.',tip:'In F: vor, links, vor, rechts. Im Programm fünfmal F, dann Licht.'},
  {name:'ENDSPURT',map:['L...L   ','.   .   ','.   .   ','.   .   ','L...L   ','        '],s:[0,4,3],main:8,f:6,opt:10,
   intro:'Vier Lampen, wenig Platz. Robbi steht schon auf einer Lampe.',tip:'In F: Licht, viermal vor, rechts drehen. Im Programm viermal F.'}];
const INF_CMDS=['F1','L','R','X','F'];   // vor, links, rechts, Licht, Funktion
const INF_ICON={F1:'ic_vor',L:'ic_li',R:'ic_re',X:'ic_licht',F:'ic_f'};

function makeTexturesInfo(sc){
  // Computerraum: helle Wand, Smartboard links, Fensterband, Linoleum
  canv(sc,'iraum',GW,GH,c=>{const R=rng(81);
    c.fillStyle='#dfe3e8';c.fillRect(0,0,GW,GH);c.fillStyle='#c9ced6';c.fillRect(0,0,GW,6);
    c.fillStyle='#9cc6dc';c.fillRect(220,24,150,40);c.fillStyle='#f4f4f4';for(let x=220;x<=370;x+=30)c.fillRect(x,24,2,40);c.fillRect(218,62,154,3);
    c.fillStyle='#2a2d33';c.fillRect(6,20,196,146);c.fillStyle='#1b2a44';c.fillRect(10,24,188,138);
    for(let i=0;i<40;i++){c.fillStyle='rgba(120,170,255,.06)';c.fillRect(10+R()*180,24+R()*130,8,1)}
    c.fillStyle='#3a3f48';c.fillRect(4,166,200,4);c.fillStyle='#e8c040';c.fillRect(30,164,10,2);c.fillStyle='#d9473b';c.fillRect(46,164,8,2);
    c.fillStyle='#a8adb5';c.fillRect(0,198,GW,18);c.fillStyle='#989da6';for(let x=0;x<GW;x+=32)c.fillRect(x,198,1,18);c.fillRect(0,198,GW,1)});
  // Frau Byte (erfundene Figur): kurze dunkle Haare mit lila Strähne, runde Brille, orangefarbener Pulli, Kaffeebecher
  const BP={H:'#2a1f2e',v:'#9a4fd0',s:'#f2c6a0',g:'#1d1a17',e:'#1d1a17',m:'#b0503c',o:'#5a1a1a',c:'#e07a2a',C:'#c0601a',w:'#f4f4f4',t:'#2f4a7a',b:'#1d1a17'};
  const top=['....HHHHHv....','...HHHHHHvv...','...HHHHHHHv...','...HssssssH...','...gggsgggs...','...gwgsgwgs...'];
  const body=['.....ssss.....','...ccccccccc..','..ccccccccccc.','..ccCccccCccww','..cc.cccc.csww','..cc.cccc.....','..ss.cccc.....','....tttttt....','....tttttt....','....tt..tt....','....tt..tt....','....tt..tt....','....tt..tt....','...bbb..bbb...'];
  pix(sc,'byte1',[...top,'....ssmmss....',...body],BP);pix(sc,'byte2',[...top,'....ssooss....',...body],BP);
  // Robbi (schaut nach rechts, wird in 90°-Schritten gedreht)
  pix(sc,'robbi',['......k.......','......y.......','..kkkkkkkkk...','.kbbbbbbbbbk..','.kbwwbbbwwbk..','.kbwkbbbwkbkk.','.kbbbbbbbbbkyk','.kbbmmmmmbbkk.','.kbbbbbbbbbk..','..kkkkkkkkk...','.gg.......gg..','.gg.......gg..'],
    {k:'#1d1a17',y:'#ffd23f',b:'#7fa3c8',w:'#f4f4f4',m:'#2f4a7a',g:'#3a3f48'});
  // Felder
  canv(sc,'if_boden',IS,IS,c=>{c.fillStyle='#3b5a8a';c.fillRect(0,0,IS,IS);c.fillStyle='#4a6ca0';c.fillRect(1,1,IS-2,IS-2);c.fillStyle='#3b5a8a';c.fillRect(3,3,IS-6,IS-6)});
  canv(sc,'if_tisch',IS,IS,c=>{c.fillStyle='#8a6232';c.fillRect(0,0,IS,IS);c.fillStyle='#c49a6c';c.fillRect(1,1,IS-2,IS-6);c.fillStyle='#b9824a';c.fillRect(1,IS-5,IS-2,4);c.fillStyle='#2a2d33';c.fillRect(5,3,10,7);c.fillStyle='#7fd0ff';c.fillRect(6,4,8,5)});
  for(const[k,on]of[['if_aus',0],['if_an',1]])canv(sc,k,IS,IS,c=>{c.fillStyle='#3b5a8a';c.fillRect(0,0,IS,IS);c.fillStyle=on?'#ffe680':'#4a6ca0';c.fillRect(1,1,IS-2,IS-2);
    c.fillStyle=on?'#ffd23f':'#8a93a3';c.beginPath();c.arc(10,8,5,0,7);c.fill();c.fillRect(8,12,5,3);c.fillStyle=on?'#c99a1a':'#5a6070';c.fillRect(8,15,5,2);if(on){c.fillStyle='#fff';c.fillRect(8,5,2,2)}});
  // Symbole der Befehlskarten (12×12)
  const IP={w:'#f4f4f4',y:'#ffd23f',k:'#1d1a17',p:'#c08aff'};
  pix(sc,'ic_vor',['.....ww.....','....wwww....','...wwwwww...','..wwwwwwww..','.wwwwwwwwww.','....wwww....','....wwww....','....wwww....','....wwww....','....wwww....','....wwww....','............'],IP);
  pix(sc,'ic_li',['....w.......','...ww.......','..wwwwwww...','.wwwwwwwww..','..wwwwwwww..','...ww...ww..','....w...ww..','........ww..','........ww..','........ww..','........ww..','............'],IP);
  pix(sc,'ic_re',['.......w....','.......ww...','...wwwwwww..','..wwwwwwwww.','..wwwwwwww..','..ww...ww...','..ww...w....','..ww........','..ww........','..ww........','..ww........','............'],IP);
  pix(sc,'ic_licht',['....yyyy....','...yyyyyy...','..yyyyyyyy..','..yyyyyyyy..','..yyyyyyyy..','...yyyyyy...','....yyyy....','....wwww....','....kkkk....','....wwww....','.....kk.....','............'],IP);
  pix(sc,'ic_f',['............','..pppppppp..','..pppppppp..','..pp........','..pp........','..pppppp....','..pppppp....','..pp........','..pp........','..pp........','..pp........','............'],IP);
}

class Info extends Phaser.Scene{
  constructor(){super('informatik')}
  create(){
    const S=this;window.__zsPaused=false;window.__zsInfo=S;S.paused=false;S.dialog=null;S.dbox=null;S.typeEv=null;S.state='intro';
    S.gsec=INF_START+INF_LATE;S.li=0;S.fails=0;S.failAll=0;S.elegant=0;S.pts=0;S.tries=1;S.run=null;S.edit='main';S.main=[];S.fn=[];S.announced=false;
    S.add.image(0,0,'iraum').setOrigin(0);
    S.byte=S.add.image(30,206,'byte1').setOrigin(.5,1).setScale(2).setDepth(20);
    S.tiles=[];S.gBoard=S.add.graphics().setDepth(3);
    S.robbi=S.add.image(0,0,'robbi').setDepth(10);
    S.ui=S.add.graphics().setDepth(30);S.slotImgs=[];S.btns=[];
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setDepth(50);
    S.hud=S.add.graphics().setDepth(49);
    S.tLvl=T(6,5,'',8,'#ffd23f');S.btnM=T(GW/2-14,5,'♪',8);S.btnP=T(GW/2+4,5,'II',8);S.tTime=T(GW-6,5,'',8).setOrigin(1,0);
    S.tName=T(IX,26,'',6,'#9fc4ff').setDepth(31);
    S.tMain=T(PX+2,24,'PROGRAMM',6,'#fff').setDepth(31);S.tF=T(PX+2,96,'FUNKTION F',6,'#c08aff').setDepth(31);
    S.tMsg=T(IX+IC*IS/2,IY+IR*IS/2,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4).setDepth(60);
    S.say=S.add.text(56,180,'',{fontFamily:F,fontSize:'6px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:4,y:3},lineSpacing:3,wordWrap:{width:140}}).setOrigin(0,.5).setDepth(40).setVisible(false);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(80);
    S.input.on('pointerdown',p=>{unlock();if(S.dialog){S.advance();return}if(S.paused){S.setPause(false);return}
      if(p.y<18&&Math.abs(p.x-(GW/2-10))<9){S.toggleMusic();return}if(p.y<18&&Math.abs(p.x-(GW/2+12))<9){S.setPause(true);return}
      S.tapAt(p.x,p.y)});
    S.input.keyboard.on('keydown',e=>{
      if(S.dialog){if(['Space','Enter','KeyX'].includes(e.code))S.advance();return}
      if(e.code==='KeyP'||e.code==='Escape'){S.setPause(!S.paused);return}if(e.code==='KeyM'){S.toggleMusic();return}
      if(S.paused||S.state!=='play')return;
      const c={ArrowUp:'F1',ArrowLeft:'L',ArrowRight:'R',Space:'X',KeyF:'F'}[e.code];if(c){S.addCmd(c);return}
      if(e.code==='Backspace'){S.removeLast();return}if(e.code==='Enter'){S.start();return}if(e.code==='Tab'){e.preventDefault&&e.preventDefault();S.setEdit(S.edit==='main'&&S.lv.f?'f':'main')}});
    S.events.once('shutdown',()=>clearInterval(songTimer));
    play('info');
    const tast=S.sys.game.device.input.touch?'':' Tastatur: Pfeile und Leertaste legen Karten, F die Funktion, Rücktaste löscht, Enter startet.';
    S.startDialog([['','KAPITEL 8: INFORMATIK'],['','12:33 Uhr. Computerraum. Die Rechner summen schon.'],
      ['FRAU BYTE','Ah, da ist ja noch jemand! Setz dich. Heute programmieren wir Robbi.'],
      ['FRAU BYTE','Robbi steht auf dem Smartboard. Er soll alle Lampen anschalten.'],
      ['','Tippe Befehlskarten an, um das Programm zu bauen. Eine Karte im Programm antippen nimmt sie wieder raus.'],
      ['','Mit START fährt Robbi los.'+tast],['FRAU BYTE','Und keine Sorge: Wenn Robbi gegen etwas fährt, probierst du es einfach nochmal.']],()=>{play('info');S.startLevel(0)});
  }
  toggleMusic(){music=!music;this.btnM.setAlpha(music?1:.35)}
  setPause(v){this.paused=v;window.__zsPaused=v;this.pauseT.setVisible(v)}
  msg(s,ms=1000){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  talk(s,ms=2600){const S=this;S.say.setText(s).setVisible(true);S.talkT=ms/1000;if(S.sayEv)S.sayEv.remove();S.sayEv=S.time.delayedCall(ms,()=>S.say.setVisible(false))}
  // ---------- Level ----------
  startLevel(i){
    const S=this;S.li=i;S.lv=INF_LEVELS[i];S.fails=0;S.main=[];S.fn=[];S.edit='main';S.run=null;S.state='play';
    S.tiles.forEach(t=>t.destroy());S.tiles=[];S.lamps={};
    S.lv.map.forEach((row,y)=>{for(let x=0;x<IC;x++){const ch=row[x]||' ';if(ch===' ')continue;
      const t=S.add.image(IX+x*IS,IY+y*IS,ch==='#'?'if_tisch':ch==='L'?'if_aus':'if_boden').setOrigin(0).setDepth(4);S.tiles.push(t);if(ch==='L')S.lamps[x+','+y]=t}});
    S.tName.setText(`LEVEL ${i+1}: ${S.lv.name}`);S.resetRobbi();S.drawUI();S.talk(S.lv.intro,4200);
    if(S.lv.f&&!S.fExplained){S.fExplained=true;S.startDialog([['FRAU BYTE','Jetzt wird es knifflig: Das Programm ist viel zu kurz für die ganze Treppe.'],
      ['FRAU BYTE','Dafür gibt es die Funktion F. Die bekommt ihre eigene lila Zeile unter dem Programm.'],
      ['','Tippe auf die Überschrift FUNKTION F (oder ein leeres lila Feld). Dann landen neue Karten in F. Mit PROGRAMM wechselst du zurück.'],
      ['','Die lila Karte F im Programm heißt: Jetzt alles ausführen, was in F steht.'],
      ['FRAU BYTE','Die Treppe besteht immer aus denselben Stufen. Eine Stufe gehört in F, im Programm dann mehrmals F!']])}
  }
  cell(x,y){if(x<0||y<0||x>=IC||y>=IR)return ' ';return S_ch(this.lv.map[y],x)}
  resetRobbi(){const S=this,[x,y,d]=S.lv.s;S.rx=x;S.ry=y;S.rd=d;S.tweens.killTweensOf(S.robbi);S.robbi.setPosition(S.px(x),S.py(y)).setAngle(d*90).setScale(1).setAlpha(1);
    for(const k in S.lamps){S.lamps[k].setTexture('if_aus');S.lamps[k].on=false}}
  px(x){return IX+x*IS+IS/2}
  py(y){return IY+y*IS+IS/2}
  // ---------- Programm bearbeiten ----------
  addCmd(c){const S=this;if(S.run)return;if(c==='F'&&!S.lv.f)return;const arr=S.edit==='main'?S.main:S.fn,max=S.edit==='main'?S.lv.main:S.lv.f;
    if(arr.length>=max){const other=S.lv.f?(S.edit==='main'?'FUNKTION F':'PROGRAMM'):'';S.msg(other?'VOLL! TIPPE AUF '+other:'KEIN PLATZ MEHR!',1300);if(other)S.talk('Diese Zeile ist voll. Tippe auf '+other+', um dort weiterzumachen.',2600);snd(200,.1,'square',.04);return}arr.push(c);snd(880+arr.length*30,.04,'square',.04);S.drawUI()}
  removeLast(){const S=this;if(S.run)return;const arr=S.edit==='main'?S.main:S.fn;if(arr.length){arr.pop();snd(300,.05,'square',.04);S.drawUI()}}
  setEdit(e){this.edit=e;this.drawUI()}
  clearProg(){const S=this;if(S.run)return;S.main=[];S.fn=[];S.edit='main';snd(220,.1,'square',.04);S.drawUI()}
  tapAt(x,y){
    const S=this;if(S.state!=='play')return;
    for(const b of S.btns)if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){b.fn();return}
  }
  // ---------- Oberfläche rechts ----------
  drawUI(){
    const S=this,g=S.ui,lv=S.lv;g.clear();S.slotImgs.forEach(i=>i.destroy());S.slotImgs=[];S.btns=[];
    if(S.btnTexts)S.btnTexts.forEach(t=>t.destroy());S.btnTexts=[];
    g.fillStyle(0x1d1a17,.9).fillRect(PX-4,20,GW-PX+2,186);g.lineStyle(1,0x4a6ca0).strokeRect(PX-4,20,GW-PX+2,186);
    const hl=S.run&&S.run.at;
    const row=(arr,max,y0,key)=>{const act=S.edit===key&&!S.run;
      if(act){g.fillStyle(key==='f'?0xc08aff:0xffd23f,.18).fillRect(PX-1,y0-3,SL*6+2,Math.ceil(max/6)*SL+4);g.lineStyle(1,key==='f'?0xc08aff:0xffd23f).strokeRect(PX-1,y0-3,SL*6+2,Math.ceil(max/6)*SL+4)}
      S.btns.push({x:PX-4,y:y0-12,w:GW-PX,h:10,fn:()=>{if(S.run)return;S.edit=key;snd(600,.04,'square',.03);S.drawUI()}});
      for(let i=0;i<max;i++){const x=PX+(i%6)*SL,y=y0+Math.floor(i/6)*SL;const cur=hl&&hl.p===key&&hl.i===i;
        g.fillStyle(cur?0xffd23f:i<arr.length?(arr[i]==='F'?0x5a3a8a:0x2f4a7a):0x343a46).fillRect(x+1,y+1,SL-3,SL-3);if(i>=arr.length){g.lineStyle(1,key==='f'?0x8a6ab0:0x6a7a95,.8).strokeRect(x+1.5,y+1.5,SL-4,SL-4)}
        if(i<arr.length){S.slotImgs.push(S.add.image(x+SL/2-1,y+SL/2-1,INF_ICON[arr[i]]).setDepth(32).setTint(cur?0x1d1a17:0xffffff))}
        S.btns.push({x,y,w:SL,h:SL,fn:()=>{if(S.run)return;S.edit=key;if(i<arr.length){arr.splice(i,1);snd(300,.05,'square',.04)}S.drawUI()}})}};
    row(S.main,lv.main,34,'main');
    S.tF.setVisible(!!lv.f);if(lv.f)row(S.fn,lv.f,106,'f');
    // Befehlskarten
    const cmds=INF_CMDS.filter(c=>c!=='F'||lv.f),bw=30;
    cmds.forEach((c,i)=>{const x=PX+i*(bw+3),y=138;g.fillStyle(c==='F'?0x7a4ab0:0x3b5a8a).fillRect(x,y,bw,24);g.fillStyle(0xffffff,.15).fillRect(x,y,bw,2);
      S.slotImgs.push(S.add.image(x+bw/2,y+12,INF_ICON[c]).setDepth(32).setScale(1.4));S.btns.push({x,y,w:bw,h:24,fn:()=>S.addCmd(c)})});
    // Löschen und Start
    const bt=(x,w,label,col,fn)=>{g.fillStyle(col).fillRect(x,172,w,26);S.btnTexts.push(S.add.text(x+w/2,185,label,{fontFamily:F,fontSize:'8px',color:col===0xffd23f?'#1d1a17':'#fff'}).setOrigin(.5).setDepth(32));S.btns.push({x,y:172,w,h:26,fn})};
    bt(PX,62,'LÖSCHEN',0x6b3030,()=>S.clearProg());bt(PX+68,GW-PX-74,S.run?'STOPP':'▶ START',S.run?0xd9473b:0xffd23f,()=>S.run?S.stop():S.start());
    S.tMain.setText(S.edit==='main'&&lv.f?'▸ PROGRAMM':'PROGRAMM').setColor(S.edit==='main'?'#ffd23f':'#fff');S.tF.setText(S.edit==='f'?'▸ FUNKTION F':'FUNKTION F (ANTIPPEN)').setColor(S.edit==='f'?'#ffd23f':'#c08aff');
  }
  // ---------- Ausführen ----------
  start(){const S=this;if(S.run||S.state!=='play')return;if(!S.main.length){S.msg('PROGRAMM IST LEER!',900);return}
    S.resetRobbi();S.run={stack:[{p:'main',i:0}],t:.25,steps:0,at:null};snd(660,.08,'square',.05);snd(990,.1,'square',.05,0,.08);S.drawUI()}
  stop(){const S=this;S.run=null;S.resetRobbi();S.drawUI()}
  next(){const S=this,st=S.run.stack;
    while(st.length){const top=st[st.length-1],arr=top.p==='main'?S.main:S.fn;
      if(top.i>=arr.length){st.pop();continue}
      const c=arr[top.i],at={p:top.p,i:top.i};top.i++;
      if(c==='F'){if(st.length>12)return{loop:true};st.push({p:'f',i:0});S.run.at=at;return{cmd:'call',at}}
      return{cmd:c,at}}
    return null}
  tick(){
    const S=this,r=S.run;if(++r.steps>120){S.fail('ENDLOSSCHLEIFE!','Robbi dreht sich im Kreis. F ruft sich selbst immer wieder auf.');return}
    const n=S.next();if(!n){S.fail('NICHT ALLE LAMPEN AN!','Das Programm ist zu Ende, aber es sind noch Lampen aus.');return}
    if(n.loop){S.fail('ENDLOSSCHLEIFE!','F ruft sich selbst immer wieder auf.');return}
    r.at=n.at;S.drawUI();
    if(n.cmd==='call'){r.t=.18;snd(520,.04,'square',.03);return}
    r.t=.34;
    if(n.cmd==='L'||n.cmd==='R'){S.rd=(S.rd+(n.cmd==='L'?3:1))%4;S.tweens.add({targets:S.robbi,angle:S.robbi.angle+(n.cmd==='L'?-90:90),duration:200});snd(440,.05,'square',.04);return}
    if(n.cmd==='X'){const l=S.lamps[S.rx+','+S.ry];snd(l?1320:300,.08,'square',.05);
      if(l&&!l.on){l.on=true;l.setTexture('if_an');S.tweens.add({targets:l,alpha:.4,yoyo:true,duration:90})}
      if(Object.values(S.lamps).every(t=>t.on))S.win();return}
    // vorwärts
    const dx=[1,0,-1,0][S.rd],dy=[0,1,0,-1][S.rd],nx=S.rx+dx,ny=S.ry+dy,ch=S.cell(nx,ny);
    if(ch==='#'){S.tweens.add({targets:S.robbi,x:S.px(S.rx)+dx*5,y:S.py(S.ry)+dy*5,yoyo:true,duration:90});S.cameras.main.shake(120,.006);snd(120,.2,'sawtooth',.06);
      S.run.t=9;S.time.delayedCall(350,()=>S.fail('BONK!','Da steht ein Tisch im Weg.'));return}
    S.rx=nx;S.ry=ny;S.tweens.add({targets:S.robbi,x:S.px(nx),y:S.py(ny),duration:240});snd(700,.03,'square',.03);snd(760,.03,'square',.03,0,.1);
    if(ch===' '){S.run.t=9;S.time.delayedCall(250,()=>{S.tweens.add({targets:S.robbi,scale:0,angle:S.robbi.angle+360,duration:450});snd(500,.5,'square',.05,-420);
      S.time.delayedCall(500,()=>S.fail('ABSTURZ!','Robbi ist vom Spielfeld gefahren.'))})}
  }
  fail(big,small){const S=this;if(!S.run)return;S.run=null;S.fails++;S.failAll++;S.msg(big,1300);
    S.talk(S.fails>=2?'Tipp: '+S.lv.tip:small+' Probier es nochmal!',S.fails>=2?5200:2600);
    S.time.delayedCall(900,()=>{if(S.state==='play'&&!S.run){S.resetRobbi();S.drawUI()}});S.drawUI()}
  win(){
    const S=this;S.run.t=99;S.state='won';const used=S.main.length+S.fn.length,eleg=used<=S.lv.opt;
    const p=Math.max(40,100-S.fails*20)+(eleg?30:0);S.pts+=p;if(eleg)S.elegant++;
    [784,988,1175,1568].forEach((f,i)=>snd(f,.12,'square',.05,0,i*.08));
    S.msg(eleg?`ELEGANT! +${p}`:`GESCHAFFT! +${p}`,1400);S.talk(['Läuft!','Sauber programmiert!','Robbi ist begeistert.','Na also!','Elegant!','Perfekt.'][S.li],1600);
    S.time.delayedCall(1700,()=>{S.run=null;
      if(S.li+1>=INF_LEVELS.length){S.endChapter();return}
      if(S.li+1===INF_LEVELS.length-1&&!S.announced){S.announced=true;S.announce(()=>S.startLevel(S.li+1));return}
      S.startLevel(S.li+1)});
  }
  // Durchsage aus dem Sekretariat vor dem letzten Level
  announce(done){
    const S=this;play(null);[659,523].forEach((f,i)=>snd(f,.6,'triangle',.08,0,i*.5));
    S.startDialog([['DURCHSAGE','*Ding-Dong* Eine Durchsage aus dem Sekretariat:'],['DURCHSAGE','Wer heute schon mehrmals zu spät gekommen ist, kommt bitte nach der sechsten Stunde ins Büro der Schulleitung. Danke.'],
      ['','Die ganze Klasse dreht sich um. Zu dir.'],['FRAU BYTE','Mehrmals? … Ich sag mal nichts.'],['DU','Sechsmal. Aber wer zählt schon mit …'],['FRAU BYTE','Na dann: letztes Level. Robbi wenigstens kommt pünktlich an.']],()=>{play('info');done()});
  }
  endChapter(){
    const S=this;S.state='end';S.gsec=INF_START+INF_SPAN;play(null);[659,523,587,392].forEach((f,i)=>snd(f,.6,'triangle',.07,0,i*.4));
    S.startDialog([['','GONG! 13:15 Uhr.'],['FRAU BYTE','Alle Lampen an. Robbi ist zufrieden. Und du … musst jetzt ins Büro der Schulleitung.'],['DU','Okay. Tief durchatmen.']],()=>{
      const pts=S.pts;addScore(S,8,pts);S.registry.set('k8',{fails:S.failAll,elegant:S.elegant});
      S.scene.start('end',{ch:8,pts,arrival:S.gsec,levels:INF_LEVELS.length,fails:S.failAll,elegant:S.elegant})});
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000;
    S.hud.clear();S.hud.fillStyle(0x1d1a17,.92).fillRect(0,0,GW,18);
    S.tLvl.setText(`LEVEL ${S.li+1}/${INF_LEVELS.length}`);S.tTime.setText(fmt(S.gsec));
    S.talkT=Math.max(0,(S.talkT||0)-dt);S.byte.setTexture(S.talkT>0&&Math.floor(time/140)%2?'byte2':'byte1');
    if(S.dialog||S.paused)return;
    if(S.state==='play'||S.state==='won')S.gsec=Math.min(INF_START+INF_SPAN-60,S.gsec+dt*5);
    if(S.run){S.run.t-=dt;if(S.run.t<=0)S.tick()}
  }
}
const PX=214,SL=26;   // Programmfeld rechts: x-Anfang, Kartengröße
function S_ch(row,x){return(row||'')[x]||' '}
for(const m of['startDialog','showLine','advance'])Info.prototype[m]=Level.prototype[m];
