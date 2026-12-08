// FERspätet! – Kapitel 4: Die Pause
// Szene `Pause` (Schleichen in der Draufsicht).

// ================= KAPITEL 4: DIE PAUSE (Schleichen in der Draufsicht) =================
// Karte nach Luftbild (Norden oben): oben Straße „Auf dem Hilkenhohl“, links Fahrradkäfig und Sportplatz (Ascheplatz),
// Mitte Sporthalle, Aula, Hauptgebäude mit WC-Trakt und Laubengang, Schulhof; rechts Ostflügel mit Hüpfspiel und Kletterwürfel;
// unten MGH (andere Schule) und Mensa, dazwischen der MGH-Schulhof hinter einer Kette (tabu).
const PW=48,PH4=27,PT=16;
// Gebäude: r=[c0,r0,c1,r1] in Feldern, Dach- und Fassadenfarbe (Fassade = unterste Reihe, wie von schräg oben gesehen)
const PBUILD=[
  {ch:'K',r:[1,2,6,4],cage:1,name:'FAHRRADKÄFIG'},
  {ch:'H',r:[12,1,18,4],roof:'#4a4f58',fac:'#b8453a',name:'SPORTHALLE'},
  {ch:'H',r:[12,5,18,9],roof:'#555b65',fac:'#b8453a'},
  {ch:'#',r:[19,4,35,7],roof:'#4a4f58',fac:'#a9553f',name:'FER',wc:1},
  {ch:'#',r:[38,1,41,3],roof:'#4a4f58'},
  {ch:'#',r:[36,4,45,7],roof:'#555b65',fac:'#a9553f'},
  {ch:'#',r:[36,8,38,16],roof:'#4a4f58',fac:'#a9553f'},
  {ch:'#',r:[33,14,35,15],roof:'#555b65',fac:'#a9553f'},
  {ch:'A',r:[15,10,20,14],roof:'#5b6066',fac:'#b5523a',name:'AULA',clock:1},
  {ch:'M',r:[2,20,25,25],roof:'#62666d',fac:'#2f5fb0',name:'MGH'},
  {ch:'E',r:[35,18,45,25],roof:'#c9ced4',fac:'#e8e8e8',name:'MENSA',light:1},
];
const PMAP=(()=>{const g=[];for(let r=0;r<PH4;r++)g.push(Array(PW).fill('g'));
  const rect=(c0,r0,c1,r1,ch)=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)if(g[r]&&c>=0&&c<PW)g[r][c]=ch};
  const pts=(ch,list)=>{for(const[c,r]of list)g[r][c]=ch};
  rect(4,5,11,11,'r');                                   // Ascheplatz
  rect(13,10,14,18,'w');                                // Asphaltweg an der Sporthalle
  rect(15,15,20,15,'w');                                // Asphaltweg an der Aula entlang zum Schulhof
  pts('v',[[12,15],[12,16],[11,16],[11,17],[10,17],[9,17],[9,18],[8,18],[7,18],[7,19],[6,19],[5,19]]); // Schrägweg bis zum MGH (begehbar, als glatter Streifen gezeichnet)
  rect(21,9,32,17,'.');rect(33,16,35,17,'.');rect(36,17,38,17,'.');rect(26,18,34,20,'.'); // Schulhof + Durchgang zur Mensa
  rect(33,9,35,13,'d');                                  // dunkler Pflasterstreifen mit Hüpfspiel
  rect(20,8,35,8,'L');                                   // überdachter Laubengang vor dem WC-Trakt
  rect(39,11,44,16,'s');                                 // Sand um den Kletterwürfel
  for(const b of PBUILD)rect(...b.r,b.ch);
  rect(41,13,42,14,'W');                                 // Kletterwürfel
  rect(23,11,25,12,'P');rect(27,14,29,15,'P');           // Hochbeete mit Birken
  rect(22,16,23,16,'X');rect(30,16,31,16,'X');           // Tischtennisplatten
  rect(26,21,34,21,'k');rect(26,22,34,25,'m');           // Kette + MGH-Schulhof
  g[10][30]='o';                                         // bunter Kreis
  pts('T',[[26,9],[1,9],[1,14],[9,2],[22,2],[28,1],[33,2],[44,2],[45,9],[40,9],[46,16],[14,19],[17,18],[20,19],[23,18],[16,16],[19,16],[10,19]]);
  pts('b',[[4,6],[4,7],[2,11],[2,12],[22,9],[15,18],[18,19],[22,19],[25,19],[31,20],[44,17],[4,17],[12,19],[39,17]]);
  for(let c=0;c<PW;c++){g[0][c]='=';g[PH4-1][c]='=';}for(let r=0;r<PH4;r++){g[r][0]='=';g[r][PW-1]='=';}
  return g})();
