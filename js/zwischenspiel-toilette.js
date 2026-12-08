// FERspätet! – Zwischenspiel: Der Toilettenschlüssel
// Szene `Klo` (Lauf-Level, Flur in Pseudo-3D, Figur von hinten). Nach Kapitel 3: In B121 nach dem Schlüssel fragen,
// dann durch den B-Trakt zur Toilette am Ende (Zettel: „stark verdreckt“), durch die Glastür hinten rechts in den
// C-Trakt bis zur Toilette gegenüber der Turnhalle. ◀ ▶ Spur wechseln, A springen (über Müll und nassen Boden),
// B „DARF ICH MAL?“ (Leute gehen zur Seite). Zusammenstöße kosten Zeit und füllen das DRINGEND-Meter.

// ================= ZWISCHENSPIEL: DER TOILETTENSCHLÜSSEL =================
// Projektion: Welt-Einheiten, x quer (0 = Mitte), y Höhe, z Entfernung vor der Kamera
// Tiefe der Sprites nach Entfernung: 10…60, also unter dem Dialogkasten (70)
const KD=r=>10+50*(1-Math.max(0,Math.min(r,KL.FAR))/KL.FAR);
const KL={F:150,H0:96,CAM:3.4,ZP:5,HW:3.4,CH:5.6,ZN:1.2,FAR:260,LANE:2.2};
// Abschnitte: Länge, Tempo, Hindernisse [z, Art] und Fünftklässler von hinten (bei Spielerposition)
const KLO_SEC=[null,
  {name:'B-TRAKT',L:180,v:9,stop:6,
   obs:[[22,'muell'],[36,'gruppe'],[52,'tuer'],[64,'muell'],[88,'lehrer'],[98,'muell2'],[112,'haus'],[128,'gruppe3'],[144,'tuer'],[156,'muell2']],
   run:[70,135]},
  {name:'C-TRAKT',L:220,v:10.5,stop:12,
   obs:[[18,'muell'],[32,'wischen'],[50,'gruppe'],[64,'tuer'],[86,'lehrer'],[96,'muell2'],[110,'haus'],[126,'wischen'],[144,'gruppe3'],[158,'muell'],[172,'tuer'],[192,'lehrer'],[198,'muell2']],
   run:[58,120,168]}];

