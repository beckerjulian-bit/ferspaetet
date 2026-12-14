// FERspätet! – Kapitel 1: Wilhelmstraße
// Szene `Level` (Jump'n'Run). Andere Szenen leihen sich Methoden von Level.prototype, deshalb wird diese Datei früh geladen.

function makeTextures(sc){
  const P=PAL;
  pix(sc,'p_idle',[...HEAD,...BODY,...LEGS.idle],P);
  pix(sc,'p_r1',[...HEAD,...BODY,...LEGS.r1],P);
  pix(sc,'p_r2',[...HEAD,...BODY,...LEGS.r2],P);
  pix(sc,'p_jump',[...HEAD,...BODY,...LEGS.jump],P);
  pix(sc,'p_throw',[...HEAD,...BODYT,...LEGS.idle],P);
  pix(sc,'p_hurt',[...HEAD.map(r=>r.replace('k','w')),...BODY,...LEGS.jump],P);
  // Hausmeister (erfundene Figur, blickt nach links): Schirmmütze, Schnurrbart, blauer Arbeitsanzug, Schlüsselbund
  const HM=['....cccccc....','...cccccccc...','.ccccccccccc..','....ssssss....','...sessssss...','....ssssss....','...mmmssss....','....ssssss....','.....ssss.....',
    '...oooooooo...','..oooooooooo..','..oOooooooOo..','..oOooooooOo..','..sOooooooOs..','..soooooooos..','...oyyoooo....','...oyyoooo....','...oooooooo...'];
  const HMP={c:'#2f4a6e',s:'#f2c6a0',e:'#1d1a17',m:'#6b4528',o:'#4a6a8a',O:'#35506c',y:'#ffd23f',k:'#1d1a17'};
  pix(sc,'hm1',[...HM,'...ooo..ooo...','...ooo..ooo...','...ooo..ooo...','..kkkk.kkkk...'],HMP);
  pix(sc,'hm2',[...HM,'...ooo.ooo....','..ooo...ooo..','..ooo....ooo..','.kkkk....kkkk.'],HMP);
  pix(sc,'hm_key',[...HM.map((r,i)=>i===12?'yysOooooooOo..':i===13?'..sOooooooOs..':r),'...ooo..ooo...','...ooo..ooo...','...ooo..ooo...','..kkkk.kkkk...'],HMP);
  // Frühaufsicht (blickt nach links)
  pix(sc,'boss',['.....mmmmmmm......','....mmmmmmmmm.....','....mmwmmwmmm.....','...gsssssssgg.....','...gkksskkkgg.....','...gsksssksgg.....','...gsssssssgg.....','...gsskkkssgg.....','....sssssss.......','...rrrrrrrrr......','..ccccccccccc.....','ssccccccccccc.....','sscccccccccccc....','..cccccccccccc....','..ccccrccccccc....','..cccccccccccc....','..ccccrccccccc....','..cccccccccccc....','..cccccccccccc....','..ccccrccccccc....','..cccccccccccc....','..CCCCCCCCCCCC....','...pppp..pppp.....','...pppp..pppp.....','...pppp..pppp.....','..kkkkk.kkkkk.....'],{m:'#2bb3a3',w:'#f4f4f4',g:'#c9c9c9',s:'#f2c6a0',k:'#1d1a17',r:'#d9473b',c:'#7a3b8f',C:'#5a2a6b',p:'#2a2f45'});
  pix(sc,'bclock',['...kkkkk...','..kwwwwwk..','.kwwwkwwwk.','kwwwwkwwwwk','kwwwwkwwwwk','kwwwwkkkwwk','kwwwwwwwwwk','kwwwwwwwwwk','.kwwwwwwwk.','..kwwwwwk..','...kkkkk...'],{k:'#1d1a17',w:'#fffbe8'});
  pix(sc,'clock',['..kkkkk..','.kwwwwwk.','kwwwkwwwk','kwwwkwwwk','kwwwkkwwk','kwwwwwwwk','kwwwwwwwk','.kwwwwwk.','..kkkkk..'],{k:'#1d1a17',w:'#fff'});
  pix(sc,'drink',['SSSSS','BBBBB','BBLBB','BLLBB','BLLLB','BBLLB','BBLBB','BBBBB','SSSSS'],{S:'#c9ced4',B:'#22262e',L:'#8cff3c'});
  pix(sc,'roll',['...kkkkkkkk...','.kkoOoOoOoOkk.','koOoyOoOyoOoOk','kOoOoOoOoOoOok','koOoOoyOoOoOok','.kkoOoOoOoOkk.','...kkkkkkkk...'],{k:'#5a3417',o:'#d4893a',O:'#a5602a',y:'#f3d9a8'});
  pix(sc,'bat',['..kkk..','kkkkkkk','kgggggk','kggwggk','kgwwggk','kgggwgk','kggwwgk','kgggwgk','kggwggk','kgggggk','kkkkkkk'],{k:'#1d1a17',g:'#3fd16b',w:'#fff'});
  pix(sc,'scooter',['................kk..','.................k..','.................k..','.................k..','................k...','................k...','................k...','...............k....','...............k....','..ttttttttttttttk...','..TTTTTTTTTTTTTk....','.kkk..........kkk...','kk.kk........kk.kk..','.kkk..........kkk...'],{k:'#1d1a17',t:'#2bb3a3',T:'#1d7d72'});
  pix(sc,'plane',['w.......','www.....','wwwwwwww','.wwwwG..','..wG....'],{w:'#fff',G:'#9aa3ad'});
  for(const [k,w] of [['erkl0','WEIL'],['erkl1','STAU'],['erkl2','ECHT!'],['erkl3','ABER']]){const W=mw(w)+5;canv(sc,k,W,11,c=>{c.fillStyle='#1d1a17';c.fillRect(1,0,W-2,9);c.fillRect(0,1,W,7);c.fillStyle='#fff';c.fillRect(2,1,W-4,7);c.fillRect(1,2,W-2,5);c.fillStyle='#1d1a17';c.fillRect(2,9,3,2);c.fillStyle='#fff';c.fillRect(3,8,1,1);mt(c,w,3,2,'#1d1a17')})}
  pix(sc,'zeiger',['k.........','kkkkkkkkr.','kkkkkkkkrr','kkkkkkkkr.','k.........'],{k:'#1d1a17',r:'#d9473b'});
  pix(sc,'welle',['...yy...','..y..y..','.y.yy.y.','.y.y..y.','y.y..y.y','y.y..y.y','y.y..y.y','y.y..y.y','.y.y..y.','.y.yy.y.','..y..y..','...yy...'],{y:'#ffd23f'});
  pix(sc,'heart',['.kk.kk.','krrkrrk','krrrrrk','.krrrk.','..krk..','...k...'],{k:'#1d1a17',r:'#e33'});
  pix(sc,'heart0',['.kk.kk.','k..k..k','k.....k','.k...k.','..k.k..','...k...'],{k:'#555'});
  pix(sc,'pig1',['..GGG.......','.GkGG.......','oGGGg.......','..GPGGGGG...','..GgggggGGG.','...GgggGGG..','....GGGG....','....o..o....'],{G:'#8a8f99',g:'#b5bac4',k:'#1d1a17',o:'#f28c28',P:'#7a5a9a'});
  pix(sc,'pig2',['......gg....','..GGG.ggg...','.GkGGGGGG...','oGGGgggGGGG.','...GggggGG..','....GGGG....'],{G:'#8a8f99',g:'#b5bac4',k:'#1d1a17',o:'#f28c28'});
  pix(sc,'puff',['.ww.','wwww','wwww','.ww.'],{w:'#ffffff'});
  canv(sc,'cart',22,16,c=>{c.fillStyle='#8a96a3';c.fillRect(0,0,22,1);c.fillRect(2,1,1,9);c.fillRect(19,1,1,9);c.fillRect(2,9,18,1);for(let x=5;x<19;x+=3)c.fillRect(x,1,1,8);for(let y=3;y<9;y+=3)c.fillRect(2,y,18,1);c.fillStyle='#d9473b';c.fillRect(0,0,3,2);c.fillStyle='#5f6b77';c.fillRect(4,10,1,3);c.fillRect(17,10,1,3);c.fillStyle='#1d1a17';c.fillRect(3,13,3,3);c.fillRect(16,13,3,3)});
  const cars=[['car1','#d9dde2'],['car2','#2f6fd6'],['car3','#1d1a17'],['car4','#b8c4cc'],['car5','#d9473b'],['car6','#3fa66b']];
  for(const [k,col] of cars)canv(sc,k,48,20,c=>{const d=shade(col,-.3);c.fillStyle=col;c.fillRect(1,7,46,9);c.fillRect(10,1,26,7);c.fillStyle=d;c.fillRect(1,15,46,1);c.fillStyle='#9fc6e8';c.fillRect(12,2,10,5);c.fillRect(24,2,10,5);c.fillStyle=d;c.fillRect(22,2,2,5);c.fillStyle='#ffe066';c.fillRect(44,8,3,2);c.fillStyle='#e33';c.fillRect(1,8,2,2);c.fillStyle='#1d1a17';for(const x of[8,34]){c.fillRect(x,14,7,6)}c.fillStyle='#888';c.fillRect(10,16,3,2);c.fillRect(36,16,3,2);c.fillStyle='#fff';c.fillRect(1,6,46,1);c.fillRect(10,0,26,1)});
  canv(sc,'bus',100,30,c=>{c.fillStyle='#e8c94a';c.fillRect(0,2,100,22);c.fillStyle='#fff';c.fillRect(0,0,100,2);c.fillStyle='#2b3a55';for(let x=6;x<92;x+=14)c.fillRect(x,6,10,8);c.fillStyle='#1d1a17';c.fillRect(0,22,100,2);for(const x of[14,78]){c.fillRect(x,22,10,8)}mt(c,'LINIE 2',62,17,'#1d1a17')});
  canv(sc,'kiste',16,12,c=>{c.fillStyle='#b9824a';c.fillRect(0,4,16,8);c.fillStyle='#8a5a2b';c.fillRect(0,7,16,1);c.fillRect(0,11,16,1);const fr=['#f28c28','#e33','#8cc152','#f6bb42'];for(let x=1;x<15;x+=3){c.fillStyle=fr[(x*7)%4];c.fillRect(x,1,3,3)}});
  canv(sc,'ofen',18,28,c=>{c.fillStyle='#2a2a2e';c.fillRect(7,0,4,8);c.fillRect(1,8,16,18);c.fillStyle='#444';c.fillRect(1,8,16,2);c.fillStyle='#f28c28';c.fillRect(4,13,10,8);c.fillStyle='#ffd23f';c.fillRect(6,16,6,4);c.fillStyle='#1d1a17';c.fillRect(2,26,3,2);c.fillRect(13,26,3,2);c.fillStyle='#fff';c.fillRect(1,7,16,1)});
  canv(sc,'palette',32,16,c=>{c.fillStyle='#d9b98a';c.fillRect(1,0,30,12);c.strokeStyle='#a5824f';c.fillStyle='#a5824f';c.fillRect(1,5,30,1);c.fillRect(16,0,1,12);c.fillStyle='#c79a5b';c.fillRect(0,12,32,4);c.fillStyle='#8a6232';c.fillRect(3,13,5,3);c.fillRect(14,13,5,3);c.fillRect(25,13,5,3);c.fillStyle='#e33';c.fillRect(6,2,8,3);c.fillStyle='#fff';c.fillRect(8,3,4,1)});
  canv(sc,'pave',32,32,c=>{c.fillStyle='#a7a29c';c.fillRect(0,0,32,14);c.fillStyle='#8f8a84';for(let x=0;x<32;x+=8)c.fillRect(x,2,1,12);c.fillRect(0,8,32,1);c.fillStyle='#fff';c.fillRect(0,0,32,2);c.fillStyle='#e8eef6';c.fillRect(3,2,6,1);c.fillRect(20,2,5,1);c.fillStyle='#6e6a66';c.fillRect(0,14,32,3);c.fillStyle='#3a3a42';c.fillRect(0,17,32,15);c.fillStyle='#4a4a52';c.fillRect(5,22,3,1);c.fillRect(22,27,4,1);c.fillStyle='#c9ced4';c.fillRect(0,17,32,1);c.fillStyle='#f4f1e8';c.fillRect(8,26,12,2)});
  canv(sc,'ice',32,4,c=>{c.fillStyle='#bfe8ff';c.fillRect(0,0,32,3);c.fillStyle='#fff';c.fillRect(3,0,5,1);c.fillRect(18,1,7,1)});
  canv(sc,'sky',GW,GH,c=>{const b=['#1f2a4a','#2a3a64','#3c4f80','#5a6a98','#8a7fa8','#c9a0b8','#f0c0b0'];b.forEach((col,i)=>{c.fillStyle=col;c.fillRect(0,i*24,GW,25)});c.fillStyle=b[6];c.fillRect(0,168,GW,48);const r=rng(5);c.fillStyle='#fff';for(let i=0;i<30;i++)c.fillRect(Math.floor(r()*GW),Math.floor(r()*80),1,1)});
  canv(sc,'far',GW,120,c=>{const r=rng(9);c.fillStyle='#3a4466';let x=0;while(x<GW){const w=20+Math.floor(r()*30),h=30+Math.floor(r()*60);c.fillRect(x,120-h,w,h);c.fillStyle='#e8eef6';c.fillRect(x,120-h,w,2);c.fillStyle='#3a4466';if(r()<.2){c.fillRect(x+w/2-3,120-h-22,6,22);c.fillRect(x+w/2-1,120-h-30,2,8)}x+=w}c.fillStyle='#ffe9a0';for(let i=0;i<40;i++)c.fillRect(Math.floor(r()*GW),60+Math.floor(r()*55),2,2)});
  // Fassaden der Wilhelmstrasse
  const COLS=['#e9d9a6','#efe9dc','#c98a8a','#b9603f','#d8c9a8','#a8b3a0','#e6d07a','#c4a88f','#b8b4ae'];
  STREET.forEach((b,i)=>{if(b.t!=='house')return;const col=b.col||COLS[i%COLS.length],r=rng(i*31+7),lt=shade(col,.25),dk=shade(col,-.25),h=b.h||150,w=b.w||96;
    canv(sc,'f'+i,w,h,c=>{
      c.fillStyle=col;c.fillRect(0,14,w,h-14);
      c.fillStyle='#4a4453';c.fillRect(0,6,w,10);c.fillStyle='#f4f8ff';c.fillRect(0,4,w,3);
      c.fillStyle='#7a4a3a';c.fillRect(Math.floor(w*.7),0,8,8);c.fillStyle='#fff';c.fillRect(Math.floor(w*.7)-1,0,10,2);
      c.fillStyle=lt;c.fillRect(0,16,w,3);c.fillStyle=dk;c.fillRect(0,19,w,1);
      const shopH=40,fl=b.floors||3,fh=Math.floor((h-20-shopH)/fl);
      for(let f=0;f<fl;f++){const y0=20+f*fh;for(let k=0;k<3;k++){const wx=10+k*30,ww=12,wh=fh-14,wy=y0+7;
        c.fillStyle=lt;c.fillRect(wx-1,wy-2,ww+2,wh+4);if(f===0&&b.orn){c.fillRect(wx-2,wy-5,ww+4,2);c.fillRect(wx+3,wy-7,ww-6,2)}
        c.fillStyle=r()<.3?'#ffd77a':'#2b3a55';c.fillRect(wx,wy,ww,wh);
        if(b.arch){c.fillStyle=lt;c.fillRect(wx,wy,3,1);c.fillRect(wx+ww-3,wy,3,1);c.fillRect(wx,wy+1,1,1);c.fillRect(wx+ww-1,wy+1,1,1)}
        c.fillStyle=lt;c.fillRect(wx+6,wy,1,wh);c.fillRect(wx,wy+Math.floor(wh/3),ww,1);c.fillStyle=dk;c.fillRect(wx-2,wy+wh+2,ww+4,1)}
        c.fillStyle=dk;c.fillRect(0,y0+fh-2,w,1)}
      for(let s=0;s<12;s++){c.fillStyle='rgba(40,30,30,0.16)';c.fillRect(Math.floor(r()*w),20+Math.floor(r()*(h-70)),1+Math.floor(r()*3),3+Math.floor(r()*14))}
      for(let s=0;s<(b.decay||0);s++){const px=Math.floor(r()*(w-16)),py=24+Math.floor(r()*(h-90));c.fillStyle='#9a4a3a';c.fillRect(px,py,13,8);c.fillStyle='#6e3226';for(let yy=0;yy<8;yy+=3){c.fillRect(px,py+yy,13,1);for(let xx=(yy%2)*3;xx<13;xx+=6)c.fillRect(px+xx,py+yy,1,3)}}
      const sy=h-shopH;c.fillStyle=dk;c.fillRect(0,sy,w,shopH);
      if(b.sign){c.fillStyle=b.board||'#1d1a17';c.fillRect(3,sy+2,w-6,9);mt(c,b.sign,Math.floor((w-mw(b.sign))/2),sy+4,b.ink||'#fff');
        c.fillStyle='#24344d';c.fillRect(5,sy+14,w-32,shopH-16);c.fillStyle='#3d5578';c.fillRect(7,sy+16,2,shopH-22);c.fillRect(11,sy+16,1,shopH-24);
        if(b.deco)b.deco(c,5,sy+14,w-32,shopH-16);
        c.fillStyle='#3a2a20';c.fillRect(w-23,sy+14,14,shopH-14);c.fillStyle='#9fc6e8';c.fillRect(w-21,sy+16,10,10);c.fillStyle='#ffd23f';c.fillRect(w-12,sy+28,2,2);
        if(b.awn){for(let x=3;x<w-3;x+=4){c.fillStyle=(x>>2)%2?b.awn:'#f4f4f4';c.fillRect(x,sy+11,4,4)}c.fillStyle='#fff';c.fillRect(3,sy+11,w-6,1)}}
      else{c.fillStyle=lt;c.fillRect(w/2-9,sy+4,18,shopH-4);c.fillStyle='#3a2a20';c.fillRect(w/2-7,sy+8,14,shopH-8);c.fillStyle='#9fc6e8';c.fillRect(w/2-5,sy+10,10,5);for(const wx of[8,w-22]){c.fillStyle='#2b3a55';c.fillRect(wx,sy+10,14,14);c.fillStyle=lt;c.fillRect(wx+7,sy+10,1,14)}}
      c.fillStyle='#fff';c.fillRect(0,h-1,w,1);
    })});
  // Eisenbahnunterfuehrung
  canv(sc,'tunnel',96,GROUND,c=>{c.fillStyle='#14161c';c.fillRect(0,0,96,GROUND);c.fillStyle='#2a2e36';c.fillRect(0,0,96,30);c.fillStyle='#3a3f48';for(let x=0;x<96;x+=12)c.fillRect(x,0,3,30);c.fillStyle='#4a505a';c.fillRect(0,28,96,3);
    c.fillStyle='#fff6c8';c.fillRect(40,34,16,3);c.fillStyle='rgba(255,240,180,0.10)';c.beginPath();c.moveTo(36,37);c.lineTo(60,37);c.lineTo(80,GROUND);c.lineTo(16,GROUND);c.fill();
    c.fillStyle='#e0601f';c.fillRect(0,96,10,GROUND-96);c.fillStyle='#b84a14';c.fillRect(8,96,2,GROUND-96);
    c.fillStyle='#e8e2d6';c.fillRect(10,100,86,GROUND-100);const r=rng(3),mc=['#f28c28','#3fa66b','#2f6fd6','#d9473b','#ffd23f','#8a4fbf','#2bb3a3'];
    for(let k=0;k<3;k++){const x0=14+k*28;c.fillStyle='#d8c9a8';c.fillRect(x0,106,24,50);for(let i=0;i<10;i++){c.fillStyle=mc[Math.floor(r()*mc.length)];c.fillRect(x0+2+Math.floor(r()*18),108+Math.floor(r()*42),3+Math.floor(r()*5),3+Math.floor(r()*6))}c.fillStyle='#9a8a70';c.fillRect(x0,156,24,1)}
    c.fillStyle='#c9c2b4';c.fillRect(10,GROUND-10,86,10)});
  canv(sc,'tunnelfront',140,46,c=>{c.fillStyle='#2a2e36';c.fillRect(0,10,140,36);c.fillStyle='#3a3f48';for(let x=0;x<140;x+=10)c.fillRect(x,10,2,36);c.fillStyle='#4a505a';c.fillRect(0,40,140,6);c.fillStyle='#5a6070';c.fillRect(0,10,140,3);
    for(let x=20;x<60;x+=8){c.fillStyle=(x/8)%2?'#d9473b':'#fff';c.fillRect(x,30,8,6)}for(let x=84;x<124;x+=8){c.fillStyle=(x/8)%2?'#d9473b':'#fff';c.fillRect(x,30,8,6)}
    c.fillStyle='#fff';c.beginPath();c.arc(70,20,9,0,7);c.fill();c.fillStyle='#d9473b';c.beginPath();c.arc(70,20,9,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(70,20,7,0,7);c.fill();mt(c,'3.5M',63,18,'#1d1a17');c.fillStyle='#e8eef6';c.fillRect(0,8,140,3)});
  // Ampel, Laterne, Baum, Bushalte
  canv(sc,'ampel',10,70,c=>{c.fillStyle='#3a3f48';c.fillRect(4,10,2,60);c.fillStyle='#1d1a17';c.fillRect(1,0,8,22);c.fillStyle='#e33';c.fillRect(3,2,4,4);c.fillStyle='#553';c.fillRect(3,8,4,4);c.fillStyle='#353';c.fillRect(3,14,4,4);c.fillStyle='#fff';c.fillRect(1,0,8,1)});
  canv(sc,'baum',44,90,c=>{c.fillStyle='#5a4030';c.fillRect(20,30,4,60);c.fillRect(12,40,10,2);c.fillRect(24,34,12,2);c.fillRect(10,26,2,16);c.fillRect(34,22,2,14);c.fillRect(16,14,2,18);c.fillRect(28,10,2,24);c.fillStyle='#fff';c.fillRect(12,39,8,1);c.fillRect(24,33,10,1);c.fillRect(9,25,3,1);c.fillRect(33,21,3,1)});
  canv(sc,'bushalt',64,56,c=>{c.fillStyle='#3a3f48';c.fillRect(0,8,64,4);c.fillStyle='#fff';c.fillRect(0,6,64,2);c.fillStyle='rgba(180,220,255,0.35)';c.fillRect(2,12,44,40);c.fillStyle='#3a3f48';c.fillRect(2,12,1,44);c.fillRect(45,12,1,44);c.fillRect(2,40,44,1);c.fillStyle='#2a2a2e';c.fillRect(56,10,2,46);c.fillStyle='#ffd23f';c.beginPath();c.arc(57,8,7,0,7);c.fill();c.fillStyle='#1f8a4a';c.fillRect(54,4,1,8);c.fillRect(59,4,1,8);c.fillRect(54,7,6,2)});
  canv(sc,'flags',96,20,c=>{c.fillStyle='#555';c.fillRect(0,0,96,1);const cs=['#e33','#ffd23f','#2f6fd6','#3fa66b'];for(let x=2;x<92;x+=8){c.fillStyle=cs[(x/8|0)%4];c.beginPath();c.moveTo(x,1);c.lineTo(x+6,1);c.lineTo(x+3,8);c.fill()}});
  // Lidl
  canv(sc,'lidl',250,110,c=>{c.fillStyle='#c9ced4';c.fillRect(30,40,220,70);for(let y=40;y<64;y+=3){c.fillStyle='#b0b6be';c.fillRect(30,y,220,1)}c.fillStyle='#e8eef6';c.fillRect(30,38,220,3);c.fillStyle='#8a929c';c.fillRect(30,64,220,3);
    c.fillStyle='#2b3a4d';c.fillRect(44,67,160,43);c.fillStyle='#4a5f78';for(let x=44;x<204;x+=16)c.fillRect(x,67,1,43);c.fillStyle='#9fc6e8';c.fillRect(96,74,30,36);c.fillStyle='#4a5f78';c.fillRect(111,74,1,36);
    c.fillStyle='#5a5f66';c.fillRect(0,0,30,110);c.fillRect(0,0,160,14);c.fillRect(146,0,14,110);c.fillStyle='#6e737a';c.fillRect(0,0,160,2);c.fillStyle='#fff';c.fillRect(0,0,160,2);
    c.fillStyle='#fff';c.fillRect(1,16,34,14);mt(c,'LIDL',3,18,'#1f3a8a',2);
    c.fillStyle='#1d1a17';c.fillRect(168,70,70,12);mt(c,'BACKTHEKE',170,73,'#ffd23f');c.fillStyle='#ffe9c4';c.fillRect(170,84,66,18);for(let k=0;k<6;k++){c.fillStyle=k%2?'#d99a4e':'#c47f35';c.fillRect(173+k*11,90,8,5)}
    c.fillStyle='#8a96a3';for(let k=0;k<5;k++)c.fillRect(208+k*7,98,6,12)});
  canv(sc,'busch',48,14,c=>{c.fillStyle='#6e6a66';c.fillRect(0,10,48,4);const r=rng(4);for(let i=0;i<60;i++){c.fillStyle=r()<.5?'#3f7a3a':'#4f9a4a';c.fillRect(2+Math.floor(r()*42),2+Math.floor(r()*8),3,3)}c.fillStyle='#fff';for(let i=0;i<10;i++)c.fillRect(2+Math.floor(r()*42),2+Math.floor(r()*3),3,1)});
  // Werbeplakate: Geflügelrolle und Energy Drink im Angebot (ohne Logo, nur Schrift)
  const ad=(key,img,l1,l2,price,bg)=>canv(sc,key,56,40,c=>{c.imageSmoothingEnabled=false;c.fillStyle='#1d1a17';c.fillRect(0,0,56,40);c.fillStyle=bg;c.fillRect(1,1,54,38);
    c.fillStyle='#d9473b';c.fillRect(1,1,54,8);mt(c,'ANGEBOT!',12,2,'#ffd23f');
    const im=sc.textures.get(img).getSourceImage();c.drawImage(im,4,12,im.width*2,im.height*2);
    mt(c,l1,img==='roll'?4:20,img==='roll'?28:13,'#1d1a17');if(l2)mt(c,l2,img==='roll'?4:20,img==='roll'?34:19,'#1d1a17');
    c.fillStyle='#ffd23f';c.beginPath();c.arc(44,img==='roll'?18:30,9,0,7);c.fill();mt(c,price,36,img==='roll'?16:28,'#d9473b')});
  ad('ad_roll','roll','GEFLÜGELROLLE','','1,99','#fffbe8');
  ad('ad_drink','drink','ENERGY','DRINK','0,99','#e8f6ff');
  makeTexturesFenster(sc);
  makeTexturesBaustelle(sc);
  // Sparkasse
  canv(sc,'spk',170,140,c=>{c.fillStyle='#9a4a3a';c.fillRect(0,40,170,100);c.fillStyle='#7e3a2e';for(let y=42;y<140;y+=3){c.fillRect(0,y,170,1);for(let x=(y%2)*4;x<170;x+=8)c.fillRect(x,y-2,1,2)}
    c.fillStyle='#3a3f48';c.beginPath();c.moveTo(0,44);c.lineTo(22,8);c.lineTo(148,8);c.lineTo(170,44);c.fill();c.fillStyle='#a0503a';c.fillRect(40,10,90,30);c.fillStyle='#3a3f48';c.fillRect(64,12,40,22);c.fillStyle='#fff';c.fillRect(20,6,130,3);c.fillRect(0,42,170,2);
    for(const x of[70,84]){c.fillStyle='#9fc6e8';c.fillRect(x,18,10,12)}
    for(let k=0;k<6;k++){c.fillStyle='#eaeaea';c.fillRect(8+k*27,54,16,18);c.fillStyle='#2b3a55';c.fillRect(10+k*27,56,12,14);c.fillStyle='#eaeaea';c.fillRect(16+k*27,56,1,14)}
    c.fillStyle='#3a3f48';c.fillRect(0,82,170,10);c.fillStyle='#e8231e';c.fillRect(56,83,58,8);mt(c,'SPARKASSE',58,85,'#fff');c.fillStyle='#e8231e';c.fillRect(4,83,30,8);c.fillRect(136,83,30,8);
    c.fillStyle='#2b3a55';c.fillRect(6,98,40,38);c.fillRect(124,98,40,38);c.fillStyle='#ffd23f';c.fillRect(56,100,18,24);c.fillStyle='#3a3f48';c.fillRect(78,96,24,44);c.fillStyle='#9fc6e8';c.fillRect(80,98,9,38);c.fillRect(91,98,9,38)});
  canv(sc,'schild',30,40,c=>{c.fillStyle='#555';c.fillRect(14,10,2,30);c.fillStyle='#fff';c.fillRect(0,0,30,11);c.fillStyle='#1d1a17';c.fillRect(0,0,30,1);c.fillRect(0,10,30,1);c.fillRect(0,0,1,11);c.fillRect(29,0,1,11);mt(c,'SCHULE',3,2,'#1d1a17');mt(c,'>',24,2,'#d9473b')});
  // Schule
  canv(sc,'schule',400,176,c=>{
    const brick=(x,y,w,h)=>{c.fillStyle='#a8452f';c.fillRect(x,y,w,h);c.fillStyle='#8c3826';for(let yy=y+2;yy<y+h;yy+=3){c.fillRect(x,yy,w,1);for(let xx=x+((yy/3|0)%2)*3;xx<x+w;xx+=6)c.fillRect(xx,yy-2,1,2)}};
    const zinc=(x,y,w,h)=>{c.fillStyle='#9aa3ad';c.fillRect(x,y,w,h);c.fillStyle='#b9c0c8';for(let xx=x;xx<x+w;xx+=5)c.fillRect(xx,y,1,h);c.fillStyle='#f4f8ff';c.fillRect(x,y-2,w,3);c.fillStyle='#6e7780';c.fillRect(x,y+h,w,1)};
    const pebble=(x,y,w,h)=>{c.fillStyle='#8a7c6c';c.fillRect(x,y,w,h);const r=rng(x+y);for(let i=0;i<w*h/6;i++){c.fillStyle=r()<.5?'#6e6254':'#a39684';c.fillRect(x+Math.floor(r()*w),y+Math.floor(r()*h),1,1)}};
    const ribbon=(x,y,w,h)=>{c.fillStyle='#f4f4f4';c.fillRect(x,y,w,h);for(let xx=x+2;xx<x+w-8;xx+=12){c.fillStyle='#2b3a55';c.fillRect(xx,y+2,9,h-4);c.fillStyle='#f4f4f4';c.fillRect(xx,y+Math.floor(h/3),9,1)}};
    // langer Fluegel mit Fensterbaendern und Waschbeton
    zinc(0,60,176,8);pebble(0,69,176,107);ribbon(0,72,176,24);ribbon(0,112,176,24);c.fillStyle='#c9ced4';c.fillRect(150,69,2,107);
    // Backstein-Giebel mit Schriftzug
    zinc(168,44,84,8);brick(170,53,80,123);c.fillStyle='#f4f4f4';c.fillRect(176,60,18,22);c.fillStyle='#2b3a55';c.fillRect(178,62,14,18);c.fillStyle='#f4f4f4';c.fillRect(184,62,1,18);
    c.fillStyle='#c9ced4';c.fillRect(240,53,2,123);
    mt(c,'FRIEDRICH-',193,96,'#e8ecef');mt(c,'EBERT-',201,103,'#e8ecef');mt(c,'REALSCHULE',191,110,'#e8ecef');c.fillStyle='#e33';c.fillRect(232,128,3,3);
    // hoher Backsteinbau hinter dem Eingang
    zinc(250,18,150,8);brick(252,27,148,149);c.fillStyle='#f4f4f4';c.fillRect(356,46,16,18);c.fillStyle='#2b3a55';c.fillRect(358,48,12,14);
    // Vordach und Eingangsportal
    c.fillStyle='#8a929c';c.fillRect(248,96,152,12);c.fillStyle='#a7aeb6';for(let xx=248;xx<400;xx+=8)c.fillRect(xx,96,1,12);c.fillStyle='#f4f8ff';c.fillRect(248,94,152,3);
    c.fillStyle='#7e868f';c.fillRect(256,108,144,6);c.fillRect(256,108,8,68);c.fillRect(366,108,10,68);
    c.fillStyle='#1d2430';c.fillRect(264,114,102,62);
    c.fillStyle='#f4f4f4';c.fillRect(376,114,24,62);c.fillStyle='#bfdcef';c.fillRect(379,117,18,30);c.fillRect(379,150,18,24);c.fillStyle='#fffbe0';c.fillRect(368,124,4,4);
    c.fillStyle='#ffd23f';c.fillRect(268,130,10,6);
    c.fillStyle='#5aa04a';c.fillRect(0,172,252,4);
  });
}

// Strasse: Gebaeude von links nach rechts
const K1_START=360;   // 07:56 Uhr: knapp, damit sich die Uhren lohnen
function restT(g){const r=Math.round(600-g);if(r<=0)return 'Oh nein, schon '+fmt(g).slice(0,5)+'. Ich bin eh schon zu spät …';if(r<60)return 'Oh, ich habe noch '+r+' Sekunden.';const m=Math.floor(r/60);return 'Oh, ich habe noch '+(m===1?'eine Minute':m+' Minuten')+'.'}
const STREET=[
 {t:'tunnel',x:0,n:5},
 {t:'house',x:480,col:'#efe9dc',sign:'KIOSK',board:'#2f6fd6'},
 {t:'house',x:576,col:'#c98a8a',decay:3,arch:1},
 {t:'house',x:672,col:'#e9d9a6',sign:'DÖNER KEBAB',board:'#d9473b',awn:'#d9473b',deco:(c,x,y,w,h)=>{c.fillStyle='#8a4a2a';c.fillRect(x+8,y+4,6,h-6);c.fillStyle='#c47f35';c.fillRect(x+9,y+5,4,h-8)}},
 {t:'house',x:768,col:'#b9603f',orn:1,decay:2},
 {t:'house',x:864,col:'#efe9dc',sign:'HANDY & MEDIA',board:'#1f5aa6'},
 {t:'house',x:960,col:'#d8c9a8',sign:'ZU VERMIETEN',board:'#fff',ink:'#d9473b',decay:5},
 {t:'house',x:1056,col:'#e6d07a',sign:'OBST & GEMÜSE',board:'#3fa66b',awn:'#3fa66b'},
 {t:'house',x:1152,col:'#a8b3a0',arch:1,orn:1},
 {t:'house',x:1248,col:'#efe9dc',sign:'AN- & VERKAUF',board:'#d9473b'},
 {t:'house',x:1344,col:'#c4a88f',decay:3},
 {t:'house',x:1440,col:'#e9d9a6',sign:'OPTIK',board:'#1d1a17',deco:(c,x,y)=>{c.fillStyle='#ffd23f';c.fillRect(x+10,y+10,6,4);c.fillRect(x+19,y+10,6,4);c.fillRect(x+16,y+11,3,1)}},
 {t:'house',x:1536,col:'#c98a8a',arch:1},
 {t:'house',x:1632,col:'#efe9dc',sign:'DÖNER & PIZZA',board:'#d9473b',awn:'#ffd23f'},
 {t:'house',x:1728,col:'#b8b4ae',decay:4},
 {t:'house',x:1824,col:'#d8c9a8',sign:'KAMINE & ÖFEN',board:'#1d1a17',ink:'#f28c28',deco:(c,x,y,w,h)=>{c.fillStyle='#f28c28';c.fillRect(x+6,y+10,6,6);c.fillRect(x+20,y+10,6,6)}},
 {t:'house',x:1920,col:'#e6d07a',orn:1},
 {t:'house',x:2016,col:'#efe9dc',sign:'FRISEUR',board:'#8a4fbf'},
 {t:'house',x:2112,col:'#b9603f',decay:2},
 {t:'house',x:2208,col:'#efe9dc',sign:'AUTOHANDEL',board:'#2f6fd6',h:120,floors:2},
 {t:'lot',x:2304,w:480},
 {t:'house',x:2784,col:'#c98a8a',arch:1},
 {t:'house',x:2880,col:'#e9d9a6',sign:'DÖNER KEBAB',board:'#d9473b',awn:'#d9473b'},
 {t:'house',x:2976,col:'#a8b3a0',decay:3},
 {t:'house',x:3072,col:'#efe9dc',sign:'KIOSK',board:'#3fa66b'},
 {t:'house',x:3168,col:'#c98a8a',decay:2},
 {t:'house',x:3264,col:'#efe9dc',sign:'HANDY & MEDIA',board:'#1f5aa6'},
 {t:'house',x:3360,col:'#b8b4ae',arch:1},
 {t:'house',x:3456,col:'#e9d9a6',sign:'AN- & VERKAUF',board:'#d9473b'},
 {t:'house',x:3552,col:'#a8b3a0',decay:3},
 {t:'house',x:3600,col:'#d8c9a8',orn:1},
 {t:'house',x:3696,col:'#e6d07a',sign:'OBST & GEMÜSE',board:'#3fa66b',awn:'#f28c28'},
 {t:'house',x:3792,col:'#c4a88f',decay:4},
 {t:'house',x:3888,col:'#efe9dc',sign:'IMBISS',board:'#d9473b'},
 {t:'house',x:3984,col:'#b8b4ae',decay:6},
 {t:'house',x:4080,col:'#c98a8a',arch:1},
 {t:'house',x:4176,col:'#d8c9a8',decay:5,scaff:1},
 {t:'house',x:4272,col:'#b9603f',decay:5,scaff:1},
 {t:'house',x:4368,col:'#efe9dc',sign:'ZU VERMIETEN',board:'#fff',ink:'#d9473b',decay:3},
 {t:'house',x:4464,col:'#e9d9a6',sign:'DÖNER KEBAB',board:'#d9473b',awn:'#d9473b'},
 {t:'house',x:4560,col:'#a8b3a0',orn:1},
 {t:'house',x:4656,col:'#efe9dc',sign:'OPTIK',board:'#1d1a17'},
 {t:'house',x:4752,col:'#c4a88f',decay:2},
 {t:'spk',x:4880},
 {t:'lidl',x:5060},
];
const GAPS=[[1608,1640],[2830,2900],[4280,4380],[4568,4644]];
const ICE=[[1960,2120],[4680,4900]];

class Level extends Phaser.Scene{
  constructor(){super('level')}
  create(){
    const S=this;S.gsec=K1_START;S.hp=3;S.lostHp=0;S.hasRoll=false;S.clocks=0;S.thrown=0;S.energy=0;S.riding=false;S.battery=0;S.inv=0;S.cd=0;S.coyote=0;S.jbuf=0;S.face=1;S.cp=40;S.dialog=null;S.paused=false;S.boss=null;S.arena=false;S.done=false;S.runT=0;S.prevJump=false;S.prevThrow=false;S.breath=0;S.dbox=null;S.spkTalk=false;S.kasseDone=false;S.kasseHint=false;S.bonus=0;S.secretFound=false;S.typeEv=null;S.bubEv=null;S.atkN=0;S.bossOn=false;window.__zsPaused=false;
    S.add.image(0,0,'sky').setOrigin(0).setScrollFactor(0);
    S.far=S.add.tileSprite(0,96,GW,120,'far').setOrigin(0).setScrollFactor(0);
    S.solids=S.physics.add.staticGroup();S.oneway=S.physics.add.staticGroup();
    const solidRect=(x,y,w,h)=>{const r=S.add.rectangle(x+w/2,y+h/2,w,h);r.setVisible(false);S.solids.add(r);return r};
    const oneRect=(x,y,w)=>{const r=S.add.rectangle(x+w/2,y+2,w,4);r.setVisible(false);S.oneway.add(r);r.body.checkCollision.down=false;r.body.checkCollision.left=false;r.body.checkCollision.right=false;return r};
    // Gebaeude
    STREET.forEach((b,i)=>{
      if(b.t==='house'){S.add.image(b.x,GROUND,'f'+i).setOrigin(0,1);
        if(b.scaff){const g=S.add.graphics();g.fillStyle(0x8a96a3);for(let x=b.x+4;x<b.x+96;x+=30)g.fillRect(x,GROUND-120,2,120);for(const y of[GROUND-44,GROUND-84])g.fillRect(b.x,y,96,2);g.fillStyle(0xb9824a);for(const y of[GROUND-46,GROUND-86])g.fillRect(b.x,y,96,3)}}
      if(b.t==='tunnel'){for(let k=0;k<b.n;k++)S.add.image(b.x+k*96,0,'tunnel').setOrigin(0);}
      if(b.t==='lot'){S.add.image(b.x+40,GROUND-46,'flags').setOrigin(0);S.add.image(b.x+200,GROUND-46,'flags').setOrigin(0);const g=S.add.graphics();g.fillStyle(0x555555);for(const x of[b.x+38,b.x+136,b.x+198,b.x+296])g.fillRect(x,GROUND-50,2,50);g.fillStyle(0x8a96a3);g.fillRect(b.x,GROUND-12,b.w,1);for(let x=b.x;x<b.x+b.w;x+=6)g.fillRect(x,GROUND-12,1,12)}
      if(b.t==='lidl')S.add.image(b.x,GROUND,'lidl').setOrigin(0,1);
      if(b.t==='spk'){S.add.image(b.x,GROUND,'spk').setOrigin(0,1)}
    });
    S.add.image(5390,GROUND,'schule').setOrigin(0,1);[5560,5600].forEach(x=>S.add.image(x,GROUND,'busch').setOrigin(0,1).setScale(1.3,2).setDepth(3));
    // Deko vorne
    [600,1000,1400,2200,3000,4000,4520].forEach(x=>S.add.image(x,GROUND,'ampel').setOrigin(.5,1));
    [760,1180,2650,3150,4100].forEach(x=>S.add.image(x,GROUND,'baum').setOrigin(.5,1));
    S.add.image(1330,GROUND,'bushalt').setOrigin(0,1);oneRect(1330,GROUND-50,48);
    S.add.image(5330,GROUND,'busch').setOrigin(0,1);
    S.add.image(4812,GROUND,'bushalt').setOrigin(0,1);S.add.image(5352,GROUND,'schild').setOrigin(0,1);
    // Bewohner in den Fenstern (erscheinen, wenn man vorbeikommt)
    S.makeResidents();
    // Baustelle mit Rohrbruch
    S.makeBaustelle();
    // Boden mit Luecken
    let x0=0;const segs=[];for(const [a,b] of GAPS){segs.push([x0,a]);x0=b}segs.push([x0,WORLD]);
    for(const [a,b] of segs){S.add.tileSprite(a,GROUND,b-a,32,'pave').setOrigin(0);solidRect(a,GROUND,b-a,40)}
    const g=S.add.graphics();for(const [a,b] of GAPS){g.fillStyle(0x0d0b09);g.fillRect(a,GROUND,b-a,40);for(const xx of[a-4,b-4]){for(let y=GROUND-26;y<GROUND;y+=6){g.fillStyle(((y/6)|0)%2?0xd9473b:0xffffff);g.fillRect(xx,y,8,6)}}}
    for(const [a,b] of ICE)S.add.tileSprite(a,GROUND-1,b-a,4,'ice').setOrigin(0);
    // Geruest ueber Baugrube
    oneRect(4240,GROUND-44,200);oneRect(4210,GROUND-84,150);
    // Hindernisse und Plattformen
    const solidImg=(x,key)=>{const im=S.add.image(x,GROUND,key).setOrigin(0,1);solidRect(x+2,GROUND-im.height+2,im.width-4,im.height-2);return im};
    const carKeys=['car1','car2','car3','car4','car5','car6'];
    [180,232,420,560,612,664,900,1100,1152,1460,1700].forEach((x,i)=>solidImg(x,carKeys[i%6]));
    solidImg(760,'bus');
    oneRect(708,GROUND-56,40);
    [2340,2400,2520,2600,2700].forEach((x,i)=>{solidImg(x,carKeys[(i+2)%6]);const tg=S.add.text(x+24,GROUND-26,['2.990€','3.490€','1.990€','4.290€','2.490€'][i],{fontFamily:F,fontSize:'5px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:1,y:1}}).setOrigin(.5,1)});
    [1832,1880].forEach(x=>solidImg(x,'ofen'));
    solidImg(1120+0,'kiste');
    [1062,1078].forEach(x=>solidImg(x,'kiste'));
    S.add.image(1070,GROUND-12,'kiste').setOrigin(0,1);solidRect(1072,GROUND-22,12,10);
    // Lidl-Bereich: Paletten-Treppe zur Gefluegelrolle
    solidImg(5194,'palette');S.add.image(5226,GROUND,'palette').setOrigin(0,1);S.add.image(5226,GROUND-16,'palette').setOrigin(0,1);solidRect(5228,GROUND-30,28,30);
    oneRect(5262,GROUND-62,40);
    {const bg=S.add.graphics().setDepth(2);for(const [bx,by,bw] of [[1904,GROUND-62,40],[1846,GROUND-100,46]]){bg.fillStyle(0x3a3f48).fillRect(bx,by,bw,3);for(let xx=bx;xx<=bx+bw-2;xx+=4)bg.fillRect(xx,by-9,1,9);bg.fillRect(bx,by-10,bw,1);bg.fillStyle(0xffffff).fillRect(bx,by-11,bw,1);oneRect(bx,by,bw)}}
    [3380,3530].forEach((x,i)=>solidImg(x,carKeys[(i+3)%6]));solidImg(4000,'palette');
    // Items
    S.items=S.physics.add.staticGroup();
    const item=(x,y,key,type)=>{const it=S.items.create(x,y,key);it.type=type;S.tweens.add({targets:it,y:y-3,duration:600,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});return it};
    [[256,GROUND-40],[790,GROUND-48],[1200,GROUND-70],[1856,GROUND-50],[2470,GROUND-60],[3060,GROUND-60],[3404,GROUND-46],[4330,GROUND-104],[4800,GROUND-40]].forEach(([x,y])=>item(x,y,'clock','clock'));
    [[980,GROUND-30],[5150,GROUND-14]].forEach(([x,y])=>item(x,y,'drink','drink'));
    item(1870,GROUND-112,'scooter','scooter');
    [[2240,GROUND-50],[2560,GROUND-60],[2760,GROUND-40]].forEach(([x,y])=>item(x,y,'bat','bat'));
    item(5282,GROUND-76,'roll','roll');
    S.itemsCount=9;
    // Gegner
    S.enemies=S.physics.add.group();
    const pig=(x)=>{const e=S.enemies.create(x,GROUND-10,'pig1');e.kind='pig';e.setOrigin(.5,1);e.body.setSize(10,7).setOffset(1,1);e.dir=-1;e.tt=0;return e};
    [300,1240,1520,2050,3150,3900,4200,4720,5000].forEach(pig);
    const cart=(x)=>{const e=S.enemies.create(x,GROUND-10,'cart');e.kind='cart';e.body.setSize(20,15);e.dir=-1;e.active2=false;return e};
    [5330].forEach(cart);
    S.physics.add.collider(S.enemies,S.solids,null,e=>e.state!=='fly');S.pigs=0;
    // Spieler
    S.p=S.physics.add.sprite(40,GROUND-12,'p_idle').setOrigin(.5,1);S.p.body.setSize(8,19).setOffset(3,2);S.p.setDepth(10);S.p.setCollideWorldBounds(true);
    S.sc=S.add.image(0,0,'scooter').setOrigin(.5,1).setVisible(false).setDepth(9);
    S.physics.world.setBounds(0,-200,WORLD,GH+400);S.physics.world.setBoundsCollision(true,true,false,false);
    S.physics.add.collider(S.p,S.solids);S.physics.add.collider(S.p,S.oneway);
    S.physics.add.overlap(S.p,S.items,(p,it)=>S.collect(it));
    S.physics.add.overlap(S.p,S.enemies,(p,e)=>S.touchEnemy(e));
    // Wurfgeschosse
    S.planes=S.physics.add.group({allowGravity:false});
    S.physics.add.collider(S.planes,S.solids,pl=>S.poof(pl));
    S.physics.add.overlap(S.planes,S.enemies,(pl,e)=>{S.poof(pl);if(e.kind==='pig')S.scare(e);else{snd(200,.08,'square',.05);e.setVelocityX(60);}});
    // Boss-Geschosse
    S.shots=S.physics.add.group();
    S.physics.add.overlap(S.p,S.shots,(p,s)=>{S.hurt();if(s.kind!=='wave')s.destroy()});
    S.physics.add.collider(S.shots,S.solids,s=>{if(s.kind==='hand'){S.spark(s.x,s.y);s.destroy()}});
    // Unterfuehrung vorne
    S.add.image(0,0,'tunnelfront').setOrigin(0).setDepth(20).setScale(1);S.add.image(140,0,'tunnelfront').setOrigin(0).setDepth(20);S.add.image(280,0,'tunnelfront').setOrigin(0).setDepth(20);
    // Kamera
    const cam=S.cameras.main;cam.setBounds(0,0,ARENA-10,GH);cam.startFollow(S.p,true,.12,.12,0,20);cam.setDeadzone(40,60);cam.roundPixels=true;
    // Schnee
    S.snow=[];const sg=S.add.graphics().setScrollFactor(0).setDepth(30);S.snowG=sg;const r=rng(11);for(let i=0;i<70;i++)S.snow.push({x:r()*GW,y:r()*GH,v:12+r()*20,d:r()*6.28,s:r()<.2?2:1});
    S.puffs=S.add.group();
    S.makeHud();S.makeInput();
    S.startDialog([['', 'Montag, 7:56 Uhr. Minus 4 Grad.'],['', 'Wecker überhört. Schon wieder. Um 8:00 Uhr klingelt es.'],['DU','Okay: durch die Unterführung, über die Wilhelmstraße, an der Sparkasse vorbei, und dahinter ist schon die Schule.'],['DU','Vier Minuten. Das wird knapp!'],['','Jede Uhr unterwegs bringt dir 20 Sekunden zurück. Sammel sie ein!']],()=>play('street'));
    S.events.once('shutdown',()=>{clearInterval(songTimer);S.updHum(true)});
  }
  // ---------- HUD ----------
  makeHud(){
    const S=this,T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setScrollFactor(0).setDepth(50);
    S.hud=S.add.graphics().setScrollFactor(0).setDepth(49);
    S.hearts=[0,1,2].map(i=>S.add.image(8+i*10,8,'heart').setOrigin(0).setScrollFactor(0).setDepth(50));
    S.tTime=T(GW-8,6,fmt(K1_START),8).setOrigin(1,0);S.tBell=T(GW-8,17,'KLINGEL 08:00',5,'#ffd23f').setOrigin(1,0);
    S.iRoll=S.add.image(42,7,'roll').setOrigin(0).setScrollFactor(0).setDepth(50).setAlpha(.25);
    S.tBat=T(64,8,'',5,'#3fd16b');
    S.btnM=T(GW/2-14,5,'♪',8);S.btnP=T(GW/2+4,5,'II',8);
    S.tMsg=T(GW/2,62,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4);
    S.bossBar=S.add.graphics().setScrollFactor(0).setDepth(50);S.tBoss=T(GW/2,24,'',6).setOrigin(.5,0).setVisible(false);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(80);
  }
  msg(s,ms=1400){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  // ---------- Eingabe ----------
  makeInput(){
    const S=this;S.input.addPointer(3);
    S.keys=S.input.keyboard.addKeys('LEFT,RIGHT,UP,SPACE,X,Z,A,D,W,P,M,ENTER');
    S.touch=S.sys.game.device.input.touch;
    S.btns={l:{x:28,y:186,r:18,t:'◀'},r:{x:70,y:186,r:18,t:'▶'},a:{x:356,y:178,r:20,t:'A'},b:{x:310,y:192,r:16,t:'B'}};
    S.tg=S.add.graphics().setScrollFactor(0).setDepth(60);
    S.btnT={};for(const k in S.btns){const b=S.btns[k];S.btnT[k]=S.add.text(b.x,b.y,b.t,{fontFamily:F,fontSize:'8px',color:'#fff'}).setOrigin(.5).setScrollFactor(0).setDepth(61)}
    S.input.on('pointerdown',p=>{unlock();
      if(S.dialog){S.advance();return}
      if(S.paused){S.setPause(false);return}
      if(p.y<18&&Math.abs(p.x-(GW/2-10))<9){S.toggleMusic();return}
      if(p.y<18&&Math.abs(p.x+0-(GW/2+12))<9){S.setPause(true);return}
      S.touch=true});
    S.input.keyboard.on('keydown',e=>{if(S.dialog&&['Space','Enter','KeyX','ArrowUp'].includes(e.code)){S.advance()}else if(e.code==='KeyP'||e.code==='Escape')S.setPause(!S.paused);else if(e.code==='KeyM')S.toggleMusic()});
    if(!window.__zsVis){window.__zsVis=1;document.addEventListener('visibilitychange',()=>{const L=window.__zs&&window.__zs.scene.getScene('level');if(document.hidden&&L&&L.scene.isActive()&&!L.paused)L.setPause(true)})}
  }
  toggleMusic(){music=!music;this.btnM.setAlpha(music?1:.35)}
  setPause(v){this.paused=v;window.__zsPaused=v;this.pauseT.setVisible(v);if(v)this.physics.pause();else if(!this.dialog)this.physics.resume()}
  readInput(){
    const S=this,k=S.keys,st={l:k.LEFT.isDown||k.A.isDown,r:k.RIGHT.isDown||k.D.isDown,a:k.UP.isDown||k.SPACE.isDown||k.Z.isDown||k.W.isDown,b:k.X.isDown};
    if(S.touch){for(const p of S.input.manager.pointers){if(!p.isDown)continue;for(const id in S.btns){const b=S.btns[id];if(Math.hypot(p.x-b.x,p.y-b.y)<b.r+8)st[id]=true}}}
    S.tg.clear();if(S.touch&&!S.dialog){for(const id in S.btns){const b=S.btns[id];S.tg.fillStyle(0x1d1a17,st[id]?.75:.4).fillCircle(b.x,b.y,b.r);S.tg.lineStyle(2,0xffffff,st[id]?.9:.5).strokeCircle(b.x,b.y,b.r)}for(const id in S.btnT)S.btnT[id].setVisible(true)}else for(const id in S.btnT)S.btnT[id].setVisible(false);
    return st;
  }
  // ---------- Dialog ----------
  startDialog(lines,done){
    const S=this;S.physics.pause();S.dialog={lines,i:0,done};
    if(!S.dbox){S.dbox=S.add.graphics().setScrollFactor(0).setDepth(70);S.dname=S.add.text(18,140,'',{fontFamily:F,fontSize:'6px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:3,y:3}}).setScrollFactor(0).setDepth(71);S.dtext=S.add.text(18,154,'',{fontFamily:F,fontSize:'8px',color:'#fff',lineSpacing:6,wordWrap:{width:344}}).setScrollFactor(0).setDepth(71);S.dhint=S.add.text(GW-18,202,'▼',{fontFamily:F,fontSize:'6px',color:'#ffd23f'}).setOrigin(1,1).setScrollFactor(0).setDepth(71)}
    S.showLine();
  }
  showLine(){
    const S=this,[who,txt]=S.dialog.lines[S.dialog.i];S.dbox.clear().fillStyle(0x1d1a17,.94).fillRect(10,146,GW-20,62).lineStyle(2,0xffffff).strokeRect(10,146,GW-20,62);
    S.dname.setText(who).setVisible(!!who);S.dtext.setText('');S.dbox.setVisible(true);S.dtext.setVisible(true);S.dhint.setVisible(true);
    S.typing=true;let n=0;if(S.typeEv)S.typeEv.remove();
    S.typeEv=S.time.addEvent({delay:22,repeat:txt.length-1,callback:()=>{n++;S.dtext.setText(txt.slice(0,n));if(n%3===0)snd(who?700:500,.03,'square',.02);if(n>=txt.length)S.typing=false}});
  }
  advance(){
    const S=this,d=S.dialog;if(!d)return;
    if(S.typing){S.typeEv.remove();S.dtext.setText(d.lines[d.i][1]);S.typing=false;return}
    d.i++;if(d.i<d.lines.length){S.showLine();return}
    S.dialog=null;S.dbox.setVisible(false);S.dname.setVisible(false);S.dtext.setVisible(false);S.dhint.setVisible(false);if(!S.paused)S.physics.resume();if(d.done)d.done();
  }
  // ---------- Spielmechanik ----------
  collect(it){
    const S=this;if(!it.active)return;const t=it.type;
    if(t==='scooter'&&S.riding)return;
    it.destroy();
    if(t==='clock'){S.gsec=Math.max(0,S.gsec-20);S.clocks++;S.msg('-20 SEKUNDEN');snd(990,.08);snd(1320,.1,'square',.06,0,.08)}
    if(t==='drink'){S.energy=7;S.msg('ENERGY DRINK! TURBO!');snd(400,.3,'sawtooth',.06,600)}
    if(t==='roll'){S.hasRoll=true;S.hp=3;S.iRoll.setAlpha(1);S.msg('GEFLÜGELROLLE! NERVEN VOLL',1800);[523,659,784,1046].forEach((f,i)=>snd(f,.12,'square',.06,0,i*.09))}
    if(t==='bat'){if(S.riding){S.battery=Math.min(100,S.battery+40);S.msg('AKKU +40%')}else S.msg('AKKU? IRGENDWO STEHT DOCH EIN SCOOTER …',1800);snd(780,.15,'triangle',.08,400)}
    if(t==='scooter'){S.riding=true;S.battery=100;S.foundEgg=true;S.msg('EASTER EGG: E-SCOOTER!',2200);S.scooterSound()}
  }
  touchEnemy(e){
    const S=this,p=S.p;if(e.fled)return;
    if(p.body.velocity.y>40&&p.body.bottom<e.body.top+6){p.setVelocityY(-200);if(e.kind==='pig')S.scare(e);else{e.setVelocityX(0);e.stopped=true;snd(300,.06)}return}
    S.hurt();
  }
  scare(e,byPlayer=true){if(e.fled)return;e.fled=true;if(byPlayer){this.pigs++;const t=this.add.text(e.x,e.y-8,'GURR!',{fontFamily:F,fontSize:'5px',color:'#fff',stroke:'#1d1a17',strokeThickness:2}).setOrigin(.5).setDepth(15);this.tweens.add({targets:t,y:t.y-14,alpha:0,duration:700,onComplete:()=>t.destroy()});for(let i=0;i<4;i++){const f=this.add.rectangle(e.x,e.y,2,1,0xb5bac4).setDepth(14);this.tweens.add({targets:f,x:e.x+Phaser.Math.Between(-14,14),y:e.y+Phaser.Math.Between(4,18),alpha:0,duration:800,onComplete:()=>f.destroy()})}}e.body.enable=false;e.setTexture('pig2');snd(1200,.1,'square',.04,-600);this.tweens.add({targets:e,x:e.x-60,y:e.y-140,duration:1200,onComplete:()=>e.destroy()})}
  hurt(){
    const S=this;if(S.inv>0||S.done)return;S.hp--;S.lostHp++;S.inv=1.4;S.gsec+=15;S.cameras.main.shake(150,.01);snd(160,.25,'sawtooth',.08,-80);
    S.p.setVelocity(-S.face*120,-160);
    if(S.hp<=0)S.knockout();else S.msg('AUTSCH! +15 S');
  }
  knockout(){
    const S=this;S.hp=3;S.gsec+=45;S.msg('NERVEN WEG! +45 S',1600);
    if(S.arena){if(S.bstage===2)S.resetHaus();else S.resetBoss();return}
    S.riding=false;S.p.setPosition(S.cp,GROUND-30);S.p.setVelocity(0,0);
  }
  poof(pl){this.spark(pl.x,pl.y,0xffffff);pl.destroy()}
  spark(x,y,col=0xffd23f){for(let i=0;i<5;i++){const r=this.add.rectangle(x,y,2,2,col).setDepth(15);this.tweens.add({targets:r,x:x+Phaser.Math.Between(-12,12),y:y+Phaser.Math.Between(-12,6),alpha:0,duration:350,onComplete:()=>r.destroy()})}}
  throwPlane(){
    const S=this;if(S.cd>0||S.planes.countActive()>=3)return;S.cd=.3;S.thrown++;
    const bub=S.arena;const pl=S.planes.create(S.p.x+S.face*8,S.p.y-12,bub?'erkl'+Math.floor(Math.random()*4):'plane');pl.setFlipX(!bub&&S.face<0);if(bub){snd(660,.05,'square',.04,200)}pl.setVelocityX(S.face*230);if(bub)pl.body.setSize(pl.width-2,pl.height-2);else pl.body.setSize(8,4);pl.life=1.1;pl.t0=S.time.now;
    S.throwT=.15;snd(900,.06,'square',.04,-300);
  }
  isIce(x){return ICE.some(([a,b])=>x>a&&x<b)}
  // ---------- Boss ----------
  startBoss(){
    const S=this;S.arena=true;S.riding=false;S.cp=ARENA+40;
    S.cameras.main.stopFollow();S.cameras.main.setBounds(ARENA,0,GW,GH);S.cameras.main.pan(ARENA+GW/2,GH/2,600,'Sine.easeInOut');
    S.wall=S.add.rectangle(ARENA-4,GROUND-100,8,200);S.physics.add.existing(S.wall,true);S.physics.add.collider(S.p,S.wall);
    S.wall2=S.add.rectangle(ARENA+GW+4,GROUND-100,8,200);S.physics.add.existing(S.wall2,true);S.physics.add.collider(S.p,S.wall2);
    const b=S.physics.add.sprite(ARENA+318,GROUND,'boss').setOrigin(.5,1).setScale(2).setDepth(8);b.body.setAllowGravity(false);b.body.setImmovable(true);b.body.setSize(9,22).setOffset(4,4);S.boss=b; // Hitbox etwas kleiner als die Figur, damit man leichter drüberspringt
    S.bclock=S.add.image(b.x-38,GROUND-34,'bclock').setDepth(9).setScale(2);
    S.physics.add.overlap(b,S.planes,(x1,x2)=>S.hitBoss(x1===b?x2:x1));
    S.physics.add.overlap(S.p,b,()=>S.bossTouch());
    S.bwarn=S.add.text(0,0,'!',{fontFamily:F,fontSize:'16px',color:'#ffd23f',stroke:'#1d1a17',strokeThickness:4}).setOrigin(.5,1).setDepth(41).setVisible(false);
    S.doorG=S.add.graphics().setDepth(7);S.bubble=S.add.text(0,0,'',{fontFamily:F,fontSize:'6px',color:'#1d1a17',backgroundColor:'#fff',padding:{x:3,y:3}}).setOrigin(.5,1).setDepth(40).setVisible(false);
    S.arrival=S.gsec;const late=S.gsec>600,mins=Math.ceil((S.gsec-600)/60);
    S.doorMax=late?60:75;
    play(null);
    S.startDialog([
      ['FRÜHAUFSICHT',late?`Na, wen haben wir denn da? Es ist ${fmt(S.gsec).slice(0,5)} Uhr. Das sind ${mins} ${mins===1?'Minute':'Minuten'} zu spät!`:`Na, wen haben wir denn da? ${fmt(S.gsec).slice(0,5)} Uhr. Knapp, aber ich hab dich im Blick!`],
      late?['FRÜHAUFSICHT','Ohne gute Entschuldigung kommst du hier nicht rein. Die Tür geht gleich zu!']:['FRÜHAUFSICHT','So knapp? Wer kurz vor der Klingel angehetzt kommt, muss mir erst mal erklären, warum. Die Tür geht gleich zu!'],
      late?['DU','Kein Problem. Ich hab Entschuldigungen. Ganz viele!']:['DU','Kein Problem. Ich hab Erklärungen. Ganz viele!'],
      ['','BOSSKAMPF: Schieß ihr deine Erklärungen als Sprechblasen entgegen (B), bevor die Tür zu ist!'],['','Achtung: Bei „!“ macht sie einen KONTROLLGANG quer über den Platz. Spring über sie drüber!']],()=>{S.resetBoss(true);play('boss')});
  }
  resetBoss(first){
    const S=this;S.bstage=1;if(S.hm)S.hm.setVisible(false).setPosition(ARENA+430,GROUND);if(S.hbub)S.hbub.setVisible(false);S.conv=0;S.door=S.doorMax;S.atk=1.4;S.phase=1;S.shots.clear(true,true);S.hp=3;S.inv=1;
    S.p.setPosition(ARENA+40,GROUND-20);S.p.setVelocity(0,0);S.bossOn=true;S.tBoss.setVisible(true);
    S.boss.setPosition(ARENA+318,GROUND).setVelocity(0,0).setFlipX(false);S.bm={mode:'idle',t:3.5,dir:-1,block:false,bt:2.5};S.atkN=0;if(S.bwarn)S.bwarn.setVisible(false);
    if(!first)S.msg('NOCHMAL!',1200);
  }
  hitBoss(pl){
    const S=this;if(!S.bossOn)return;
    if(S.bstage===2){S.poof(pl);if(Math.random()<.3)S.say(Phaser.Utils.Array.GetRandom(['Nicht mich! Den Hausmeister!','Ich bin schon überzeugt!','Daneben!']),900);return}
    const face=S.boss.flipX?1:-1,vx=pl.body?pl.body.velocity.x:0,front=Math.sign(vx||-face)===-face;S.poof(pl);
    if(S.bm.block&&front&&S.bm.mode==='idle'){snd(240,.08,'square',.05,-80);if(!S.blkMsg||S.time.now-S.blkMsg>900){S.blkMsg=S.time.now;S.msg('ABGEBLOCKT! VON HINTEN WERFEN!',900)}return}
    S.conv=Math.min(100,S.conv+(S.energy>0?4:3)*(front?1:2));if(!front&&Math.random()<.5)S.say(Phaser.Utils.Array.GetRandom(['Hey, von hinten?!','Wo bist du denn jetzt?','Moment mal!']),900);S.boss.setTintFill(0xffffff);S.time.delayedCall(80,()=>S.boss&&S.boss.clearTint());snd(520,.06,'square',.05,200);
    if(Math.random()<.3)S.say(Phaser.Utils.Array.GetRandom(['Das glaub ich nicht!','Stau? Jeden Tag Stau?','Und die Geflügelrolle?','Pünktlichkeit ist eine Tugend!','Die Uhr lügt nicht!']));
    if(S.conv>=50&&S.phase===1){S.phase=2;S.say('JETZT REICHT\'S!');S.cameras.main.shake(200,.01)}
    if(S.conv>=100)S.startHaus();
  }
  say(s,ms=1300){const S=this;S.bubble.setText(s).setPosition(S.boss.x,S.boss.y-58).setVisible(true);if(S.bubEv)S.bubEv.remove();S.bubEv=S.time.delayedCall(ms,()=>S.bubble.setVisible(false))}
  bossAttack(){
    const S=this,b=S.boss;
    const d=b.flipX?1:-1;
    if(S.atkN=(S.atkN||0)+1,S.atkN%2){const n=S.bstage===2?2:S.phase===1?3:5;for(let i=0;i<n;i++){const s=S.shots.create(b.x+d*30,GROUND-40,'zeiger');s.kind='hand';s.setVelocity(d*(90+Math.random()*120),-(150+Math.random()*90));s.setAngularVelocity(d*400);s.body.setSize(8,3)}snd(300,.15,'square',.05,-100);S.say(S.phase===1?'Zeiger-Wurf!':'Zeiger-Sturm!',900)}
    else{const mk=(d)=>S.time.delayedCall(d,()=>{const w=S.shots.create(b.x+d*24,GROUND-6,'welle');w.kind='wave';w.body.setAllowGravity(false);w.setFlipX(d>0);w.setVelocityX(d*(S.phase===1?140:175));w.setOrigin(.5,1);w.body.setSize(6,10);snd(180,.4,'sawtooth',.05,-60)});mk(0);if(S.phase===2)mk(650);S.say('WIE SPÄT IST ES?!',1000)}
  }
  bossTouch(){
    const S=this;if(!S.bossOn||S.inv>0)return;const b=S.boss;S.hurt();
    // Rempler: man wird über sie hinweggeschubst, damit man nie an der Wand festklemmt
    // man wird über sie hinweg zur freien Seite geschubst (nie an der Wand festklemmen), sie bleibt kurz stehen
    const over=b.x<ARENA+GW/2?1:-1;S.p.setVelocity(over*175,-340);S.knockT=.6;
    b.setVelocityX(0).setAngle(0);S.atk=Math.max(S.atk,1.2);S.say('Pass doch auf!',900);
    // Stufe 2: sie geht danach zurück an die linke Wand, statt neben dem Spieler stehen zu bleiben
    if(S.bstage===2&&b.x>ARENA+40){S.bm.mode='walk';S.bm.dir=-1;S.bm.to=ARENA+34;S.inv=Math.max(S.inv,1.8)}else{S.bm.mode='idle';S.bm.t=1.8}
  }
  // Kontrollgang: Ankündigung mit „!“, dann läuft sie quer über den Platz auf die Seite des Spielers – drüberspringen!
  bossMove(dt,time){
    const S=this,b=S.boss,bm=S.bm,pdir=S.p.x>b.x?1:-1;
    if(bm.mode==='idle'){b.setVelocityX(0);if((pdir>0)!==b.flipX){bm.tt=(bm.tt||0)+dt;if(bm.tt>(S.phase===1?1.1:.7)){b.setFlipX(pdir>0);bm.tt=0;S.say('Ah, da bist du!',700)}}else bm.tt=0;bm.t-=dt;bm.bt-=dt;
      if(bm.bt<=0){bm.block=!bm.block;bm.bt=bm.block?(S.phase===1?1.6:2.2):1.8+Math.random()*1.4;if(bm.block){S.say('HALT! STOPPUHR!',900);snd(880,.05,'square',.04)}}
      if(bm.t<=0){bm.mode='warn';bm.block=false;bm.t=S.phase===1?.9:.7;bm.dir=S.bstage===2?1:pdir;S.say('KONTROLLGANG!',900);snd(1200,.06,'square',.04);snd(1200,.06,'square',.04,0,.15)}}
    else if(bm.mode==='warn'){bm.t-=dt;b.setFlipX(bm.dir>0);S.bwarn.setPosition(b.x,b.y-60).setVisible(Math.floor(time/120)%2===0);
      if(bm.t<=0){bm.mode='walk';S.bwarn.setVisible(false);bm.to=bm.dir<0?ARENA+24:(S.bstage===2?ARENA+330:ARENA+360)}}
    else if(bm.mode==='walk'){b.setVelocityX(bm.dir*(S.phase===1?110:145));b.setAngle(Math.sin(time/70)*4);
      if(bm.dir<0?b.x<=bm.to:b.x>=bm.to){b.setVelocityX(0);b.setAngle(0);
        // Stufe 2: sie geht danach gleich wieder zurück an die linke Wand (hinter den Spieler)
        if(S.bstage===2&&bm.dir>0){bm.mode='walk';bm.dir=-1;bm.to=ARENA+34;S.say('Und wieder zurück!',800);return}
        bm.mode='idle';bm.t=S.bstage===2?4.5:S.phase===1?3:2.1;S.atk=Math.min(S.atk,.6)}}
  }
  // ---------- Stufe 2: Der Hausmeister will die Glastür abschließen ----------
  startHaus(){
    const S=this;S.bossOn=false;S.shots.clear(true,true);S.boss.setVelocityX(0).setAngle(0);S.bwarn.setVisible(false);S.tBoss.setVisible(false);play(null);snd(784,.1,'square',.05);snd(988,.15,'square',.05,0,.1);
    S.startDialog([['FRÜHAUFSICHT','Na gut … Moment mal! HERR HAUSMEISTER! Sie wollten doch um acht abschließen!'],['HAUSMEISTER','Jawoll! Anweisung von oben: Punkt acht ist die Tür zu. *klimper*'],['DU','Nein, nein, nein! Ich hab noch mehr Erklärungen!'],
      ['','STUFE 2: Halte den Hausmeister mit Erklärungen von der Glastür fern, bevor er abschließt! Jeder Treffer schiebt ihn zurück.'],['','Die Frühaufsicht wirft von hinten weiter und macht Kontrollgänge hin und zurück. Spring zweimal über sie drüber!']],()=>{S.resetHaus(true);play('boss')});
  }
  resetHaus(first){
    const S=this;S.bstage=2;S.conv2=0;S.lock=0;S.phase=1;S.atk=2;S.shots.clear(true,true);S.hp=3;S.inv=1;S.bossOn=true;S.tBoss.setVisible(true);
    S.p.setPosition(ARENA+130,GROUND-20);S.p.setVelocity(0,0);S.boss.setPosition(ARENA+34,GROUND).setVelocity(0,0).setFlipX(true).setAngle(0);S.bm={mode:'idle',t:5,dir:1,block:false,bt:99};
    if(!S.hm){const h=S.physics.add.sprite(0,GROUND,'hm1').setOrigin(.5,1).setScale(2).setDepth(8);h.body.setAllowGravity(false);h.body.setImmovable(true);h.body.setSize(10,26).setOffset(2,0);S.hm=h;
      S.physics.add.overlap(h,S.planes,(x1,x2)=>S.hitHaus(x1===h?x2:x1));S.physics.add.overlap(S.p,h,()=>{if(S.bossOn&&S.inv<=0){S.hurt();S.p.setVelocity(-170,-300);S.knockT=.5}});
      S.hbub=S.add.text(0,0,'',{fontFamily:F,fontSize:'6px',color:'#1d1a17',backgroundColor:'#fff',padding:{x:3,y:3}}).setOrigin(.5,1).setDepth(40).setVisible(false)}
    S.hm.setVisible(true).setPosition(ARENA+400,GROUND).setTexture('hm1');S.hm.stun=0;S.hm.jt=0;
    if(!first)S.msg('NOCHMAL!',1200);
  }
  hsay(s,ms=1100){const S=this;S.hbub.setText(s).setPosition(Phaser.Math.Clamp(S.hm.x,ARENA+60,ARENA+GW-60),GROUND-62).setVisible(true);if(S.hbEv)S.hbEv.remove();S.hbEv=S.time.delayedCall(ms,()=>S.hbub.setVisible(false))}
  hitHaus(pl){
    const S=this;if(!S.bossOn||S.bstage!==2||!pl.active)return;S.poof(pl);S.conv2=Math.min(100,S.conv2+(S.energy>0?4:3));S.lock=Math.max(0,S.lock-5);
    S.hm.x=Math.min(ARENA+392,S.hm.x+12);S.hm.stun=.45;S.hm.setTintFill(0xffffff);S.time.delayedCall(80,()=>S.hm&&S.hm.clearTint());snd(440,.06,'square',.05,150);
    if(Math.random()<.45)S.hsay(Phaser.Utils.Array.GetRandom(['Was? Wieso?','Na hör mal!','Ich hab um vier Feierabend!','Eine Geflügelrolle? Echt jetzt?','Dein Problem, nicht meins!','Hm. Erzähl weiter …']));
    if(S.conv2>=100)S.winBoss();
  }
  updHaus(dt,time){
    const S=this,h=S.hm,door=ARENA+300;
    if(h.stun>0){h.stun-=dt;h.setTexture('hm1');return}
    if(h.x>door+2){h.x-=36*dt;h.setTexture(Math.floor(time/200)%2?'hm1':'hm2')}
    else{h.setTexture('hm_key');S.lock=Math.min(100,S.lock+dt*14);h.jt-=dt;if(h.jt<=0){h.jt=.45;snd(1600+Math.random()*400,.04,'square',.03);snd(1900,.03,'square',.03,0,.06)}
      if(S.lock>=60&&!S.lockWarn){S.lockWarn=true;S.hsay('Gleich hab ich den richtigen Schlüssel …',1300)}
      if(S.lock>=100){S.bossOn=false;S.shots.clear(true,true);S.boss.setVelocityX(0).setAngle(0);S.bwarn.setVisible(false);S.lockWarn=false;
        S.startDialog([['HAUSMEISTER','*klick* So. Abgeschlossen. Ordnung muss sein.'],['','Nochmal! Halte ihn mit Erklärungen von der Tür weg.']],()=>S.resetHaus())}}
  }
  winBoss(){
    const S=this;S.bossOn=false;S.done=true;S.shots.clear(true,true);S.tBoss.setVisible(false);S.boss.setVelocityX(0).setAngle(0);S.bwarn.setVisible(false);play(null);[523,659,784,1046,784,1046].forEach((f,i)=>snd(f,.15,'square',.06,0,i*.12));
    if(S.hm){S.hm.setTexture('hm1');S.hbub.setVisible(false)}
    S.startDialog([...(S.hm?[['HAUSMEISTER','… Na gut. Ich schließ in fünf Minuten ab. Aber nur, weil heute Montag ist.']]:[]),['FRÜHAUFSICHT','… Na gut. Das waren genug Entschuldigungen für eine ganze Woche.'],['FRÜHAUFSICHT','Aber ab ins Sekretariat, und zwar zügig! Du weißt ja nicht mal, wo du Unterricht hast.'],['DU','(Stimmt. Und ohne Handy kein Untis …)']],()=>{
      try{const b=JSON.parse(localStorage.getItem('zs-k1')||'null');if(!b||S.arrival<b)localStorage.setItem('zs-k1',JSON.stringify(S.arrival))}catch(e){}
      S.registry.set('k1',{arrival:S.arrival,time:S.gsec,roll:S.hasRoll});const pts=Math.max(0,1000+S.clocks*100+(S.hasRoll?300:0)+(S.foundEgg?300:0)+(S.bonus||0)+(S.pigs||0)*50-S.lostHp*100+(S.arrival<=600?400:0));addScore(S,1,pts);S.scene.start('end',{ch:1,pts,arrival:S.arrival,roll:S.hasRoll,clocks:S.clocks,thrown:S.thrown,lost:S.lostHp,egg:!!S.foundEgg,pigs:S.pigs,secret:S.secretFound,bonus:S.bonus})});
  }
  // ---------- Update ----------
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000;
    // Schnee immer
    S.snowG.clear();S.snowG.fillStyle(0xffffff,.9);for(const f of S.snow){if(!S.paused){f.y+=f.v*dt;f.d+=dt;f.x+=Math.sin(f.d)*8*dt-(S.p.body.velocity.x*.02*dt);if(f.y>GH){f.y=-2;f.x=Math.random()*GW}if(f.x<0)f.x+=GW;if(f.x>GW)f.x-=GW}S.snowG.fillRect(f.x|0,f.y|0,f.s,f.s)}
    const inp=S.readInput();
    S.far.tilePositionX=S.cameras.main.scrollX*.25;
    if(S.dialog||S.paused){S.updHum(true);return}
    const p=S.p,body=p.body;S.gsec+=dt*3;
    const onG=body.blocked.down||body.touching.down;
    S.coyote=onG?.1:S.coyote-dt;
    let sp=105*(S.energy>0?1.45:1)*(S.riding?1.55:1);
    S.knockT=Math.max(0,(S.knockT||0)-dt);const dir=S.knockT>0?0:(inp.r?1:0)-(inp.l?1:0);if(dir)S.face=dir;
    const ice=onG&&S.isIce(p.x),k=ice?.035:(onG?.35:.18),f=1-Math.pow(1-k,dt*60);
    if(!(S.knockT>0))body.velocity.x+=(dir*sp-body.velocity.x)*f;
    const jp=inp.a&&!S.prevJump;S.prevJump=inp.a;S.jbuf=jp?.13:S.jbuf-dt;
    if(onG)S.jumps=0;
    const jf=S.arena?1.2:1; // im Bosskampf höher springen, damit man über die Frühaufsicht kommt
    if(S.jbuf>0&&S.coyote>0){body.velocity.y=-(S.riding?375:S.energy>0?345:300)*jf;S.coyote=0;S.jbuf=0;S.jumps=1;snd(520,.1,'square',.05,300)}
    else if(jp&&S.coyote<=0&&(S.jumps||0)<2){body.velocity.y=-(S.riding?320:280)*jf;S.jumps=2;S.jbuf=0;snd(700,.1,'square',.05,400);const pf=S.add.image(p.x,p.y,'puff').setDepth(11).setScale(2);S.tweens.add({targets:pf,alpha:0,scale:3,duration:300,onComplete:()=>pf.destroy()})}
    body.setGravityY(!inp.a&&body.velocity.y<0?900:0);
    const tp=inp.b&&!S.prevThrow;S.prevThrow=inp.b;if(tp)S.throwPlane();
    S.cd-=dt;S.inv=Math.max(0,S.inv-dt);S.throwT=(S.throwT||0)-dt;
    if(S.energy>0){S.energy-=dt;p.setTint(Math.floor(time/80)%2?0xbfff9a:0xffffff);if(S.energy<=0)p.clearTint()}
    if(S.riding){S.battery-=3.5*dt;S.tBat.setText('AKKU '+Math.max(0,Math.ceil(S.battery))+'%').setColor(S.battery>30?'#3fd16b':'#f28c28');if(S.battery<=0){S.riding=false;S.msg('AKKU LEER! ZU FUSS WEITER',1800);snd(300,.5,'sawtooth',.08,-200);const d=S.add.image(p.x,GROUND,'scooter').setOrigin(.5,1).setAlpha(.8)}}else S.tBat.setText('');
    S.updResidents(dt);S.updHum();if(!S.arena)S.updBaustelle(dt,time);
    // Animation
    S.runT+=dt*Math.abs(body.velocity.x)/60;
    let key='p_idle';if(!onG)key='p_jump';else if(Math.abs(body.velocity.x)>12&&!S.riding)key=Math.floor(S.runT*3)%2?'p_r1':'p_r2';if(S.throwT>0)key='p_throw';if(S.inv>1.1)key='p_hurt';
    p.setTexture(key);p.setFlipX(S.face<0);p.setVisible(!(S.inv>0&&Math.floor(time/70)%2));
    S.sc.setVisible(S.riding).setPosition(p.x+S.face*2,p.y+1).setFlipX(S.face<0);if(S.riding)p.y=p.y;
    // Atemwolke
    S.breath-=dt;if(S.breath<=0){S.breath=1.2;const pf=S.add.image(p.x+S.face*7,p.y-17,'puff').setDepth(11).setAlpha(.8);S.tweens.add({targets:pf,x:pf.x+S.face*10,y:pf.y-6,alpha:0,scale:2,duration:900,onComplete:()=>pf.destroy()})}
    // Checkpoints und Absturz
    for(const c of[40,700,1700,2300,3000,3700,4150,4700,5200])if(p.x>c+20&&S.cp<c&&!S.arena)S.cp=c;
    if(p.y>GH+40){S.hurtFall()}
    // Gegner
    for(const e of S.enemies.getChildren()){if(e.fled)continue;
      if(e.kind==='pig'){if(e.state!=='fly'){e.tt-=dt;if(e.tt<=0){e.dir=Math.random()<.5?-1:1;e.tt=1+Math.random()*2}e.setVelocityX(e.dir*14);e.setFlipX(e.dir>0);
        if(Math.abs(e.x-p.x)<90&&!S.arena){e.state='fly';e.body.setAllowGravity(false);e.fdir=p.x<e.x?-1:1;e.baseY=GROUND-30-Math.random()*14;e.t0=time;e.setTexture('pig2');snd(900,.08,'square',.03,-300);snd(700,.08,'square',.03,-200,.1)}}
        else{e.setVelocityX(e.fdir*72);const ty=e.baseY+Math.sin((time-e.t0)/170)*9;e.setVelocityY((ty-e.y)*5);e.setFlipX(e.fdir>0);e.setTexture(Math.floor(time/120)%2?'pig2':'pig1');if(Math.abs(e.x-p.x)>420)e.destroy()}}
      if(e.kind==='cart'&&!e.stopped){if(e.x-p.x<230)e.setVelocityX(-55)}
      if(e.y>GH+40)e.destroy()}
    for(const pl of S.planes.getChildren()){if(S.time.now-pl.t0>1100)pl.destroy();else pl.y+=Math.sin((S.time.now-pl.t0)/80)*.3}
    // Boss
    if(!S.kasseDone&&onG&&p.x>5158&&p.x<5184){if(S.riding)S.enterKasse();else if(!S.kasseHint){S.kasseHint=true;S.msg('DIE TÜR KLEMMT … MIT SCHWUNG VIELLEICHT?',1800)}}
    if(!S.spkTalk&&p.x>4930){S.spkTalk=true;S.startDialog([['DU','Die Sparkasse! Dahinter ist schon die Schule.'],['DU',restT(S.gsec)],['DU',S.gsec<600?'Das müsste reichen, um beim Lidl noch eine Geflügelrolle und einen Energy Drink zu holen!':'Dann kommt es auf eine Geflügelrolle und einen Energy Drink beim Lidl auch nicht mehr an!'],['','Schnapp dir Geflügelrolle und Energy Drink beim Lidl, dann düs zur Schule!']])}
    if(!S.arena&&p.x>ARENA+30)S.startBoss();
    if(S.bossOn){
      if(S.bstage===2)S.updHaus(dt,time);else S.door-=dt;S.bossMove(dt,time);if(S.bm.mode==='idle'){S.atk-=dt;if(S.atk<=0){S.atk=S.bstage===2?3.2:S.phase===1?2.3:1.6;S.bossAttack()}}
      const bd=S.boss.flipX?1:-1,blk=S.bm.block&&S.bm.mode==='idle';S.bclock.setPosition(S.boss.x+bd*(blk?20:38),blk?GROUND-40:GROUND-34).setScale(blk?3:2).setAngle(blk?0:Math.sin(time/150)*12);if(S.bubble.visible)S.bubble.setX(Phaser.Math.Clamp(S.boss.x,ARENA+50,ARENA+GW-50));
      for(const s of S.shots.getChildren())if(s.x<ARENA-10||s.x>ARENA+GW+10)s.destroy();
      if(S.door<=0){S.bossOn=false;S.boss.setVelocityX(0).setAngle(0);S.bwarn.setVisible(false);S.shots.clear(true,true);S.startDialog([['FRÜHAUFSICHT','Tür zu! Das war wohl nichts.'],['','Nochmal! Diesmal schneller werfen.']],()=>S.resetBoss())}
    }
    S.updDrops(dt);S.drawHud();
  }
  enterKasse(){const S=this;S.kasseDone=true;S.riding=false;S.p.setVelocity(0,0);S.msg('GEHEIMLEVEL!',1200);snd(523,.1);snd(784,.1,'square',.06,0,.1);snd(1046,.2,'square',.06,0,.2);
    S.time.delayedCall(10,()=>{S.updHum(true);S.scene.pause();S.scene.launch('kasse')})}
  onKasse(r){const S=this;S.bonus=(S.bonus||0)+r.points;S.secretFound=true;S.add.image(5150,GROUND,'scooter').setOrigin(.5,1).setAlpha(.9);
    if(r.win){S.hasRoll=true;S.iRoll.setAlpha(1);S.energy=7;S.hp=3;S.gsec=Math.max(0,S.gsec-30);S.msg('GEFLÜGELROLLE + ENERGY DRINK!',2000);S.items.getChildren().forEach(it=>{if(it.type==='roll')it.destroy()})}
    else S.msg('SCOOTER GEPARKT. ZU FUSS WEITER!',1800);
    S.p.setPosition(5196,GROUND-40);play('street')}
  hurtFall(){const S=this;S.lostHp++;S.gsec+=30;S.hp=Math.max(0,S.hp-1);S.msg('IN DIE BAUGRUBE! +30 S',1600);snd(400,.5,'square',.06,-350);if(S.hp<=0)S.hp=3;S.riding=false;S.p.setPosition(S.cp,GROUND-30);S.p.setVelocity(0,0);S.inv=1.2}
  drawHud(){
    const S=this,g=S.hud;g.clear();g.fillStyle(0x1d1a17,.85);g.fillRect(4,4,56,13);g.fillRect(GW-80,3,77,24);g.fillRect(GW/2-20,2,40,13);if(S.riding)g.fillRect(62,4,52,13);
    S.hearts.forEach((h,i)=>h.setTexture(i<S.hp?'heart':'heart0'));
    const late=S.gsec>600;S.tTime.setText(fmt(S.gsec)).setColor(late?'#ff6b5e':'#fff');S.tBell.setText(late?'ZU SPÄT!':'KLINGEL 08:00');
    const bb=S.bossBar;bb.clear();
    if(S.bossOn||(S.arena&&!S.done)){
      const st2=S.bstage===2;S.tBoss.setText(st2?'HAUSMEISTER          ABSCHLIESSEN':'ÜBERZEUGT                    TÜR');bb.fillStyle(0x1d1a17,.85).fillRect(GW/2-110,21,220,25);
      bb.fillStyle(0x444444).fillRect(GW/2-106,36,100,6).fillRect(GW/2+6,36,100,6);
      bb.fillStyle(0x3fd16b).fillRect(GW/2-106,36,st2?S.conv2:S.conv||0,6);if(st2)bb.fillStyle(S.lock>75?0xe33333:0xff9f40).fillRect(GW/2+6,36,S.lock,6);else bb.fillStyle(S.door<15?0xe33333:0xffd23f).fillRect(GW/2+6,36,100*Math.max(0,S.door||0)/S.doorMax,6);
      const open=st2?(S.lock>=100?0:1):Math.max(0,S.door||0)/S.doorMax;const dg=S.doorG;dg.clear();const dx=5390+264,dw=102,dh=62,half=dw/2*(1-open);if(half>1){for(const xx of[dx,dx+dw-half]){dg.fillStyle(0xf4f4f4).fillRect(xx,GROUND-dh,half,dh);if(half>6)dg.fillStyle(0xbfdcef).fillRect(xx+3,GROUND-dh+3,half-6,dh-6)}dg.fillStyle(0x9aa3ad).fillRect(dx+half-4,GROUND-40,2,18).fillRect(dx+dw-half+2,GROUND-40,2,18)}
    }
  }
}

// ---------- Bewohner in den Fenstern der Wilhelmstraße ----------
// Fenster: 12×16 px. Jede Figur ist 16×20 groß: Fensterfläche bei x 2–13, y 0–15, darunter der Sims (Arme, Pfoten).
function makeTexturesFenster(sc){
  const R=(c,col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const room=c=>{R(c,'#4a3a30',2,0,12,16);R(c,'#5e4a3c',2,0,12,3);R(c,'#ffd77a',3,1,2,1)};
  // Mann im Unterhemd: Halbglatze, lange Haare, Zigarette
  for(const fr of[0,1])canv(sc,'res_raucher'+fr,16,20,c=>{room(c);
    R(c,'#6a5034',4,3,8,10);              // lange Haare hinten
    R(c,'#f2c6a0',5,2,6,7);R(c,'#f2c6a0',6,1,4,1);R(c,'#ffe0c4',7,1,2,1); // Kopf, glänzende Glatze
    R(c,'#6a5034',4,3,2,9);R(c,'#6a5034',10,3,2,9);  // Haare an den Seiten
    R(c,'#1d1a17',6,5,1,1);R(c,'#1d1a17',9,5,1,1);R(c,'#c9a080',6,7,4,1);
    R(c,'#f4f4f4',9,7,4,1);R(c,fr?'#ffd23f':'#f28c28',13,7,1,1);  // Zigarette mit Glut
    R(c,'#f2c6a0',7,9,2,2);
    R(c,'#f4f4f4',4,10,8,6);R(c,'#f2c6a0',4,10,1,6);R(c,'#f2c6a0',11,10,1,6);R(c,'#dcdcdc',5,10,1,1);R(c,'#dcdcdc',10,10,1,1);
    R(c,'#f2c6a0',2,11,2,5);R(c,'#f2c6a0',12,11,2,5);
    R(c,'#f2c6a0',1,16,14,2);R(c,'#d9a882',1,17,14,1);R(c,'#d9a882',7,16,1,2)});
  // Oma mit Dutt, Brille und Strickjacke
  for(const fr of[0,1])canv(sc,'res_oma'+fr,16,20,c=>{room(c);
    R(c,'#d0d0d4',6,0,4,2);R(c,'#d0d0d4',4,2,8,3);R(c,'#f2c6a0',5,4,6,6);R(c,'#d0d0d4',4,3,1,4);R(c,'#d0d0d4',11,3,1,4);
    R(c,'#8a6a3a',5,6,2,2);R(c,'#8a6a3a',9,6,2,2);R(c,'#8a6a3a',7,6,2,1);R(c,'#1d1a17',6,7,1,1);R(c,'#1d1a17',9,7,1,1);
    R(c,'#d98a8a',5,8,1,1);R(c,'#d98a8a',10,8,1,1);R(c,'#b0503c',7,9,2,1);
    R(c,'#8a4f9a',3,10,10,6);R(c,'#f4f4f4',7,10,2,6);R(c,'#6a3a7a',3,10,1,6);R(c,'#6a3a7a',12,10,1,6);
    if(fr){R(c,'#8a4f9a',12,6,2,5);R(c,'#f2c6a0',12,4,2,2)}   // winkt
    R(c,'#8a4f9a',1,16,14,2);R(c,'#f2c6a0',2,16,2,2);R(c,'#f2c6a0',12,16,2,2)});
  // Katze auf dem Sims (Schwanz schwingt)
  for(const fr of[0,1])canv(sc,'res_katze'+fr,12,10,c=>{const o='#e08a3a',d='#b8682a';
    R(c,o,2,0,1,2);R(c,o,5,0,1,2);R(c,o,2,1,4,4);R(c,'#3fa66b',3,2,1,1);R(c,'#3fa66b',5,2,1,1);R(c,'#f4c4c4',4,3,1,1);
    R(c,o,2,5,6,5);R(c,d,4,6,1,3);R(c,d,6,6,1,3);R(c,'#fff',2,8,2,2);
    if(fr){R(c,o,8,6,1,3);R(c,o,9,4,1,3);R(c,o,10,3,1,2)}else{R(c,o,8,8,3,1);R(c,o,10,7,1,1);R(c,o,11,6,1,2)}});
  // Zimmerpflanze, die aus dem Fenster wuchert
  canv(sc,'res_pflanze',16,28,c=>{R(c,'#4a3a30',2,8,12,16);
    R(c,'#b0503c',4,18,8,6);R(c,'#8a3a2a',4,18,8,1);R(c,'#8a3a2a',5,23,6,1);
    const L=(x,y,w,h,col)=>R(c,col,x,y,w,h);const g1='#3fa66b',g2='#2f8a52',g3='#5ac27a';
    L(7,8,2,10,g2);L(3,2,4,6,g1);L(1,4,3,3,g3);L(9,0,4,7,g1);L(12,3,3,4,g3);L(5,6,3,4,g3);L(10,7,4,4,g2);L(0,9,4,3,g1);L(12,11,4,3,g1);L(2,12,3,3,g2)});
  // Hund mit Pfoten auf dem Sims
  for(const fr of[0,1])canv(sc,'res_hund'+fr,16,20,c=>{room(c);const b='#a0703a',d='#6e4a22';
    R(c,b,4,4,8,8);R(c,d,3,4,2,6);R(c,d,11,4,2,6);   // Kopf mit Schlappohren
    R(c,'#1d1a17',6,6,1,1);R(c,'#1d1a17',9,6,1,1);R(c,'#e8d0a8',6,8,4,4);R(c,'#1d1a17',7,8,2,1);
    if(fr){R(c,'#5a1a1a',7,10,2,2);R(c,'#e86a8a',7,11,2,2)}else{R(c,'#e86a8a',8,11,1,2)}
    R(c,b,4,12,8,4);R(c,'#d9473b',4,12,8,1);R(c,'#ffd23f',7,13,2,1);   // Halsband
    R(c,b,3,16,3,2);R(c,b,10,16,3,2);R(c,d,3,17,1,1);R(c,d,5,17,1,1);R(c,d,10,17,1,1);R(c,d,12,17,1,1)});
}
// Wo jemand wohnt: Haus (x-Position in STREET), Etage (0 = oben), Fenster (0–2)
const RESIDENTS=[
  {k:'pflanze',x:576,f:2,w:2},{k:'raucher',x:768,f:1,w:1,say:'Morgen. Wieder spät dran, was?'},
  {k:'oma',x:1152,f:1,w:0,say:'Jetzt aber flott, Kind!'},{k:'pflanze',x:1344,f:0,w:2},
  {k:'hund',x:1536,f:2,w:1},{k:'raucher',x:2112,f:0,w:2},{k:'pflanze',x:2976,f:1,w:0},{k:'oma',x:3072,f:0,w:1},{k:'hund',x:3264,f:1,w:0}];
Level.prototype.makeResidents=function(){
  const S=this;S.res=[];
  for(const r of RESIDENTS){const b=STREET.find(q=>q.t==='house'&&q.x===r.x);if(!b)continue;
    const h=b.h||150,fl=b.floors||3,fh=Math.floor((h-20-40)/fl);if(r.f>=fl)continue;
    const wx=b.x+10+r.w*30,wy=GROUND-h+20+r.f*fh+7;
    const o={...r,x0:wx-2,y0:wy,shown:false,t:0,said:false};
    if(r.k==='pflanze'){o.img=S.add.image(wx+6,wy+20,'res_pflanze').setOrigin(.5,1);o.static=true;S.tweens.add({targets:o.img,angle:{from:-2,to:2},duration:1600,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});S.res.push(o);continue}
    o.img=S.add.image(wx-2,wy,'res_'+r.k+'0').setOrigin(0).setAlpha(0);
    if(r.k==='oma')o.cat=S.add.image(wx+12,wy+8,'res_katze0').setOrigin(0).setAlpha(0);
    S.res.push(o)}
  S.smoke=[];
};
Level.prototype.updResidents=function(dt){
  const S=this,px=S.p.x;
  for(const o of S.res){if(o.static)continue;o.t+=dt;
    const dx=o.x0+8-px,near=Math.abs(dx)<230;
    if(near&&!o.shown){o.shown=true;o.img.y=o.y0+5;S.tweens.add({targets:o.img,alpha:1,y:o.y0,duration:500});if(o.cat)S.tweens.add({targets:o.cat,alpha:1,duration:500,delay:300})}
    if(!near&&o.shown&&Math.abs(dx)>420){o.shown=false;S.tweens.add({targets:[o.img,o.cat].filter(Boolean),alpha:0,duration:400})}
    if(!o.shown)continue;
    const fr=Math.floor(o.t*(o.k==='hund'?5:1.5))%2;
    if(o.k==='raucher'){o.img.setTexture('res_raucher'+(Math.floor(o.t*.8)%2));
      if((o.sm=(o.sm||0)-dt)<=0){o.sm=.5+Math.random()*.4;const pf=S.add.rectangle(o.x0+14,o.y0+6,2,2,0xdcdcdc,.8);S.tweens.add({targets:pf,y:pf.y-24,x:pf.x+6+Math.random()*6,alpha:0,scale:3,duration:1800,onComplete:()=>pf.destroy()})}}
    if(o.k==='oma'){o.img.setTexture('res_oma'+(Math.abs(dx)<70?fr:0));o.cat.setTexture('res_katze'+(Math.floor(o.t*1.2)%2))}
    if(o.k==='hund'){const bark=Math.abs(dx)<150;o.img.setTexture('res_hund'+(bark?fr:0));
      if(bark&&(o.bk=(o.bk||0)-dt)<=0){o.bk=1.1;snd(320,.07,'square',.05,-120);snd(300,.07,'square',.05,-120,.14);S.bubbleAt(o.x0+8,o.y0-4,'WUFF!')}}
    if(o.say&&!o.said&&Math.abs(dx)<60){o.said=true;S.bubbleAt(o.x0+8,o.y0-4,o.say,2200)}
  }
};
Level.prototype.bubbleAt=function(x,y,txt,ms=700){const S=this;const t=S.add.text(x,y,txt,{fontFamily:F,fontSize:'5px',color:'#1d1a17',backgroundColor:'#ffffff',padding:{x:2,y:2},wordWrap:{width:90}}).setOrigin(.5,1).setDepth(12);
  S.tweens.add({targets:t,y:y-4,alpha:{from:1,to:0},delay:ms-300,duration:300,onComplete:()=>t.destroy()})};
// Elektromotor: leises Summen, solange man E-Scooter fährt (Tonhöhe folgt dem Tempo)
Level.prototype.updHum=function(stop){
  const S=this;if(!ac)return;const on=!stop&&S.riding&&!S.paused&&!S.dialog;
  if(on&&!S.hum){const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();
    o.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=900;g.gain.value=0;
    o.connect(f);o2.connect(f);f.connect(g);g.connect(ac.destination);o.start();o2.start();S.hum={o,o2,g};g.gain.linearRampToValueAtTime(.018,ac.currentTime+.15)}
  if(!on&&S.hum){const h=S.hum;S.hum=null;h.g.gain.cancelScheduledValues(ac.currentTime);h.g.gain.setValueAtTime(h.g.gain.value,ac.currentTime);h.g.gain.linearRampToValueAtTime(0,ac.currentTime+.12);h.o.stop(ac.currentTime+.15);h.o2.stop(ac.currentTime+.15);return}
  if(on){const v=Math.abs(S.p.body.velocity.x),fq=150+v*1.1+Math.sin(S.time.now/60)*3;S.hum.o.frequency.setTargetAtTime(fq,ac.currentTime,.05);S.hum.o2.frequency.setTargetAtTime(fq*1.505,ac.currentTime,.05);S.hum.g.gain.setTargetAtTime(.01+Math.min(v,170)/170*.014,ac.currentTime,.08)}
};
// Besonderer Ton beim Aufsteigen: Einschalt-Piepen, Hochfahren des Motors, kleine Fanfare
Level.prototype.scooterSound=function(){snd(1568,.05,'square',.05);snd(2093,.07,'square',.05,0,.08);snd(120,.55,'sawtooth',.06,900,.18);snd(240,.55,'triangle',.05,1400,.2);
  [784,988,1175,1568,1976].forEach((f,i)=>snd(f,.09,'square',.045,0,.75+i*.07));snd(2637,.25,'triangle',.04,0,1.12)};

// ---------- Baustelle: Rohrbruch mit Fontäne (zwischen Kiosk und Handyladen) ----------
const BAU={l:3170,r:3316,fx:3268,tA:3248,tB:3292};   // Absperrungen links/rechts, Schacht mit Fontäne, Techniker A (Rohrzange) und B (Klemmbrett)
const BAU_T={off:2.2,warn:1.0,spray:1.6};             // Takt der Fontäne in Sekunden, „!“ kündigt sie an
function makeTexturesBaustelle(sc){
  // Techniker in Warnkleidung: Pose 0 normal, 1 Arme hoch (Schreck), 2 mit Rohrzange/Klemmbrett
  const tech=(key,pose,tool,moust)=>canv(sc,key,18,24,c=>{
    const R=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
    R('#ffd23f',5,0,8,2);R('#ffd23f',4,2,10,2);R('#e0b020',3,3,12,1);
    R('#f2c6a0',5,4,8,5);R('#1d1a17',7,6,1,1);R('#1d1a17',10,6,1,1);if(moust)R('#5a3a22',7,8,4,1);
    if(pose===1){R('#1d1a17',8,8,2,1)}
    R('#f28c28',4,9,10,8);R('#e8e8e8',4,12,10,1);R('#e8e8e8',4,15,10,1);R('#3a3f48',8,9,2,8);
    if(pose===1){R('#f28c28',2,3,2,7);R('#f28c28',14,3,2,7);R('#3a3f48',2,1,2,2);R('#3a3f48',14,1,2,2)}
    else{R('#f28c28',2,10,2,6);R('#3a3f48',2,16,2,2);
      if(pose===2&&tool==='zange'){R('#f28c28',14,11,3,2);R('#3a3f48',16,10,2,3);R('#8a96a3',17,6,1,13);R('#d9473b',17,15,1,4)}
      else if(pose===2){R('#f28c28',14,10,2,4);R('#b9824a',13,12,5,6);R('#ffffff',14,13,3,4);R('#3a3f48',13,12,2,2)}
      else{R('#f28c28',14,10,2,6);R('#3a3f48',14,16,2,2)}}
    R('#c4621a',5,17,3,5);R('#c4621a',10,17,3,5);R('#e8e8e8',5,19,3,1);R('#e8e8e8',10,19,3,1);
    R('#1d1a17',4,22,4,2);R('#1d1a17',10,22,4,2)});
  for(const p of[0,1,2]){tech('techA'+p,p,'zange',false);tech('techB'+p,p,'brett',true)}
  // Absperrschranke rot-weiß mit Warnleuchte
  canv(sc,'schranke',32,16,c=>{c.fillStyle='#3a3f48';c.fillRect(4,6,2,8);c.fillRect(26,6,2,8);
    for(let x=0;x<32;x+=4){c.fillStyle=(x/4)%2?'#ffffff':'#d9473b';c.fillRect(x,3,4,5)}c.fillStyle='#1d1a17';c.fillRect(0,3,32,1);c.fillRect(0,7,32,1);
    for(const fx of[1,23]){c.fillStyle='#1d1a17';c.fillRect(fx,13,8,3);c.fillStyle='#ffd23f';c.fillRect(fx+2,13,2,3);c.fillRect(fx+6,13,2,3)}
    c.fillStyle='#1d1a17';c.fillRect(14,1,4,2)});
  // Leitbake
  canv(sc,'bake',6,24,c=>{for(let y=0;y<20;y++)for(let x=0;x<6;x++){c.fillStyle=((x+y)>>2)%2?'#ffffff':'#d9473b';c.fillRect(x,y,1,1)}c.fillStyle='#1d1a17';c.fillRect(0,20,6,4);c.fillStyle='#ffd23f';c.fillRect(1,21,4,1)});
  // Verkehrszeichen „Arbeitsstelle“ (Dreieck) und Erdhaufen mit Schaufel
  canv(sc,'bauschild',16,30,c=>{c.fillStyle='#8a96a3';c.fillRect(7,12,2,18);c.fillStyle='#d9473b';for(let y=0;y<13;y++){const w=Math.round(y*1.2)+1;c.fillRect(8-w/2|0,y,w|0||1,1)}
    c.fillStyle='#ffffff';for(let y=4;y<11;y++){const w=Math.round((y-4)*1.2)+1;c.fillRect(8-w/2|0,y,w|0||1,1)}c.fillStyle='#1d1a17';c.fillRect(7,6,2,1);c.fillRect(6,7,3,2);c.fillRect(5,9,6,1)});
  canv(sc,'erde',30,14,c=>{c.fillStyle='#6b4a2e';for(let y=0;y<14;y++){const w=Math.round(Math.sqrt(y/14)*30);c.fillRect(15-w/2|0,y,w,1)}c.fillStyle='#ffffff';c.fillRect(10,2,10,1);c.fillRect(8,4,4,1);
    c.fillStyle='#8a5a2b';c.fillRect(19,0,1,8);c.fillStyle='#8a96a3';c.fillRect(17,7,5,4)});
}
Level.prototype.makeBaustelle=function(){
  const S=this,B=BAU;
  [B.l+28,B.r-6].forEach(x=>S.add.image(x,GROUND,'bake').setOrigin(.5,1).setDepth(3));
  S.add.image(B.tB+20,GROUND,'erde').setOrigin(.5,1).setDepth(4);S.add.image(B.l+46,GROUND,'bauschild').setOrigin(.5,1).setDepth(4);
  // Schacht vorne im Gehweg: Erde, Wasserrohr mit Leck, Gitterrost oben
  const g=S.add.graphics().setDepth(5);g.fillStyle(0x3a2a1c).fillRect(B.fx-14,GROUND,28,26);g.fillStyle(0x5a3f28);for(let i=0;i<14;i++)g.fillRect(B.fx-13+(i*7)%26,GROUND+3+(i*5)%20,2,1);
  g.fillStyle(0x2f6fd6).fillRect(B.fx-14,GROUND+12,28,6);g.fillStyle(0x6fa0ef).fillRect(B.fx-14,GROUND+12,28,1);g.fillStyle(0x1d1a17).fillRect(B.fx-2,GROUND+12,4,2);
  g.fillStyle(0x5a6068).fillRect(B.fx-14,GROUND-1,28,3);g.fillStyle(0x1d1a17);for(let x=B.fx-12;x<B.fx+13;x+=3)g.fillRect(x,GROUND-1,1,2);
  // Absperrschranken: niedrig, man springt drüber
  for(const x of[B.l,B.r]){S.add.image(x,GROUND,'schranke').setOrigin(0,1).setDepth(9);const r=S.add.rectangle(x+16,GROUND-6,30,12);r.setVisible(false);S.solids.add(r)}
  S.bauLamp=[B.l+16,B.r+16].map(x=>S.add.rectangle(x,GROUND-16,4,2,0xffd23f).setDepth(9));
  S.techA=S.add.image(B.tA,GROUND,'techA2').setOrigin(.5,1).setDepth(6);S.techB=S.add.image(B.tB,GROUND,'techB2').setOrigin(.5,1).setDepth(6).setFlipX(true);
  S.fwarn=S.add.text(B.fx,GROUND-14,'!',{fontFamily:F,fontSize:'16px',color:'#ffd23f',stroke:'#1d1a17',strokeThickness:4}).setOrigin(.5,1).setDepth(41).setVisible(false);
  S.fontG=S.add.graphics().setDepth(11);S.fdrops=[];
  S.bau={ph:'off',t:BAU_T.off,h:0,n:0,greet:false,hitT:0};
  // Wassertropfen auf dem Display
  S.dropG=S.add.graphics().setScrollFactor(0).setDepth(46);S.drops=[];
};
Level.prototype.screenDrops=function(n,big){
  const S=this;for(let i=0;i<n;i++)S.drops.push({x:8+Math.random()*(GW-16),y:8+Math.random()*(GH-30),r:big?3+Math.random()*6:2+Math.random()*2.5,stick:.2+Math.random()*1.2,v:0,trail:0,life:3+Math.random()*2.5,wob:Math.random()*6})};
Level.prototype.techSay=function(who,txt,ms=1500){ // immer nur eine Blase pro Techniker, A etwas höher als B, damit sie sich nicht überdecken
  const S=this,t=who==='A'?S.techA:S.techB;S.techBub=S.techBub||{};const old=S.techBub[who];if(old){S.tweens.killTweensOf(old);old.destroy()}
  const y=who==='A'?GROUND-48:GROUND-28,b=S.add.text(t.x,y,txt,{fontFamily:F,fontSize:'5px',color:'#1d1a17',backgroundColor:'#ffffff',padding:{x:2,y:2},wordWrap:{width:90}}).setOrigin(.5,1).setDepth(12);S.techBub[who]=b;
  S.tweens.add({targets:b,y:y-4,alpha:{from:1,to:0},delay:ms-300,duration:300,onComplete:()=>{b.destroy();if(S.techBub[who]===b)S.techBub[who]=null}})};
Level.prototype.updBaustelle=function(dt,time){
  const S=this,B=BAU,b=S.bau,p=S.p,near=Math.abs(p.x-B.fx)<300;
  S.bauLamp.forEach((l,i)=>l.setFillStyle(Math.floor(time/300+i)%2?0xffd23f:0x7a5a10));
  if(!b.greet&&p.x>B.l-110&&p.x<B.l){b.greet=true;S.techSay('B','VORSICHT, BAUSTELLE! WIR HABEN DAS GLEICH.',2000)}
  b.hitT-=dt;b.t-=dt;
  if(b.ph==='off'){S.techA.setTexture('techA'+(Math.floor(time/250)%2?2:0));S.techB.setTexture('techB2');
    if(b.t<=0&&Math.abs(p.x-B.fx)<200){b.ph='warn';b.t=BAU_T.warn;snd(140,.25,'triangle',.06,-40);snd(110,.25,'triangle',.06,-30,.3);snd(160,.2,'triangle',.05,-50,.6);
      if(Math.random()<.6)S.techSay(Math.random()<.5?'A':'B',Phaser.Utils.Array.GetRandom(['OH-OH …','HÖRST DU DAS GLUCKERN?','MOMENT …','DAS KLINGT NICHT GUT.']),1000)}}
  else if(b.ph==='warn'){S.fwarn.setVisible(Math.floor(time/120)%2===0);S.techA.setTexture('techA2');
    if(Math.random()<.4)S.fdrops.push({x:B.fx+(Math.random()-.5)*8,y:GROUND-2,vx:(Math.random()-.5)*30,vy:-40-Math.random()*50,l:.5});
    if(b.t<=0){b.ph='spray';b.t=BAU_T.spray;S.fwarn.setVisible(false);b.n++;if(near){noise(BAU_T.spray,.05);snd(90,.3,'sawtooth',.04,60)}
      S.techA.setTexture('techA1');S.techB.setTexture('techB1');
      const pair=[['FALSCHES VENTIL!','ZU! ZUDREHEN!'],['WASSER MARSCH!','DAS WAR DER HAUPTHAHN!'],['UPS.','DAS STEHT SO NICHT IM PLAN!'],['ICH DREH JA SCHON!','LINKS RUM! LINKS!']][b.n%4];
      if(near&&b.hitT<=0){S.techSay('A',pair[0],1100);S.time.delayedCall(500,()=>S.techSay('B',pair[1],1100))}}}
  else if(b.ph==='spray'){const k=BAU_T.spray-b.t;b.h=Math.min(1,k/.2,b.t/.25)*112;
    for(let i=0;i<3;i++)S.fdrops.push({x:B.fx+(Math.random()-.5)*10,y:GROUND-b.h+4,vx:(Math.random()-.5)*110,vy:-30-Math.random()*70,l:1.2});
    // Treffer: Strahl erfasst die Figur
    if(b.h>16&&Math.abs(p.x-B.fx)<10&&p.body.bottom>GROUND-b.h&&S.inv<=0&&!S.done){
      S.hurt();if(S.hp>0)S.msg('PATSCHNASS! +15 S',1600);p.setVelocity((p.x<B.fx?-1:1)*150,-230);b.hitT=3;
      S.screenDrops(18,true);S.cameras.main.flash(160,170,215,255);snd(300,.4,'triangle',.06,-200);
      S.time.delayedCall(250,()=>S.techSay('A',Phaser.Utils.Array.GetRandom(['OH NEIN! ALLES OKAY?','TSCHULDIGUNG!!','DAS TUT UNS LEID!']),1600));
      S.time.delayedCall(900,()=>S.techSay('B',Phaser.Utils.Array.GetRandom(['BEI MINUS 4 GRAD …','HANDTUCH? HAB ICH NICHT.','WENIGSTENS FRISCH GEDUSCHT!']),1700));
      S.time.delayedCall(2200,()=>{if(!S.done){S.bubbleAt(S.p.x,S.p.y-24,'HATSCHI!',900);snd(900,.08,'square',.05,-500)}})}
    else if(Math.abs(p.x-B.fx)<60&&Math.random()<dt*3)S.screenDrops(1,false);
    if(b.t<=0){b.ph='off';b.t=BAU_T.off;b.h=0}}
  // Fontäne zeichnen
  const g=S.fontG;g.clear();
  if(b.ph==='spray'&&b.h>0){const top=GROUND-b.h;
    for(let y=top;y<GROUND;y+=2){const w=5+Math.sin(y*.3+time/40)*1.5+(GROUND-y<10?3:0);g.fillStyle(0x6fc3ff,.85).fillRect(B.fx-w,y,w*2,2);g.fillStyle(0xe8f8ff,.9).fillRect(B.fx-1+Math.round(Math.sin(y*.5+time/30)*2),y,2,2)}
    g.fillStyle(0xe8f8ff,.9);for(let i=0;i<6;i++){const a=time/90+i;g.fillCircle(B.fx+Math.cos(a)*8,top+Math.sin(a*1.3)*3,2+(i%2))}}
  for(let i=S.fdrops.length-1;i>=0;i--){const d=S.fdrops[i];d.vy+=500*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.l-=dt;if(d.y>GROUND||d.l<=0){S.fdrops.splice(i,1);continue}g.fillStyle(0xbfe6ff,.9).fillRect(d.x|0,d.y|0,2,2)}
};
Level.prototype.updDrops=function(dt){
  const S=this,g=S.dropG;g.clear();
  for(let i=S.drops.length-1;i>=0;i--){const d=S.drops[i];d.life-=dt;if(d.life<=0||d.y>GH+10){S.drops.splice(i,1);continue}
    d.stick-=dt;if(d.stick<=0){d.v=Math.min(26,d.v+18*dt*(d.r/4));const dy=d.v*dt;d.y+=dy;d.trail=Math.min(d.r*4,d.trail+dy);if(Math.random()<dt*.6)d.stick=.3+Math.random()*.6,d.v=0}
    const a=Math.min(1,d.life/1.2),x=d.x+Math.sin(d.y*.15+d.wob)*.6;
    if(d.trail>1){g.fillStyle(0xbfe6ff,.18*a).fillRect(x-d.r*.35,d.y-d.trail,d.r*.7,d.trail)}
    g.fillStyle(0x9fd4ff,.32*a).fillCircle(x,d.y,d.r);g.fillStyle(0x2f6fa6,.25*a).fillRect(x-d.r*.6,d.y+d.r*.5,d.r*1.2,Math.max(1,d.r*.3));
    g.fillStyle(0xffffff,.8*a).fillRect(x-d.r*.45,d.y-d.r*.55,Math.max(1,d.r*.35),Math.max(1,d.r*.35))}
};