const PSOLID=new Set(['#','H','A','M','E','K','W','T','P','X','k','m','=']);
const PBLOCK=new Set(['#','H','A','M','E','K','W','T','P','=']); // versperrt den Blick der Aufsichten
const PZONE=24; // halbe Kantenlänge der Handy-Ecken-Zone in Pixeln (3×3 Felder)
const PSPOTS=[{c:2,r:6,name:'SPORTPLATZ-ECKE'},{c:20,r:9,name:'LAUBENGANG-ECKE'},{c:33,r:19,name:'ECKE ZUR MENSA'},{c:2,r:19,name:'MGH-ECKE'}];
const PSTART={c:41,r:9}; // Start und Neustart: Wiese hinter dem Ostflügel beim Kletterwürfel
const PGUARDS=[[[5,8],[5,12],[11,12],[11,8]],[[12,16],[3,16],[12,13]],   // Sportplatz (dreht sich bei [3,16] Richtung MGH-Ecke)
  [[22,10],[31,10],[31,13],[22,13]],[[21,17],[29,17]],                    // Schulhof
  [[23,8],[28,8]],[[30,8],[35,8],[35,12]],                                // Laubengang
  [[27,20],[30,20]]];                                                     // an der Kette zum MGH
window.__zsMap={get m(){return PMAP},get s(){return PSOLID},get p(){return PSPOTS}};
function makeTextures6(sc){
  canv(sc,'pausemap',PW*PT,PH4*PT,c=>{const R=rng(77),rnd=n=>Math.floor(R()*n);
    const snow=(x,y,n)=>{c.fillStyle='#f4f8ff';for(let i=0;i<n;i++)c.fillRect(x+rnd(15),y+rnd(15),2,1)};
    const BASE={g:'#5d8a4e',v:'#5d8a4e',b:'#5d8a4e',T:'#5d8a4e',r:'#b5603f',w:'#a7a49c','.':'#c39a82',P:'#c39a82',X:'#c39a82',o:'#c39a82',d:'#6b6662',L:'#8a929c',s:'#e3cf98',W:'#e3cf98',k:'#c39a82',m:'#9aa3ad','=':'#3a5a3a'};
    for(let r=0;r<PH4;r++)for(let q=0;q<PW;q++){const x=q*PT,y=r*PT,ch=PMAP[r][q];c.fillStyle=BASE[ch]||'#4a4f58';c.fillRect(x,y,PT,PT);
      if(ch==='g'||ch==='v'||ch==='b'||ch==='T'){for(let i=0;i<5;i++){c.fillStyle=R()<.5?'#6b9a5a':'#4f7a42';c.fillRect(x+rnd(15),y+rnd(15),1,2)}snow(x,y,3)}
      if(ch==='r'){c.fillStyle='#c4704f';for(let i=0;i<4;i++)c.fillRect(x+rnd(15),y+rnd(15),1,1);if(R()<.22){c.fillStyle='#7a8a4e';c.fillRect(x+rnd(8),y+rnd(8),6+rnd(6),4+rnd(5))}}
      if(ch==='.'||ch==='P'||ch==='X'||ch==='o'||ch==='k'){c.fillStyle='#b48b74';for(let k=0;k<PT;k+=4){c.fillRect(x+((k+r*4)%PT),y+k,3,1)}if(R()<.15)snow(x,y,1)}
      if(ch==='d'){c.fillStyle='#5f5a57';for(let k=0;k<PT;k+=4)c.fillRect(x+((k+r*4)%PT),y+k,3,1)}
      if(ch==='w'){c.fillStyle='#96938b';c.fillRect(x,y+((q+r)%2)*8,PT,1)}
      if(ch==='m'){c.fillStyle='#8a929c';c.fillRect(x,y,PT,1);c.fillRect(x+((r%2)*8),y,1,PT)}
      if(ch==='s'||ch==='W'){c.fillStyle='#cdb87f';c.fillRect(x+rnd(14),y+rnd(14),2,1)}
      if(ch==='L'){c.fillStyle='#a7aeb6';c.fillRect(x,y,PT,3);c.fillStyle='#6a727c';c.fillRect(x,y+PT-2,PT,2);if(q%2===0){c.fillStyle='#4a5058';c.fillRect(x+7,y+PT-5,3,5)}}
      if(ch==='='){c.fillStyle='#4f7a42';c.fillRect(x+2,y+2,PT-4,PT-4);c.fillStyle='#f4f8ff';c.fillRect(x+3,y+2,6,2)}}
    // Schrägweg vom Weg an der Sporthalle bis zum MGH als glatter Asphaltstreifen
    c.lineCap='butt';c.strokeStyle='#96938b';c.lineWidth=22;c.beginPath();c.moveTo(13*PT+2,15*PT+4);c.lineTo(5*PT,20*PT);c.stroke();c.strokeStyle='#a7a49c';c.lineWidth=18;c.beginPath();c.moveTo(13*PT+2,15*PT+4);c.lineTo(5*PT,20*PT);c.stroke();
    // Gebäude: Dach mit Schnee, Fassade unten, Namen
    for(const b of PBUILD){const[c0,r0,c1,r1]=b.r,x=c0*PT,y=r0*PT,w=(c1-c0+1)*PT,h=(r1-r0+1)*PT;
      if(b.cage){c.fillStyle='#7d8691';c.fillRect(x,y,w,h);c.fillStyle='#9aa3ad';c.fillRect(x+2,y+2,w-4,h-4);c.fillStyle='#5f6b77';for(let k=4;k<w;k+=6)c.fillRect(x+k,y,1,h);for(let k=4;k<h;k+=6)c.fillRect(x,y+k,w,1);
        for(let k=0;k<6;k++){const bx=x+8+k*14,by=y+h-16;c.strokeStyle='#1d1a17';c.lineWidth=1;c.beginPath();c.arc(bx,by+8,3,0,7);c.arc(bx+8,by+8,3,0,7);c.stroke();c.fillStyle=['#d9473b','#2f6fd6','#3fa66b'][k%3];c.fillRect(bx,by+4,8,2)}
        mt(c,b.name,x+4,y+4,'#1d1a17');continue}
      c.fillStyle=b.roof;c.fillRect(x,y,w,h);c.fillStyle=shade(b.roof,b.light?-.12:.12);for(let k=6;k<w;k+=10)c.fillRect(x+k,y,1,h-8);
      c.fillStyle=shade(b.roof,-.35);c.fillRect(x,y,w,1);c.fillRect(x,y,1,h);c.fillRect(x+w-1,y,1,h);
      c.fillStyle='#f4f8ff';for(let i=0;i<w*h/180;i++)c.fillRect(x+2+rnd(w-6),y+2+rnd(h-12),3,1);
      if(b.fac){c.fillStyle=b.fac;c.fillRect(x,y+h-8,w,8);c.fillStyle=b.light?'#7d8691':'#2a3442';for(let k=4;k<w-4;k+=8)c.fillRect(x+k,y+h-6,5,4);
        if(b.fac==='#2f5fb0'){c.fillStyle='#9aa3ad';c.fillRect(x,y+h-8,w,2)}}
      if(b.clock){const cx=x+w/2,cy=y+h-12;c.fillStyle='#f4f4f4';c.beginPath();c.arc(cx,cy,5,0,7);c.fill();c.strokeStyle='#1d1a17';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx,cy-4);c.moveTo(cx,cy);c.lineTo(cx+3,cy);c.stroke();c.fillStyle='#b8453a';c.fillRect(cx-4,y+h-8,8,8)}
      if(b.name){const tc=b.light?'#1d1a17':'#fff',sh=b.light?'#f4f4f4':'#1d1a17',lab=(t,lx,ly,col,k=1)=>{for(const[ox,oy]of[[1,0],[-1,0],[0,1],[0,-1]])mt(c,t,lx+ox,ly+oy,sh,k);mt(c,t,lx,ly,col,k)};
        if(b.wc){lab(b.name,x+8,y+6,tc,2);lab('WC',x+w/2-7,y+h-20,'#ffd23f',2)}else{const k=b.name.length<=6?2:1;lab(b.name,x+w/2-mw(b.name,k)/2,y+h/2-6,tc,k)}}}
    // Ascheplatz: zwei Tore, Basketballkorb
    for(const gx of[4*PT+2,12*PT-4]){c.fillStyle='#f4f4f4';c.fillRect(gx,7*PT+4,2,PT*2);c.fillRect(gx-(gx<100?0:4),7*PT+4,6,2);c.fillRect(gx-(gx<100?0:4),9*PT+2,6,2)}
    c.fillStyle='#3a3f48';c.fillRect(13*PT+3,12*PT+4,2,10);c.fillStyle='#f4f4f4';c.fillRect(13*PT,12*PT,8,5);c.fillStyle='#e8762b';c.fillRect(13*PT+2,12*PT+5,4,1);
    // Bäume, Büsche, Hochbeete, Tischtennis, Kletterwürfel
    for(let r=0;r<PH4;r++)for(let q=0;q<PW;q++){const x=q*PT,y=r*PT,ch=PMAP[r][q];
      if(ch==='T'){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(x+10,y+11,9,0,7);c.fill();c.fillStyle='#7a6450';c.beginPath();c.arc(x+8,y+8,8,0,7);c.fill();c.strokeStyle='#4a3a2a';c.lineWidth=1;for(let k=0;k<6;k++){const a2=k*Math.PI/3;c.beginPath();c.moveTo(x+8,y+8);c.lineTo(x+8+Math.cos(a2)*7,y+8+Math.sin(a2)*7);c.stroke()}c.fillStyle='#5a4030';c.fillRect(x+7,y+7,3,3);c.fillStyle='#f4f8ff';c.fillRect(x+3,y+4,4,2);c.fillRect(x+10,y+10,4,2)}
      if(ch==='b'){c.fillStyle='#2f5a2a';c.beginPath();c.arc(x+8,y+8,8,0,7);c.fill();c.fillStyle='#3f7a3a';c.beginPath();c.arc(x+6,y+6,5,0,7);c.fill();c.fillStyle='#f4f8ff';c.fillRect(x+4,y+3,4,1)}
      if(ch==='X'&&PMAP[r][q-1]!=='X'){c.fillStyle='#8a929c';c.fillRect(x+2,y+3,28,10);c.fillStyle='#5f6b77';c.fillRect(x+2,y+11,28,2);c.fillStyle='#f4f4f4';c.fillRect(x+15,y+3,2,8)}
      if(ch==='W'&&PMAP[r][q-1]!=='W'&&(PMAP[r-1]||[])[q]!=='W'){c.fillStyle='#2f6fd6';c.fillRect(x+2,y+2,28,28);c.fillStyle='#e3cf98';c.fillRect(x+6,y+6,20,20);c.fillStyle='#2f6fd6';c.fillRect(x+15,y+2,2,28);c.fillRect(x+2,y+15,28,2);
        for(const[hx,hy,col]of[[5,9,'#d9473b'],[22,5,'#ffd23f'],[9,22,'#3fa66b'],[24,20,'#d9473b'],[12,13,'#ffd23f']]){c.fillStyle=col;c.fillRect(x+hx,y+hy,3,3)}}}
    // Hochbeete: Steinrand, Gräser, Birken
    for(const[c0,r0,c1,r1]of[[23,11,25,12],[27,14,29,15]]){const x=c0*PT,y=r0*PT,w=(c1-c0+1)*PT,h=(r1-r0+1)*PT;c.fillStyle='#8f877a';c.fillRect(x,y,w,h);c.fillStyle='#6b5a44';c.fillRect(x+3,y+3,w-6,h-6);
      c.fillStyle='#a69d8e';for(let k=0;k<w;k+=6){c.fillRect(x+k,y,4,2);c.fillRect(x+k,y+h-2,4,2)}for(let k=0;k<h;k+=6){c.fillRect(x,y+k,2,4);c.fillRect(x+w-2,y+k,2,4)}
      c.fillStyle='#c9b27a';for(let i=0;i<10;i++)c.fillRect(x+4+rnd(w-8),y+4+rnd(h-10),1,4);
      for(const bx of[x+12,x+w-14]){c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.arc(bx+3,y+h/2+3,8,0,7);c.fill();c.fillStyle='#b8a68a';c.beginPath();c.arc(bx,y+h/2,8,0,7);c.fill();c.fillStyle='#f4f4f4';c.fillRect(bx-1,y+h/2-1,3,3);c.fillStyle='#1d1a17';c.fillRect(bx,y+h/2,1,1)}}
    // bunter Kreis (Viertel rot/gelb/blau/grün mit weißem Rand)
    {const cx=30*PT+8,cy=10*PT+8;['#d9473b','#ffd23f','#2f6fd6','#3fa66b'].forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,13,i*Math.PI/2,(i+1)*Math.PI/2);c.fill()});c.strokeStyle='#f4f4f4';c.lineWidth=1;c.beginPath();c.arc(cx,cy,13,0,7);c.stroke();c.beginPath();c.moveTo(cx-13,cy);c.lineTo(cx+13,cy);c.moveTo(cx,cy-13);c.lineTo(cx,cy+13);c.stroke()}
    // Hüpfspiel 1–10 auf dem dunklen Streifen
    {const cols=['#d9473b','#2f6fd6','#ffd23f'];for(let i=0;i<10;i++){const x=33*PT+12+(i%2)*22,y=9*PT+8+Math.floor(i/2)*14;c.fillStyle=cols[i%3];c.beginPath();c.arc(x,y,5,0,7);c.fill();mt(c,String((i+1)%10),x-1,y-2,'#fff')}c.fillStyle='#9fd8e8';c.fillRect(33*PT+16,9*PT+8,1,58)}
    // Kette zum MGH: Pfosten, rot-weiße Kette
    {const y=21*PT+8;for(let x=26*PT;x<35*PT;x+=4){c.fillStyle=(x/4)%2?'#d9473b':'#f4f4f4';c.fillRect(x,y+Math.round(Math.sin((x-26*PT)/(9*PT)*Math.PI*3)*2),3,2)}for(const px of[26*PT+2,30*PT+8,35*PT-4]){c.fillStyle='#3a3f48';c.fillRect(px,y-6,3,12)}}
    // Beschriftungen
    mt(c,'SPORTPLATZ',5*PT,5*PT+3,'#fff');mt(c,'LAUBENGANG',26*PT,8*PT+6,'#1d1a17');mt(c,'SCHULHOF',24*PT,13*PT+6,'#5a3a2a');
    mt(c,'KLETTERWÜRFEL',39*PT+4,16*PT+8,'#5a4a2a');mt(c,'SCHULHOF MGH',27*PT,22*PT+6,'#1d1a17');mt(c,'BETRETEN VERBOTEN',26*PT+4,24*PT,'#d9473b');
    mt(c,'AUF DEM HILKENHOHL',20*PT,4,'#ffd23f');
  });
  pix(sc,'guard',['...hhhh...','..hhhhhh..','.yyhsshyy.','yyyyyyyyyy','yyy.yy.yyy','yyyyyyyyyy','.yyyyyyyy.','..pp..pp..'],{h:'#5a4030',s:'#f2c6a0',y:'#ffd23f',p:'#2a2f45'});
  pix(sc,'phoneI',['kkkkk','kbbbk','kbwbk','kbbbk','kbbbk','kkwkk'],{k:'#1d1a17',b:'#9fd8ff',w:'#fff'});
  pix(sc,'fball',['.kwwk.','kwwwwk','wwkkww','wwkkww','kwwwwk','.kwwk.'],{k:'#1d1a17',w:'#f4f4f4'});
  pix(sc,'boerek',['..yyyyyyy..','.yYyYyYyYy.','yYyyYyyYyYy','.yYyYyYyYy.','..yyyyyyy..'],{y:'#f0c060',Y:'#c4893a'});
  pix(sc,'durst',['.kkkk.','kooook','kowwok','kooook','kooook','kkkkkk'],{k:'#1d1a17',o:'#f28c28',w:'#fff'});
}