function makeTexturesKlo(sc){
  // Spielfigur von hinten (rote Haare, blaue Jacke, oranger Rucksack, gelber Schal)
  const PB={h:'#d9473b',w:'#f4f4f4',s:'#f2c6a0',n:'#ffd23f',j:'#2f6fd6',b:'#f28c28',B:'#c96a14',p:'#2a2f45',k:'#1d1a17'};
  const back=['.....ww.....','....hhhh....','...hhhhhh...','...hhhhhh...','..shhhhhhs..','...hhhhhh...','....hhhh....','..nnnnnnnn..','.jjbbbbbbjj.','.jjbBBBBbjj.','.jjbbbbbbjj.','.sjbBBBBbjs.','.s.bbbbbb.s.','...jjjjjj...','...pppppp...'];
  pix(sc,'kp1',[...back,'...pp..pp...','...pp..pp...','...pp..kkk..','..kkk.......'],PB);
  pix(sc,'kp2',[...back,'...pp..pp...','...pp..pp...','..kkk..pp...','.......kkk..'],PB);
  pix(sc,'kpj',[...back,'...pp..pp...','..pp....pp..','..kk....kk..','............'],PB);
  // Mitschüler (erfundene Figuren) von vorne und von hinten
  const SP=[{H:'#3a2a1e',s:'#f2c6a0',t:'#d9473b',p:'#2a2f45'},{H:'#e0b050',s:'#e8b890',t:'#3fa06a',p:'#4a5a7a'},{H:'#1d1a17',s:'#8a5a3a',t:'#8a5fc4',p:'#3a3f48'},{H:'#6a3a20',s:'#c68a5e',t:'#e8a020',p:'#2a2f45'}];
  const front=['....HHHH....','...HHHHHH...','...HssssH...','...sesses...','...ssssss...','....smms....','.....ss.....','..tttttttt..','.tttttttttt.','.tt.tttt.tt.','.tt.tttt.tt.','.ss.tttt.ss.','....tttt....','...pppppp...','...pp..pp...','...pp..pp...','...pp..pp...','...pp..pp...','..kkk..kkk..'];
  SP.forEach((c,i)=>pix(sc,'ks'+i,front,{...c,e:'#1d1a17',m:'#b0503c',k:'#1d1a17'}));
  const rb=['....HHHH....','...HHHHHH...','...HHHHHH...','..sHHHHHHs..','...HHHHHH...','....ssss....','..tttttttt..','.ttRRRRRRtt.','.ttRRRRRRtt.','.ssRRRRRRss.','...tttttt...','...pppppp...'];
  const RP={...SP[1],t:'#2f9fd6',R:'#d94a8a',k:'#1d1a17'};
  pix(sc,'kr1',[...rb,'...pp..pp...','..pp....kk..','..kk........'],RP);
  pix(sc,'kr2',[...rb,'...pp..pp...','..kk....pp..','........kk..'],RP);
  // Lehrkraft mit Kopierstapel
  const LP={H:'#6a5040',s:'#f2c6a0',e:'#1d1a17',W:'#fffbe8',L:'#b8bec6',t:'#4a6a8a',p:'#3a3f48',k:'#1d1a17'};
  const lt=['....HHHH....','...HHHHHH...','...HssssH...','...sesses...','..WWWWWWWW..','..WLLLLLLW..','..WWWWWWWW..','..WLLLLLLW..','..WWWWWWWW..','.sWLLLLLLWs.','.sWWWWWWWWs.','.tttttttttt.','..tttttttt..','...pppppp...'];
  pix(sc,'kl1',[...lt,'...pp..pp...','...pp..pp...','...pp...pp..','...pp...pp..','..kkk...kkk.'],LP);
  pix(sc,'kl2',[...lt,'...pp..pp...','...pp..pp...','..pp...pp...','..pp...pp...','.kkk..kkk...'],LP);
  // Reinigungskraft mit Wischmopp
  const RK={H:'#5a3a2a',s:'#e8b890',e:'#1d1a17',m:'#b0503c',u:'#3f7fc4',p:'#2a2f45',k:'#1d1a17',M:'#c9ced4',g:'#8a6a40'};
  const rk=['....HHHH........','...HHHHHH...g...','...HssssH...g...','...sesses...g...','...ssssss...g...','....smms....g...','..uuuuuuuu..g...','.uuuuuuuuuusg...','.uu.uuuu....g...','.uu.uuuu....g...','.ss.uuuu....g...','....uuuu....g...','...pppppp...g...','...pp..pp...g...','...pp..pp...g...','...pp..pp...g...'];
  pix(sc,'kw1',[...rk,'...pp..pp..MMM..','..kkk..kkk.MMMM.'],RK);
  pix(sc,'kw2',[...rk,'...pp..pp...MMM.','..kkk..kkk..MMMM'],RK);
  pix(sc,'kschild',['...yy...','..yyyy..','..ykyy..','.yykkyy.','.yyykyy.','.ykkykyy','.yyyyyy.','yyyyyyyy','y......y','y......y'],{y:'#ffd23f',k:'#1d1a17'});
  pix(sc,'keimer',['.kkkkkk.','yyyyyyyy','.yyyyyy.','.yyyyyy.','..yyyy..'],{y:'#e8c020',k:'#7a808a'});
  // Hausmeister auf der Leiter mit Bohrmaschine (schaut zur Wand, rechts)
  canv(sc,'khaus',18,36,c=>{
    const L=(x0,x1)=>{for(let y=16;y<36;y++){const x=Math.round(x0+(x1-x0)*(y-16)/19);c.fillStyle='#b8bcc4';c.fillRect(x,y,2,1)}};L(6,2);L(11,15);
    c.fillStyle='#7a808a';for(let y=20;y<36;y+=4){const a=Math.round(6-4*(y-16)/19)+2,b=Math.round(11+4*(y-16)/19);c.fillRect(a,y,b-a,1)}
    c.fillStyle='#3a5a3a';c.fillRect(6,0,6,2);c.fillRect(10,2,4,1);c.fillStyle='#8a8a8a';c.fillRect(6,2,3,3);c.fillStyle='#f2c6a0';c.fillRect(9,2,3,3);c.fillRect(8,5,3,1);
    c.fillStyle='#3a4f7a';c.fillRect(6,6,6,7);c.fillStyle='#2a3a5a';c.fillRect(6,13,2,3);c.fillRect(10,13,2,3);c.fillStyle='#1d1a17';c.fillRect(5,16,3,1);c.fillRect(10,16,3,1);
    c.fillStyle='#f2c6a0';c.fillRect(12,8,3,2);c.fillStyle='#e87a20';c.fillRect(13,6,4,3);c.fillRect(14,9,2,3);c.fillStyle='#cfcfcf';c.fillRect(17,7,1,1)});
  pix(sc,'kstaub',['..w.....','w...w.w.','..w..w..','.w...w..','...w...w'],{w:'#e4e0d8'});
  // Müll
  pix(sc,'km0',['......yy','.....yyk','yyyyyyy.','.yyyyy..'],{y:'#f2d23a',k:'#5a4a20'});
  pix(sc,'km1',['.rrrr.','rwwwwr','rrbbrr','rrbbrr','rrrrrr','rrrrrr','.rrrr.'],{r:'#d9473b',w:'#f4f4f4',b:'#2f6fd6'});
  pix(sc,'km2',['.www.','wwgww','wgwww','wwwgw','.www.'],{w:'#fffbe8',g:'#b8bec6'});
  pix(sc,'km3',['.ggggggg..','gGgggggggk','.ggggggg..'],{g:'#3fa06a',G:'#9be8b0',k:'#1d1a17'});
  // Schilder (Billboards, zeigen zur Kamera)
  const sign=(key,txt,bg,fg,w)=>canv(sc,key,w||mw(txt)+4,9,c=>{c.fillStyle=bg;c.fillRect(0,0,w||mw(txt)+4,9);mt(c,txt,2,2,fg)});
  sign('ks031','C031-C037','#c8283a','#fff');sign('kswc','WC','#f4f4f4','#2448a8');sign('kswc2','WC','#2f5fc0','#fff');sign('ksturn','TURNHALLE','#f4f4f4','#1d1a17');
  pix(sc,'kwarn',['.yyy.','yykyy','yykyy','yykyy','yyyyy','yykyy','.yyy.'],{y:'#ffd23f',k:'#1d1a17'});
}