class Pause extends Phaser.Scene{
  constructor(){super('pause')}
  create(){
    const S=this;S.gsec=6300;S.hp=3;S.parts=0;S.caughtN=0;S.susp=0;S.dialog=null;S.paused=false;S.dbox=null;S.typeEv=null;S.running=false;S.boost=0;S.hasDurst=false;S.drinkT=0;S.distract=0;S.inv=0;S.prevA=false;S.phoneT=0;S.suspN=0;S.bonus=0;S.hasBall=false;S.bolzDone=false;S.bolzRes=null;S.ballSpr=null;window.__zsPaused=false;
    S.add.image(0,0,'pausemap').setOrigin(0);
    // Handy-Ecken: leuchtende Bodenzone (3×3 Felder), hüpfendes Handy, Schild „HANDY-ECKE“
    S.zoneG=S.add.graphics().setDepth(3);S.arrowG=S.add.graphics().setScrollFactor(0).setDepth(48);
    S.spots=PSPOTS.map(sp=>{const x=sp.c*PT+8,y=sp.r*PT+8;const m=S.add.image(x,y-2,'phoneI').setScale(2).setDepth(7);S.tweens.add({targets:m,y:y-7,duration:450,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
      const up=y>3*PT;const lbl=S.add.text(x,up?y-PZONE-2:y+PZONE+2,'HANDY-ECKE',{fontFamily:F,fontSize:'5px',color:'#fff',backgroundColor:'#1f4fa0',padding:{x:2,y:2}}).setOrigin(.5,up?1:0).setDepth(7);return{...sp,x,y,prog:0,done:false,m,lbl}});
    S.items=[{k:'fball',x:46*PT+8,y:22*PT+8},{k:'boerek',x:44*PT+8,y:12*PT+8},{k:'durst',x:9*PT+8,y:17*PT+8},{k:'durst',x:34*PT+8,y:17*PT+8}].map(o=>{o.spr=S.add.image(o.x,o.y,o.k).setDepth(4);S.tweens.add({targets:o.spr,y:o.y-2,duration:500,yoyo:true,repeat:-1});return o});
    S.cones=S.add.graphics().setDepth(6);
    S.guards=PGUARDS.map((path,i)=>{const[c,r]=path[0];const g={path,wi:1,x:c*PT+8,y:r*PT+8,ang:0,wait:0,spr:S.add.image(c*PT+8,r*PT+8,'guard').setDepth(8),q:S.add.text(0,0,'',{fontFamily:F,fontSize:'6px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:2,y:1}}).setOrigin(.5,1).setDepth(20).setVisible(false)};return g});
    S.p={x:PSTART.c*PT+8,y:PSTART.r*PT+8,spr:S.add.image(PSTART.c*PT+8,PSTART.r*PT+8,'topP').setDepth(9)};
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
    play('pause');
    S.startDialog([['','KAPITEL 4: DIE PAUSE'],['','09:35 Uhr. Gong! Große Pause. Draußen liegt Schnee.'],['DU','Nächste Stunde Mathearbeit … und ich hab nichts gelernt.'],['DU','Die KI auf meinem Handy könnte mir einen Spickzettel bauen. Aber Handys sind auf dem Schulhof verboten.'],['DU','Also ab in die Ecken, wo keine Aufsicht hinguckt: hinten am Sportplatz beim Fahrradkäfig …'],['DU','… ganz hinten im Laubengang an der Aula und an der Ecke zur Mensa.'],['DU','Und ganz hinten links am MGH verstecken sich auch immer welche.'],['DU','Nur nicht rüber auf den Schulhof vom MGH. Da ist sowieso die Kette gespannt.'],['','Halte an jeder Handy-Ecke B gedrückt, bis der Spickzettel-Teil geladen ist.'],['','Bleib aus den gelben Blickfeldern der Aufsichten! Mit Handy heißt es sofort: Handy weg! Ohne Handy füllt sich der VERDACHT-Balken schnell.'],['','Handy weg oder Verdacht voll kostet ein Herz. Sind alle drei weg, ist die Pause vorbei.'],['','In Büschen bist du unsichtbar. Den Durstlöscher trinkst du mit A aus.'],['','Der Knall lenkt alle Aufsichten in der Nähe ab. Der Gong kommt um 09:50.']],()=>{S.running=true;play('pause')});
  }
  solidAt(x,y){const c=Math.floor(x/PT),r=Math.floor(y/PT);if(r<0||c<0||r>=PH4||c>=PW)return true;return PSOLID.has(PMAP[r][c])}
  tileAt(x,y){const c=Math.floor(x/PT),r=Math.floor(y/PT);return(PMAP[r]||[])[c]}
  move(o,dx,dy){const h=4;if(dx){const nx=o.x+dx;if(!this.solidAt(nx+Math.sign(dx)*h,o.y-h)&&!this.solidAt(nx+Math.sign(dx)*h,o.y+h))o.x=nx}if(dy){const ny=o.y+dy;if(!this.solidAt(o.x-h,ny+Math.sign(dy)*h)&&!this.solidAt(o.x+h,ny+Math.sign(dy)*h))o.y=ny}}
  los(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/5);for(let i=1;i<n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,ch=this.tileAt(x,y);if(PBLOCK.has(ch))return false}return true}
  sees(g){const S=this;if(g.dist>0)return false;const p=S.p,dx=p.x-g.x,dy=p.y-g.y,d=Math.hypot(dx,dy);if(d>78)return false;let a=Math.atan2(dy,dx)-g.ang;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>0.55)return false;if(S.tileAt(p.x,p.y)==='b')return false;return S.los(g.x,g.y,p.x,p.y)}
  msg(s,ms=1200){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);if(ms<99999)this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  shout(g,s,ms=1200){g.q.setText(s).setVisible(true);if(g.qEv)g.qEv.remove();g.qEv=this.time.delayedCall(ms,()=>g.q.setVisible(false))}
  caught(g){
    const S=this;if(S.inv>0)return;S.hp--;S.caughtN++;S.inv=2.5;S.phoneT=0;for(const sp of S.spots)if(!sp.done)sp.prog=0;S.shout(g,'HANDY HER!',1500);S.cameras.main.shake(200,.01);snd(1400,.15,'square',.06);snd(1400,.15,'square',.06,0,.2);S.gsec+=30;
    if(S.hp<=0){S.running=false;S.startDialog([['AUFSICHT','So. Das Handy kannst du dir nach der Schule bei der Schulleitung abholen.'],['DU','Neeeein!'],['','Kapitel 4 nochmal! Diesmal unauffälliger.']],()=>S.scene.restart());return}
    S.msg('ERWISCHT! HANDY WEG. +30 S',1500);S.p.x=PSTART.c*PT+8;S.p.y=PSTART.r*PT+8}
  // Geheimlevel Bolzplatz: mit dem Fußball zu einem Tor auf dem Ascheplatz
  enterBolz(){const S=this;S.bolzDone=true;S.running=false;S.msg('GEHEIMLEVEL!',1200);snd(523,.1);snd(784,.1,'square',.06,0,.1);snd(1046,.2,'square',.06,0,.2);
    S.startDialog([['','Auf dem Bolzplatz hängen ein paar aus der 9b rum. Ohne Ball.'],['9B','Ey, du hast ja einen Ball! Drei gegen drei, bis die Aufsicht pfeift?'],['DU','Na gut. Aber nur ganz kurz …']],()=>{
      S.time.delayedCall(10,()=>{S.scene.pause();S.scene.launch('bolz')})})}
  onBolz(r){const S=this;S.bonus=(S.bonus||0)+r.points;S.bolzRes=r;S.hasBall=false;if(S.ballSpr){S.ballSpr.destroy();S.ballSpr=null}S.gsec+=120;
    S.msg(r.us>r.them?'SIEG! ZWEI MINUTEN SPÄTER …':'ZWEI MINUTEN SPÄTER …',1800);S.running=true;play('pause')}
  bang(){const S=this;S.msg('KNALL!',900);noise(.4,.25);snd(90,.4,'sawtooth',.1,-40);S.cameras.main.shake(250,.012);
    for(const g of S.guards){const d=Math.hypot(g.x-S.p.x,g.y-S.p.y);if(d<200){g.dist=4.5;g.ang=Math.atan2(S.p.y-g.y,S.p.x-g.x)+Math.PI;S.shout(g,'WAS WAR DAS?!',1600)}}
    const r=S.add.circle(S.p.x,S.p.y,6,0xffffff,0).setStrokeStyle(2,0xffffff).setDepth(15);S.tweens.add({targets:r,radius:120,alpha:0,duration:600,onComplete:()=>r.destroy()})}
  finish(full){
    const S=this;S.running=false;S.ui.clear();S.tPhone.setText('');play(null);
    const lines=full?[['','Spickzettel komplett! Die KI hat geliefert:'],['HANDY','Binomische Formeln: (a+b)² = a² + 2ab + b². Satz des Pythagoras: a² + b² = c².'],['HANDY','Prozentwert: W = G · p : 100. Volumen Quader: V = a · b · c.'],['DU','Perfekt. Jetzt nur noch unbemerkt in die Mathearbeit …'],['','GONG! Die Pause ist vorbei.']]
      :[['','GONG! Die Pause ist vorbei.'],['DU',`Mist, der Spickzettel ist nur zu ${S.parts} von ${PSPOTS.length} fertig …`],['DU','Na ja. Vielleicht hätte ich einfach lernen sollen.']];
    [523,659,784].forEach((f,i)=>snd(f,.15,'square',.05,0,i*.12));
    S.startDialog(lines,()=>{const left=Math.max(0,7200-S.gsec),pts=Math.max(0,S.parts*300+(full?600:0)+Math.round(left*1.5)-S.caughtN*150-S.suspN*50)+(S.bonus||0);addScore(S,4,pts);S.registry.set('k4',{parts:S.parts,time:S.gsec});
      S.scene.start('end',{ch:4,pts,arrival:S.gsec,parts:S.parts,caught:S.caughtN,susp:S.suspN,bolz:S.bolzRes||null})});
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
    S.tInfo.setText(`SPICKZETTEL ${S.parts}/${PSPOTS.length}`);S.tTime.setText(fmt(S.gsec)+' / GONG 09:50').setColor(S.gsec>6900?'#ff6b5e':'#fff');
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
    if(S.hasBall){if(!S.ballSpr)S.ballSpr=S.add.image(0,0,'fball').setDepth(8);const bob=Math.abs(Math.sin(time/120))*2;S.ballSpr.setPosition(Math.round(S.p.x+(vx<0?-6:6)),Math.round(S.p.y+5-bob));
      for(const gx of[4*PT+8,11*PT+8])if(!S.bolzDone&&Math.abs(S.p.x-gx)<14&&Math.abs(S.p.y-(8*PT+8))<22){S.enterBolz();return}}
    S.ui.clear();S.tPhone.setText('').setColor('#1d1a17');
    if(spot&&!bDown){S.ui.fillStyle(0x1f4fa0).fillRect(GW/2-100,137,200,15).lineStyle(2,0xffffff).strokeRect(GW/2-100,137,200,15);S.tPhone.setColor('#fff').setY(145).setText((S.touch?'B':'X')+' HALTEN: SPICKZETTEL LADEN')}
    if(bDown&&spot){spot.prog+=dt/3;const w=204;S.ui.fillStyle(0xf4f4f4).fillRect(GW/2-w/2-4,136,w+8,28).lineStyle(2,0x1d1a17).strokeRect(GW/2-w/2-4,136,w+8,28).fillStyle(0xdddddd).fillRect(GW/2-w/2,154,w,5).fillStyle(0x2f6fd6).fillRect(GW/2-w/2,154,w*Math.min(1,spot.prog),5);
      S.tPhone.setText(['KI: Mach mir einen Spickzettel …','KI: Schreibe Formeln …','KI: Fast fertig …'][Math.min(2,Math.floor(spot.prog*3))]).setY(144);
      if(Math.floor(time/200)%2)snd(1500,.02,'square',.015);
      if(spot.prog>=1){spot.done=true;S.parts++;spot.m.destroy();spot.lbl.setText('ERLEDIGT').setBackgroundColor('#3fa66b');S.msg(`SPICKZETTEL-TEIL ${S.parts}/${PSPOTS.length}!`,1300);[784,988,1175].forEach((f,i)=>snd(f,.08,'square',.05,0,i*.07));if(S.parts>=PSPOTS.length){S.finish(true);return}}}
    else if(bDown&&!spot&&!S.noSpotMsg){S.noSpotMsg=true;S.msg('HIER IST ES ZU RISKANT!',900);S.time.delayedCall(1200,()=>S.noSpotMsg=false)}
    // Items
    for(const it of S.items){if(it.got)continue;if(Math.hypot(it.x-S.p.x,it.y-S.p.y)<10){it.got=true;it.spr.destroy();
      if(it.k==='fball'){S.hasBall=true;S.msg('EIN FUSSBALL! AB ZUM BOLZPLATZ-TOR!',1800);snd(300,.08,'square',.05);snd(450,.1,'square',.05,0,.08);continue}
      if(it.k==='boerek'){S.boost=8;S.msg('BÖREK-KÄSESTANGE! TURBO!',1200);snd(400,.3,'sawtooth',.06,600)}else{S.hasDurst=true;S.msg('DURSTLÖSCHER! A HALTEN ZUM AUSTRINKEN',1600);snd(700,.1,'square',.05)}}}
    // Aufsichten
    let seen=false;
    for(const gd of S.guards){
      if(gd.dist>0){gd.dist-=dt}else if(gd.wait>0){gd.wait-=dt;gd.ang+=dt*1.6*(gd.wi%2?1:-1)}
      else{const[c,r]=gd.path[gd.wi],tx=c*PT+8,ty=r*PT+8,dx=tx-gd.x,dy=ty-gd.y,d=Math.hypot(dx,dy);
        if(d<1.5){gd.wi=(gd.wi+1)%gd.path.length;gd.wait=1+Math.random()*.8}else{const sp2=26;gd.x+=dx/d*Math.min(d,sp2*dt);gd.y+=dy/d*Math.min(d,sp2*dt);const ta=Math.atan2(dy,dx);let da=ta-gd.ang;da=Math.atan2(Math.sin(da),Math.cos(da));gd.ang+=da*Math.min(1,dt*6)}}
      gd.spr.setPosition(Math.round(gd.x),Math.round(gd.y));gd.q.setPosition(gd.x,gd.y-9);
      if(S.inv<=0&&S.sees(gd)){seen=true;if(S.phoneOut){S.caught(gd);break}if(S.susp<5)S.shout(gd,'HM?',800)}}
    if(seen&&!S.phoneOut)S.susp=Math.min(100,S.susp+dt*70);else S.susp=Math.max(0,S.susp-dt*10);   // strenger: gut eine Sekunde im Blickkegel reicht
    if(S.susp>=100){S.susp=0;S.suspN++;S.gsec+=30;S.hp--;S.cameras.main.shake(150,.008);snd(1400,.15,'square',.06);
      if(S.hp<=0){S.running=false;S.startDialog([['AUFSICHT','Du schleichst hier schon die ganze Pause rum. Ab zu mir, bis es gongt!'],['DU','Mist …'],['','Kapitel 4 nochmal! Diesmal unauffälliger.']],()=>S.scene.restart());return}
      S.msg('„WAS SCHLEICHST DU HIER RUM?“ +30 S',1600);S.p.x=PSTART.c*PT+8;S.p.y=PSTART.r*PT+8;S.inv=1.5}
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
      for(let i=0;i<=10;i++){const a=gd.ang-0.55+1.1*i/10;let L=78;for(let d=6;d<=78;d+=6){const ch=S.tileAt(gd.x+Math.cos(a)*d,gd.y+Math.sin(a)*d);if(PBLOCK.has(ch)){L=d;break}}pts.push({x:gd.x+Math.cos(a)*L,y:gd.y+Math.sin(a)*L})}
      g.fillPoints(pts,true)}
  }
}
for(const m of['startDialog','showLine','advance'])Pause.prototype[m]=Level.prototype[m];