class Klo extends Phaser.Scene{
  constructor(key){super(key||'klo')}
  // Abschnitte, Uhr-Tempo und Ziel-Anzeige; die Szene `Pause2` (Lauf zum Kiosk) überschreibt sie
  get secs(){return KLO_SEC}
  get clockRate(){return 3}
  get goal(){return 'WC'}
  create(){
    const S=this;window.__zsPaused=false;S.paused=false;S.dialog=null;S.dbox=null;S.typeEv=null;S.running=false;
    const k3=S.registry.get('k3');S.gsec=Math.max(1500,((k3&&k3.time)||1200)+300);
    S.hits=0;S.polite=0;S.tries=1;S.urg0={1:12,2:0};S.urg=12;S.cx=0;S.prevL=false;S.prevR=false;S.prevA=false;S.prevB=false;
    S.g=S.add.graphics().setDepth(0);S.fx=S.add.graphics().setDepth(400);S.objs=[];S.shots=[];
    S.pl={lane:0,x:0,jy:0,vy:0,spr:S.add.image(0,0,'kp1').setOrigin(.5,1)};
    // Anzeige oben
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setScrollFactor(0).setDepth(501);
    S.hud=S.add.graphics().setDepth(500);
    S.tSec=T(6,5,'',8,'#ffd23f');S.tUrg=T(70,5,'DRINGEND',8);S.btnM=T(GW/2-14,5,'♪',8);S.btnP=T(GW/2+4,5,'II',8);
    S.tTime=T(GW-6,5,'',8).setOrigin(1,0);S.tDist=T(GW/2,22,'',8,'#fff').setOrigin(.5,0).setStroke('#1d1a17',3);
    S.tMsg=T(GW/2,70,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4).setDepth(502);
    S.pauseT=T(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(560);
    S.makeInput();
    S.events.once('shutdown',()=>clearInterval(songTimer));
    S.buildSection(1);S.render(0);play(this.song||'klo');
    const A=S.touch?'A':'die Leertaste',B=S.touch?'B':'X',LR=S.touch?'◀ ▶':'Die Pfeiltasten';
    S.startDialog([['','ZWISCHENSPIEL: DER TOILETTENSCHLÜSSEL'],['','Deutsch in B121. Die Geflügelrolle und der Energy Drink machen sich bemerkbar …'],
      ['DU','Herr Becker, darf ich bitte kurz auf die Toilette?'],['HERR BECKER','Jetzt? … Na gut. Hier ist der Schlüssel. Aber nicht trödeln!'],
      ['','Die nächste Toilette ist ganz am Ende vom B-Trakt. Lauf!'],['',`${LR} wechseln die Spur, mit ${A} springst du über Müll und nassen Boden.`],
      ['',`Mit ${B} rufst du „DARF ICH MAL?“. Mitschüler und Lehrkräfte gehen dann zur Seite.`],
      ['','Jeder Zusammenstoß kostet Zeit. Ist das DRINGEND-Meter voll, musst du den Flur nochmal laufen.']],()=>S.go());
  }
  go(){const S=this;S.running=true;play(S.song||'klo');S.msg(S.secs[S.sec].name+' – LOS!',1000)}
  msg(s,ms=1100){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  // ---------- Abschnitt aufbauen ----------
  buildSection(n){
    const S=this,sec=S.secs[n];S.sec=n;S.L=sec.L;S.pos=0;S.v=0;S.stun=0;S.inv=0;S.urg=S.urg0[n];S.runQ=sec.run.slice();S.ending=false;
    for(const o of S.objs)S.killObj(o);S.objs=[];if(S.warnR){S.warnR.destroy();S.warnR=null}for(const s of S.shots)s.t.destroy();S.shots=[];
    S.pl.lane=0;S.pl.x=0;S.pl.jy=0;S.pl.vy=0;
    const R=Phaser.Math.Between,pickL=()=>R(-1,1),X=l=>l*KL.LANE;
    const add=(o)=>{o.spr=S.add.image(0,0,o.tex).setOrigin(.5,1);if(o.flip)o.spr.setFlipX(true);o.th=S.textures.get(o.tex).getSourceImage().height;S.objs.push(o);return o};
    for(const[z,kind]of sec.obs){
      if(kind==='muell'||kind==='muell2'){const ls=Phaser.Utils.Array.Shuffle([-1,0,1]).slice(0,kind==='muell2'?2:1);ls.forEach((l,i)=>add({kind:'muell',tex:'km'+R(0,3),x:X(l),z:z+i*1.5,h:.45,hw:.55,hd:.5,low:true}))}
      else if(kind==='gruppe'||kind==='gruppe3'){const ls=kind==='gruppe3'?[-1,0,1]:(Math.random()<.5?[-1,0]:[0,1]),grp={};ls.forEach((l,i)=>add({kind:'schueler',tex:'ks'+((i+R(0,3))%4),x:X(l)+(Math.random()-.5)*.3,z:z+(Math.random()-.5),h:1.6,hw:.6,hd:.5,polite:true,grp}))}
      else if(kind==='tuer'){const s=sec.name==='B-TRAKT'?-1:Math.random()<.5?-1:1;/* im B-Trakt sind rechts nur Fenster */add({kind:'tuer',tex:'kwarn',side:s,x:s*(KL.HW-.6),y:3.7,z,h:.7,hw:0,hd:.5,open:0,deco:true})}
      else if(kind==='lehrer'){add({kind:'lehrer',tex:'kl1',x:X(pickL()),z,h:1.8,hw:.6,hd:.5,polite:true,vz:-1.6})}
      else if(kind==='haus'){const s=Math.random()<.5?-1:1;const o=add({kind:'haus',tex:'khaus',x:s*2.5,z,h:3.4,hw:.9,hd:.8,flip:s<0,side:s});o.dust=add({kind:'deco',tex:'kstaub',x:s*3.1,y:2.7,z,h:.6,deco:true,vis:false})}
      else if(kind==='wischen'){const c=pickL(),w=c===0?(Math.random()<.5?-1:1):0;add({kind:'putz',tex:'kw1',x:X(c),z,h:1.7,hw:.65,hd:.5});add({kind:'deco',tex:'keimer',x:X(c)+.8,z:z+.4,h:.5,deco:true});
        add({kind:'schild',tex:'kschild',x:X(c),z:z-3,h:.9,hw:.5,hd:.4,low:true});S.objs.push({kind:'nass',x:X(w),z,hw:1,hd:2.2,low:true,flat:true})}
      else if(S.addKind)S.addKind(kind,z,add,X,pickL);
    }
    S.decorate(n,add,R);
  }
  decorate(n,add,R){
    const S=this;
    // Schilder und Deko
    if(n===2){[36,112,170].forEach(z=>add({kind:'deco',tex:'ks031',x:0,y:3.05,z,h:.55,deco:true}));add({kind:'deco',tex:'kswc',x:-KL.HW+.5,y:3.8,z:S.L-8,h:.6,deco:true});add({kind:'deco',tex:'ksturn',x:KL.HW-1.3,y:4,z:S.L-7.5,h:.6,deco:true})}
    else add({kind:'deco',tex:'kswc2',x:0,y:4.15,z:S.L,h:.5,deco:true});
    // Bodenmarkierungen (C-Trakt: gelb-schwarzes Klebeband)
    S.tape=[];if(n===2)for(let z=6;z<S.L-10;z+=R(5,9))S.tape.push({x:(Math.random()-.5)*5,z,rot:Math.random()<.5});
  }
  killObj(o){if(o.spr)o.spr.destroy();if(o.g)o.g.destroy();if(o.say)o.say.destroy()}
  // ---------- Zeichnen ----------
  P(x,y,z){return[GW/2+(x-this.cx)*KL.F/z,KL.H0+(KL.CAM-y)*KL.F/z]}
  render(time){
    const S=this,g=S.g,cz=S.pos-KL.ZP,ze=Math.min(S.L-cz,KL.FAR),HW=KL.HW,CH=KL.CH,ZN=KL.ZN,b=S.sec===1;g.clear();
    const col=c=>parseInt(c.slice(1),16);
    const poly=(pts,c,a=1)=>{g.fillStyle(col(c),a).fillPoints(pts.map(p=>({x:p[0],y:p[1]})),true)};
    const clip=(z1,z2)=>[Math.max(z1-cz,ZN),Math.min(z2-cz,ze)];
    const wq=(s,z1,z2,y1,y2,c,a)=>{const[a1,a2]=clip(z1,z2);if(a2<=a1)return;const x=s*HW;poly([S.P(x,y1,a1),S.P(x,y2,a1),S.P(x,y2,a2),S.P(x,y1,a2)],c,a)};
    const fq=(x1,x2,z1,z2,c,y=0,a)=>{const[a1,a2]=clip(z1,z2);if(a2<=a1)return;poly([S.P(x1,y,a1),S.P(x2,y,a1),S.P(x2,y,a2),S.P(x1,y,a2)],c,a)};
    const face=(x1,x2,y1,y2,z,c,a)=>{const r=z-cz;if(r<ZN||r>ze+.01)return;const p=S.P(x1,y2,r),q=S.P(x2,y1,r);g.fillStyle(col(c),a==null?1:a).fillRect(p[0],p[1],q[0]-p[0],q[1]-p[1])};
    S.scenery({g,col,poly,clip,wq,fq,face,cz,ze,HW,CH,ZN,b,time});
    // Nasser Boden / Glatteis
    for(const o of S.objs)if(o.kind==='nass'||o.kind==='eis'){const ice=o.kind==='eis';fq(o.x-1,o.x+1,o.z-o.hd,o.z+o.hd,ice?'#dff2fb':'#9fd0ea',0,.8);fq(o.x-.6,o.x+.2,o.z-1.2,o.z-.6,ice?'#ffffff':'#e4f4fc',0,.8)}
    S.drawSprites(cz,ze,ZN,time);
  }
  // Flur-Kulisse (B-Trakt / C-Trakt)
  scenery(h){
    const S=this,{g,col,poly,wq,fq,face,cz,ze,HW,CH,ZN,b}=h;
    // Decke, Boden, Wände
    g.fillStyle(col('#f2f2ee')).fillRect(0,0,GW,GH);
    poly([S.P(-HW,0,ZN),S.P(HW,0,ZN),S.P(HW,0,ze),S.P(-HW,0,ze)],'#ddd3bf');
    for(let k=Math.floor(cz/2);k*2-cz<Math.min(ze,90);k++)if(k%2===0)fq(-HW,HW,k*2,k*2+2,'#e6ddcb');
    g.lineStyle(1,col('#c8bca4'),.7);for(const x of[-1.7,0,1.7]){const p=S.P(x,0,ZN),q=S.P(x,0,ze);g.lineBetween(p[0],p[1],q[0],q[1])}
    const wallL=b?'#efeee9':'#f1f1ee',wallR=b?'#cfcfcc':'#f1f1ee';
    poly([S.P(-HW,0,ZN),S.P(-HW,CH,ZN),S.P(-HW,CH,ze),S.P(-HW,0,ze)],wallL);poly([S.P(HW,0,ZN),S.P(HW,CH,ZN),S.P(HW,CH,ze),S.P(HW,0,ze)],wallR);
    // Sockelleisten
    wq(-1,cz,cz+ze,0,.15,'#b8ab90');wq(1,cz,cz+ze,0,.15,'#b8ab90');
    const L=S.L,from=Math.floor(cz/2)*2-30,to=cz+ze;
    if(b){
      // B-Trakt: rechts graue Wand mit Fenstern und Holz-Rot-Band, links weiße Wand mit Klassentüren, hinten rote Wand mit blauer Tür
      wq(1,0,L,0,.8,'#3a3d42');wq(1,0,L,.8,1.05,'#c9a06a');wq(1,0,L,1.05,1.3,'#9a2a30');wq(1,0,L,1.3,1.55,'#c9a06a');
      for(let z=8;z<L-14;z+=8){if(z+3<cz||z>to)continue;wq(1,z,z+2.6,1.9,4.1,'#f4f4f4');wq(1,z+.2,z+2.4,2.05,3.95,'#a9cfe6');if((z/8)%3!==1)wq(1,z+.2,z+2.4,2.05,3.1,'#8fb870')}
      wq(1,L-24,L-23.5,1.6,2.3,'#d02a2a');
      wq(1,L-9,L-6.5,0,3.7,'#e8eef2');wq(1,L-8.8,L-6.7,.1,3.5,'#bfe0ee');wq(1,L-7.1,L-6.9,1.6,1.9,'#7a808a');
      for(let z=14;z<L-20;z+=26){if(z+2<cz||z>to)continue;wq(-1,z-.1,z+1.9,0,3.5,'#d8dde6');wq(-1,z,z+1.8,0,3.4,'#2f5fc0');wq(-1,z+1.2,z+1.5,1,3,'#c8283a');wq(-1,z+.1,z+.25,1.5,1.7,'#c9ced4')}
      wq(-1,L-14,L,0,CH,'#9a2230');
      for(let z=Math.max(4,Math.floor(cz/6)*6);z<to&&z<L;z+=6){fq(-.35,.35,z,z+.6,'#b8b8b4',CH);fq(-.5,.5,z+3,z+3.4,'#fff6c8',CH)}
      face(-HW,HW,0,CH,L,'#8a1e2a');face(-1.1,1.1,0,3.9,L,'#e6e8ee');face(-.9,.9,0,3.7,L,'#2f5fc0');face(.55,.7,1.7,2,L,'#c9ced4');face(-.45,.4,2,2.9,L,'#fffbe8')}
    else{
      // C-Trakt: weiße Wände mit blauem Streifen, oben Fensterband, blaue und dunkle Türen, Glastüren quer
      wq(-1,0,L,1.9,2.15,'#2448a8');wq(1,0,L,1.9,2.15,'#2448a8');
      for(let z=0;z<L;z+=4){if(z+4<cz||z>to)continue;wq(-1,z,z+3.8,3.7,5.2,'#f8f8f8');wq(-1,z+.15,z+3.65,3.85,5.05,'#cfe6f3')}
      for(let z=10;z<L-20;z+=22){if(z+6<cz||z>to)continue;wq(-1,z-.12,z+1.92,0,3.5,'#f8f8f8');wq(-1,z,z+1.8,0,3.4,'#2c5cc4');wq(-1,z+1.25,z+1.55,1,3.1,'#c8283a');wq(-1,z+3,z+5.4,.3,1.6,'#e2e2de')}
      for(let z=18;z<L-20;z+=26){if(z+4<cz||z>to)continue;wq(1,z-.1,z+1.9,0,3.6,'#b8a888');wq(1,z,z+1.8,0,3.5,'#3a3f4a');wq(1,z+.15,z+.45,1,3.2,'#c8283a');wq(1,z+2.6,z+3.2,2.3,3.1,'#e8c040');wq(1,z+2.7,z+3.1,2.75,2.82,'#1d1a17');wq(1,z+2.7,z+3,2.55,2.6,'#1d1a17')}
      wq(1,L-11,L-5,0,3.9,'#c8ccd2');wq(1,L-10.8,L-8.1,0,3.7,'#5a7aa0');wq(1,L-7.9,L-5.2,0,3.7,'#5a7aa0');wq(1,L-10.2,L-8.7,2.2,3.1,'#bfe0ee');wq(1,L-7.3,L-5.8,2.2,3.1,'#bfe0ee');
      wq(-1,L-9.1,L-6.9,0,3.5,'#f8f8f8');wq(-1,L-9,L-7,0,3.4,'#2c5cc4');wq(-1,L-7.6,L-7.3,1,3.1,'#c8283a');
      for(let z=Math.max(4,Math.floor(cz/7)*7);z<to&&z<L;z+=7)fq(-.4,.4,z,z+.7,'#a8a8a4',CH);
      for(const t of S.tape){if(t.z<cz||t.z>to)continue;if(t.rot)fq(t.x,t.x+.9,t.z,t.z+.2,'#e8c020');else{fq(t.x,t.x+.18,t.z,t.z+.9,'#e8c020');fq(t.x,t.x+.18,t.z+.25,t.z+.4,'#1d1a17');fq(t.x,t.x+.18,t.z+.6,t.z+.75,'#1d1a17')}}
      face(-HW,HW,0,CH,L,'#ecebe6');face(-2,2,2.2,4.6,L,'#cfe6f3');face(-HW,HW,1.9,2.15,L,'#2448a8');
      // Glastüren quer über den Flur (offen)
      for(const z of[36,112,170]){face(-HW,HW,3.55,3.8,z,'#f8f8f8');face(-HW,HW,3.8,CH,z,'#d6e8f0',.55);face(-HW,-HW+.22,0,3.8,z,'#f8f8f8');face(HW-.22,HW,0,3.8,z,'#f8f8f8')}}
  }
  drawSprites(cz,ze,ZN,time){
    const S=this,g=S.g;
    // Figuren und Dinge als Sprites (nach Entfernung sortiert)
    for(const o of S.objs){
      if(o.kind==='tuer'){S.drawDoor(o,cz,ze,time);continue}
      if(!o.spr)continue;const r=o.z-cz;if(r<ZN+.4||r>ze){o.spr.setVisible(false);if(o.say)o.say.setVisible(false);continue}
      const[sx,sy]=S.P(o.x,o.y||0,r);o.spr.setVisible(o.vis!==false).setPosition(Math.round(sx),Math.round(sy)).setScale(o.h*KL.F/r/o.th).setDepth(KD(r));
      if(o.say){const[hx,hy]=S.P(o.x,(o.h||1.6)+.3,r);o.say.setPosition(Math.round(hx),Math.round(hy)).setDepth(KD(r)+.5)}}
    // Spielfigur
    const[px,py]=S.P(S.pl.x,S.pl.jy,KL.ZP),[,fy]=S.P(S.pl.x,0,KL.ZP);
    g.fillStyle(0x1d1a17,.25).fillEllipse(px,fy,28-S.pl.jy*6,7);
    const tex=S.pl.jy>0?'kpj':(S.v>1&&Math.floor(time/110)%2?'kp2':'kp1');
    S.pl.spr.setTexture(tex).setPosition(Math.round(px),Math.round(py)).setScale(1.6*KL.F/KL.ZP/19).setDepth(KD(KL.ZP)).setAlpha(S.inv>0&&Math.floor(time/90)%2?.45:1);
  }
  // Aufgehende Klassentür: Türblatt steht quer in der äußeren Spur
  drawDoor(o,cz,ze,time){
    const S=this,r=o.z-cz;if(!o.g)o.g=S.add.graphics();const g=o.g;g.clear();o.spr.setVisible(false);
    if(r<KL.ZN+.3||r>ze)return;g.setDepth(KD(r));
    if(o.open>0){const x1=o.side*KL.HW,x2=o.side*(KL.HW-1.9*o.open),p=S.P(Math.min(x1,x2),3.4,r),q=S.P(Math.max(x1,x2),0,r);
      g.fillStyle(o.col!=null?o.col:S.sec===1?0x2f5fc0:0x2c5cc4).fillRect(p[0],p[1],q[0]-p[0],q[1]-p[1]);g.lineStyle(o.glass?2:1,o.glass?0x3a4048:0x1d1a17,o.glass?1:.6).strokeRect(p[0],p[1],q[0]-p[0],q[1]-p[1]);
      if(o.glass)return;const s=S.P(o.side*(KL.HW-1.9*o.open*.55),2.9,r),s2=S.P(o.side*(KL.HW-1.9*o.open*.45),1.1,r);g.fillStyle(0xc8283a).fillRect(Math.min(s[0],s2[0]),s[1],Math.abs(s2[0]-s[0])+1,s2[1]-s[1])}
    else if(o.warn&&Math.floor(time/130)%2===0){o.spr.setVisible(true);const[sx,sy]=S.P(o.x,o.y,r);o.spr.setPosition(Math.round(sx),Math.round(sy)).setScale(Math.max(1,o.h*KL.F/r/7)).setDepth(KD(r))}
  }
  // ---------- Spiel ----------
  hit(o){
    const S=this;if(S.inv>0)return;S.hits++;S.inv=1.3;S.v=0;S.stun=o.kind==='lehrer'||o.kind==='aufsicht'?1.1:.6;
    const t={muell:['UPS! MÜLL!',6],schild:['VORSICHT, RUTSCHGEFAHR!',6],nass:['RUTSCHIG!',6],schueler:['AUTSCH! SORRY!',7],tuer:['TÜR AUF! AUA!',8],lehrer:['DIE KOPIEN! BEIM AUFSAMMELN HELFEN …',11],haus:['VORSICHT, LEITER!',8],putz:['HIER WIRD GEWISCHT!',7],renner:['RENNEN IM FLUR!',7],aufsicht:['„NICHT RENNEN!“',8],ball:['BALL AN DIE BEINE!',6],eis:['GLATTEIS! RUTSCH!',6]}[o.kind]||['AUTSCH!',6];
    S.urg=Math.min(100,S.urg+t[1]);S.msg(t[0],1100);snd(160,.25,'sawtooth',.07,-60);S.cameras.main.shake(140,.008);
    if(o.kind==='lehrer'){for(let i=0;i<8;i++){const p=S.add.image(GW/2+(Math.random()-.5)*40,120,'km2').setScale(3).setDepth(450);S.tweens.add({targets:p,x:p.x+(Math.random()-.5)*220,y:60+Math.random()*120,angle:Math.random()*360,alpha:0,duration:900,onComplete:()=>p.destroy()})}}
  }
  ask(){
    const S=this;if(S.shotCd>0)return;S.shotCd=1.1;
    const t=S.add.text(0,0,'DARF ICH MAL?',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#fff',padding:{x:3,y:3}}).setOrigin(.5,1);
    S.shots.push({t,x:S.pl.x,z:S.pos+.5,y:1.9,life:30});snd(660,.06,'square',.04);snd(880,.08,'square',.04,0,.07);
  }
  aside(o){
    const S=this,mates=o.grp?S.objs.filter(m=>m.grp===o.grp):[o];if(mates.some(m=>m.away))return;S.polite++;snd(784,.08,'square',.05);snd(1046,.1,'square',.05,0,.08);
    mates.forEach((m,i)=>{m.away=true;const side=m.x<-.4?-1:m.x>.4?1:mates.length===1?(S.pl.x>0?-1:1):(i%2?1:-1);S.tweens.add({targets:m,x:side*2.95,duration:420});
      if(i===0){m.say=S.add.text(0,0,o.kind==='lehrer'?'NA KLAR.':'KLAR!',{fontFamily:F,fontSize:'8px',color:'#1d1a17',backgroundColor:'#ffd23f',padding:{x:2,y:2}}).setOrigin(.5,1);S.time.delayedCall(1100,()=>{if(m.say){m.say.destroy();m.say=null}})}});
    S.msg('HÖFLICH GEFRAGT! +25',800);
  }
  endSection(){
    const S=this;S.running=false;S.v=0;play(null);
    if(S.sec===1){
      const g=S.add.graphics().setDepth(520),T=(y,s,sz,col)=>S.add.text(GW/2,y,s,{fontFamily:F,fontSize:sz+'px',color:col,align:'center',lineSpacing:4}).setOrigin(.5,0).setDepth(521);
      g.fillStyle(0x1d1a17,.55).fillRect(0,0,GW,GH);g.fillStyle(0xfffbe8).fillRect(92,20,200,112);g.fillStyle(0xd9e6c8,.8).fillRect(84,16,26,8).fillRect(274,16,26,8);
      const parts=[g,T(34,'TOILETTE STARK\nVERDRECKT!',10,'#c8283a'),T(76,'BITTE ANDERE\nTOILETTE NUTZEN!',8,'#1d1a17'),T(112,'Danke! Der Hausmeister',8,'#5a6a7a')];snd(330,.3,'triangle',.06,-120);
      S.time.delayedCall(400,()=>S.startDialog([['DU','Das ist jetzt nicht wahr …'],['DU','Die nächste Toilette ist im C-Trakt, gegenüber der Turnhalle.'],['','Hinten rechts durch die Glastür – und weiter!']],()=>{
        parts.forEach(p=>p.destroy());S.cameras.main.fadeOut(300,16,19,31);S.cameras.main.once('camerafadeoutcomplete',()=>{S.urg0[2]=Math.round(Phaser.Math.Clamp(30+(S.urg-34)*.3,30,45));S.buildSection(2);S.render(0);S.cameras.main.fadeIn(300);S.go()})}));
      return}
    S.registry.set('kklo',{time:S.gsec});const pts=Math.max(0,400+Math.round((100-S.urg)*8)+S.polite*25-S.hits*40);addScore(S,'klo',pts);
    [523,659,784,1046].forEach((f,i)=>snd(f,.15,'square',.06,0,i*.12));
    S.startDialog([['','Links das WC, gegenüber die Turnhalle. Die Tür geht auf: blitzsauber!'],['DU','Geschafft …'],['','Ein paar Minuten später, zurück in B121.'],['HERR BECKER','Das ging ja flott. Dann können wir ja weitermachen.']],()=>
      S.scene.start('end',{ch:'klo',pts,arrival:S.gsec,urg:Math.round(S.urg),hits:S.hits,polite:S.polite,tries:S.tries}));
  }
  fail(){
    const S=this;S.running=false;play(null);snd(200,.4,'sawtooth',.07,-100);
    S.startDialog([['','DAS WIRD ZU KNAPP!'],['','Zu viele Zusammenstöße. Nochmal ab Anfang vom '+S.secs[S.sec].name+'!']],()=>{S.tries++;S.buildSection(S.sec);S.render(0);S.go()});
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000,inp=S.readInput(),sec=S.secs[S.sec];
    // Anzeige
    const h=S.hud;h.clear();h.fillStyle(0x1d1a17,.9).fillRect(0,0,GW,18);h.fillStyle(0x3a3f48).fillRect(138,5,34,8);h.fillStyle(S.urg>75?0xff6b5e:S.urg>50?0xffd23f:0x3fd16b).fillRect(138,5,Math.round(.34*S.urg),8);
    S.tSec.setText(sec.name);S.tTime.setText(fmt(S.gsec));S.tDist.setText(S.running?S.goal+': '+Math.max(0,Math.ceil((S.L-sec.stop-S.pos)/3))+' m':'');
    if(S.dialog||S.paused){S.render(time);return}
    if(S.running){
      S.gsec+=dt*S.clockRate;
      // Steuerung
      if(inp.l&&!S.prevL)S.pl.lane=Math.max(-1,S.pl.lane-1);if(inp.r&&!S.prevR)S.pl.lane=Math.min(1,S.pl.lane+1);
      if(inp.a&&!S.prevA&&S.pl.jy<=0){S.pl.vy=7;snd(520,.08,'square',.04,300)}
      if(inp.b&&!S.prevB)S.ask();
      const tx=S.pl.lane*KL.LANE;S.pl.x+=Math.sign(tx-S.pl.x)*Math.min(Math.abs(tx-S.pl.x),16*dt);
      if(S.pl.vy||S.pl.jy>0){S.pl.jy+=S.pl.vy*dt;S.pl.vy-=22*dt;if(S.pl.jy<=0){S.pl.jy=0;S.pl.vy=0}}
      // Tempo
      S.inv=Math.max(0,S.inv-dt);S.shotCd=Math.max(0,(S.shotCd||0)-dt);
      if(S.stun>0)S.stun-=dt;else S.v=Math.min(sec.v,S.v+14*dt);
      S.pos+=S.v*dt;S.urg=Math.min(100,S.urg+1.1*dt);
      // Fünftklässler rennen von hinten vorbei (vorher „!“ in ihrer Spur)
      if(S.runQ.length&&S.pos>=S.runQ[0]){S.runQ.shift();const free=!S.objs.some(o=>!o.deco&&o.kind!=='renner'&&o.z>S.pos-2&&o.z<S.pos+10);
        if(free){const l=S.pl.lane;const o={kind:'renner',tex:'kr1',x:l*KL.LANE,z:S.pos-9,h:1.4,hw:.55,hd:.5,vz:sec.v+6,spr:S.add.image(0,0,'kr1').setOrigin(.5,1),th:15};S.objs.push(o);
          S.warnR=S.add.text(0,0,'!',{fontFamily:F,fontSize:'16px',color:'#ffd23f',stroke:'#1d1a17',strokeThickness:4}).setOrigin(.5,1).setDepth(460);S.warnR.lane=l;snd(1200,.06,'square',.04);snd(1200,.06,'square',.04,0,.15);S.msg('ACHTUNG, VON HINTEN!',900)}}
      if(S.warnR){const[wx]=S.P(S.warnR.lane*KL.LANE,0,KL.ZP);S.warnR.setPosition(Math.round(wx),206).setVisible(Math.floor(time/120)%2===0);const rr=S.objs.find(o=>o.kind==='renner');if(!rr||rr.z>S.pos-1){S.warnR.destroy();S.warnR=null}}
      // Dinge bewegen
      for(const o of S.objs){
        const r=o.z-S.pos;
        if(o.kind==='lehrer'&&!o.away&&r<55&&r>-2&&!S.objs.some(m=>m!==o&&!m.deco&&m.kind!=='renner'&&m.z<o.z&&o.z-m.z<7)){o.z+=o.vz*dt;o.spr.setTexture(Math.floor(time/220)%2?'kl1':'kl2')}
        if(o.kind==='putz')o.spr.setTexture(Math.floor(time/300)%2?'kw1':'kw2');
        if(o.kind==='renner'){o.z+=o.vz*dt;o.spr.setTexture(Math.floor(time/90)%2?'kr1':'kr2');o.vis=o.z>S.pos-.8;if(o.z>S.pos+6){o.vis=false;o.gone=true}}
        if(o.kind==='haus'&&r<40&&r>-1){o.dust.vis=Math.floor(time/100)%3!==0;if(Math.floor(time/400)!==o.bz){o.bz=Math.floor(time/400);if(o.bz%2===0)snd(95+Math.random()*20,.3,'sawtooth',.025)}}
        if(o.kind==='tuer'){o.warn=r<30;if(r<17&&o.open<1){if(o.open===0)snd(220,.15,'square',.05,-60);o.open=Math.min(1,o.open+dt*5)}}
        if(S.updObj)S.updObj(o,r,dt,time);
        // Zusammenstoß
        if(o.deco||o.away||o.gone)continue;
        let hx=o.hw,hit=false,hv;
        if(o.kind==='tuer'){if(o.open>.5&&Math.abs(r)<o.hd&&S.pl.x*o.side>KL.HW-1.9-.5)hit=true}
        else if(S.hitTest&&(hv=S.hitTest(o,r))!==undefined)hit=hv;
        else if(Math.abs(r)<o.hd&&Math.abs(o.x-S.pl.x)<hx+.5&&!(o.low&&S.pl.jy>.35))hit=true;
        if(hit)S.hit(o);
      }
      S.objs=S.objs.filter(o=>{if(o.z-S.pos<-KL.ZP-2&&o.kind!=='renner'||o.gone&&o.z>S.pos+40){S.killObj(o);return false}return true});
      // „DARF ICH MAL?“ fliegt nach vorne
      for(const s of S.shots){s.z+=24*dt;s.life-=24*dt;const r=s.z-(S.pos-KL.ZP),[sx,sy]=S.P(s.x,s.y,r);s.t.setPosition(Math.round(sx),Math.round(sy)).setScale(Math.max(.5,Math.min(1,6/r))).setDepth(KD(r));
        for(const o of S.objs)if(o.polite&&!o.away&&Math.abs(o.z-s.z)<1.2&&Math.abs(o.x-s.x)<1.2){S.aside(o);s.life=0;break}}
      S.shots=S.shots.filter(s=>{if(s.life<=0){s.t.destroy();return false}return true});
      // Hinweis bei voll besetztem Flur
      const g3=S.objs.find(o=>o.kind==='schueler'&&!o.away&&o.grp&&S.objs.filter(m=>m.grp===o.grp).length===3&&o.z-S.pos<26&&o.z-S.pos>8);
      if(g3&&!g3.grp.hint){g3.grp.hint=true;S.msg('ALLES VOLL! '+(S.touch?'B':'X')+': DARF ICH MAL?',1500)}
      if(S.urg>=100){S.fail();S.render(time);return}
      if(S.pos>=S.L-sec.stop)S.endSection();
    }
    S.prevL=inp.l;S.prevR=inp.r;S.prevA=inp.a;S.prevB=inp.b;
    S.cx+=(S.pl.x*.35-S.cx)*Math.min(1,dt*6);
    S.render(time);
  }
}
for(const m of['makeInput','readInput','toggleMusic','setPause','startDialog','showLine','advance'])Klo.prototype[m]=Level.prototype[m];
