// Zu spät! – Zwischenspiel: Kiosk-Dienst (Verkauf)
// Szene `Kiosk` (11:30 bis Gong 11:40). Man steht hinter der Theke des Schulkiosks. Kinder bestellen, man tippt die
// Produkte an (KASSIEREN), das Kind bezahlt, das Geld kommt in die Kassenlade. Dann legt man das Rückgeld aus der Lade
// auf den Teller (GEBEN). Die Lade hat nur begrenzt Münzen und Scheine; jedes Rückgeld ist lösbar (geprüft beim Erzeugen).
// Erst rechnet die Kollegin mit (SOLL wird angezeigt), später muss man selbst rechnen. Cameo: Herr Becker kauft viel zu viel
// und zahlt mit einem 10-€-Schein. Keine erwachsene Person im Kiosk.

// ================= ZWISCHENSPIEL: KIOSK-DIENST =================
SONGS.kiosk={ms:130,mel:[659,0,784,659,0,523,0,587,659,0,587,0,523,0,0,0,698,0,784,698,0,659,0,587,523,0,587,0,659,0,0,0],bas:[131,131,110,110,147,147,98,98]};
const KI_START=13200,KI_END=13800,KI_SPEED=2.5;  // 11:30 bis Gong 11:40, Uhr im Zeitraffer (etwa 4 Minuten Spielzeit)
const KI_DEN=[10,20,50,100,200,500,1000];        // Cent: 10 ct, 20 ct, 50 ct, 1 €, 2 €, 5 €, 10 €
const KI_DRAWER0=[10,8,4,4,2,1,0];                // Anfangsbestand der Kassenlade
const KI_BECKER=4;                                // Herr Becker ist der 5. Kunde
// Preise frei gewählt (alle durch 10 ct teilbar)
const KI_PROD=[{id:'riegel',n:'SCHOKORIEGEL',p:80,s:'einen Schokoriegel',pl:'Schokoriegel'},{id:'durst',n:'DURSTLÖSCHER',p:100,s:'einen Durstlöscher',pl:'Durstlöscher'},
  {id:'trink',n:'TRINKPÄCKCHEN',p:50,s:'ein Trinkpäckchen',pl:'Trinkpäckchen'},{id:'waffel',n:'WAFFEL',p:70,s:'eine Waffel',pl:'Waffeln'},
  {id:'gummi',n:'WEINGUMMI',p:60,s:'eine Tüte Weingummi',pl:'Tüten Weingummi'}];
const kiEuro=c=>(c/100).toFixed(2).replace('.',',')+' €';
const kiSum=a=>a.reduce((s,i)=>s+KI_DEN[i],0);
// Kleinste Zahl an Münzen/Scheinen für einen Betrag mit begrenztem Bestand (Infinity = nicht möglich)
function kiMin(amount,cnt){const n=Math.round(amount/10),best=new Array(n+1).fill(Infinity);best[0]=0;
  KI_DEN.forEach((d,i)=>{const u=d/10;for(let k=0;k<cnt[i];k++)for(let v=n;v>=u;v--)if(best[v-u]+1<best[v])best[v]=best[v-u]+1});return best[n]}
// Betrag aus Münzen bis zu einem Höchstwert zusammensetzen (so zahlen Kinder „passend“)
function kiCoins(amount,maxDen=200){const out=[];for(let i=KI_DEN.length-1;i>=0;i--){if(KI_DEN[i]>maxDen)continue;while(amount>=KI_DEN[i]){out.push(i);amount-=KI_DEN[i]}}return out}
// Bestellung und Bezahlung erzeugen; die Bezahlung wird so gewählt, dass das Rückgeld mit der Lade machbar ist
function kiCustomer(idx,drawer){
  const lvl=idx<3?0:idx<6?1:2,R=Math.random,nIt=lvl===0?1:lvl===1?1+(R()<.5?1:0):2+(R()<.4?1:0);
  const items=[];for(let k=0;k<nIt;k++)items.push(Math.floor(R()*KI_PROD.length));items.sort();
  const total=items.reduce((s,i)=>s+KI_PROD[i].p,0);
  const big=[100,200,500,1000].map(v=>KI_DEN.indexOf(v)).filter(i=>KI_DEN[i]>total);   // nur Münzen/Scheine, bei denen es Rückgeld gibt
  const opts=[];
  if(big[0]!=null)opts.push([lvl?.35:.6,[big[0]],KI_DEN[big[0]]>=500?'Hab nur einen Schein, sorry.':'Hier, bitte.']);
  if(lvl&&big[1]!=null)opts.push([.25,[big[1]],'Kannst du wechseln?']);
  const up=Math.ceil(total/50)*50;if(up>total)opts.push([.2,kiCoins(up),'Hier, bitte.']);
  if(lvl&&total<=100)opts.push([.06,kiCoins(total,10),'Ich hab nur Kleingeld …']);
  opts.push([.06,kiCoins(total),'Hab\'s passend!']);
  for(let tries=0;tries<20&&opts.length;tries++){
    let r=R()*opts.reduce((s,o)=>s+o[0],0),pick=opts[0];for(const o of opts){r-=o[0];if(r<=0){pick=o;break}}
    const pay=pick[1],change=kiSum(pay)-total,cnt=drawer.slice();pay.forEach(i=>cnt[i]++);
    if(change>=0&&kiMin(change,cnt)<Infinity)return{lvl,items,total,pay,say:pick[2]};
    opts.splice(opts.indexOf(pick),1);
  }
  return{lvl,items,total,pay:kiCoins(total),say:'Hab\'s passend!'};
}
function kiOrderText(items,hi){
  const cnt={};items.forEach(i=>cnt[i]=(cnt[i]||0)+1);const num=['','','zwei','drei','vier'];
  const parts=Object.keys(cnt).map(i=>{const p=KI_PROD[i],c=cnt[i];return c===1?p.s:num[c]+' '+p.pl});
  const list=parts.length>1?parts.slice(0,-1).join(', ')+' und '+parts[parts.length-1]:parts[0];
  if(hi==null)hi=Phaser.Utils.Array.GetRandom(['Hi!','Hallo!','Moin!','Ähm …','Hey!']);
  return hi+' '+list.charAt(0).toUpperCase()+list.slice(1)+', bitte!';
}

function makeTexturesKiosk(sc){
  // Blick aus dem Kiosk-Fenster auf den Laubengang
  canv(sc,'kioskbg',GW,104,c=>{const R=rng(31);
    c.fillStyle='#cfdbe4';c.fillRect(0,0,GW,104);
    c.fillStyle='#b5523a';c.fillRect(230,30,120,50);c.fillStyle='#9a4430';for(let y=32;y<80;y+=4)c.fillRect(230,y,120,1);
    c.fillStyle='#fffbe8';c.beginPath();c.arc(300,44,5,0,7);c.fill();c.fillStyle='#1d1a17';c.fillRect(300,41,1,3);c.fillRect(300,44,3,1);
    c.fillStyle='#8a2a2a';c.fillRect(276,62,16,18);
    c.fillStyle='#a0826a';c.fillRect(0,80,GW,24);c.fillStyle='#8f7460';for(let y=82;y<104;y+=4)for(let x=(y%8)*2;x<GW;x+=10)c.fillRect(x,y,5,1);
    c.fillStyle='#f4f4f4';for(let i=0;i<40;i++)c.fillRect(Math.floor(R()*GW),80+Math.floor(R()*22),3,1);
    c.fillStyle='#eef0f2';c.fillRect(0,18,GW,10);c.fillStyle='#c9ced4';c.fillRect(0,28,GW,2);
    c.fillStyle='#5a6068';for(const x of[40,170,300])c.fillRect(x,30,4,62);
    // Fensterrahmen innen
    c.fillStyle='#e8e2d4';c.fillRect(0,0,GW,18);c.fillRect(0,0,6,104);c.fillRect(GW-6,0,6,104);c.fillStyle='#c9c0ae';c.fillRect(6,17,GW-12,1);
    c.fillStyle='#d9473b';c.fillRect(6,18,46,11);mt(c,'KIOSK',10,21,'#fff');
  });
  // Theke, Produktfächer und Kassenlade (unterer Bildteil ab y = 104)
  canv(sc,'theke',GW,112,c=>{
    c.fillStyle='#b5773a';c.fillRect(0,0,GW,12);c.fillStyle='#d09050';c.fillRect(0,0,GW,2);c.fillStyle='#8f5a22';c.fillRect(0,11,GW,2);
    c.fillStyle='#d8d4cc';c.fillRect(0,13,GW,44);
    for(let i=0;i<5;i++){const x=6+i*75;c.fillStyle='#8a6a4a';c.fillRect(x,14,72,40);c.fillStyle='#f4efe4';c.fillRect(x+1,15,70,38)}
    c.fillStyle='#3a3f45';c.fillRect(0,57,GW,55);c.fillStyle='#2a2f35';c.fillRect(0,57,GW,2);
    for(let i=0;i<7;i++){const x=4+i*40;c.fillStyle='#5a6068';c.fillRect(x,59,38,49);c.fillStyle='#6b7075';c.fillRect(x+1,60,36,47)}
    c.fillStyle='#1d1a17';c.fillRect(288,59,92,32);c.fillStyle='#2f3a2f';c.fillRect(289,60,90,30);
  });
  // Produkte (keine echten Marken)
  canv(sc,'pr_riegel',24,20,c=>{c.fillStyle='#c8283a';c.fillRect(2,6,20,8);c.fillStyle='#8a1a28';c.fillRect(0,7,2,6);c.fillRect(22,7,2,6);c.fillStyle='#ffd23f';c.fillRect(8,6,6,8);mt(c,'CHOC',4,8,'#fff');c.fillStyle='#ffd23f';c.fillRect(8,6,1,8)});
  canv(sc,'pr_durst',24,20,c=>{c.fillStyle='#3fbf5a';c.fillRect(7,2,10,17);c.fillStyle='#2e9447';c.fillRect(7,2,10,2);c.fillStyle='#ffd23f';c.beginPath();c.arc(12,11,3,0,7);c.fill();c.fillStyle='#f28c28';c.fillRect(11,10,2,2);c.fillStyle='#f4f4f4';c.fillRect(14,0,1,3)});
  canv(sc,'pr_trink',24,20,c=>{c.fillStyle='#f28c28';c.fillRect(8,6,9,13);c.fillStyle='#d9473b';c.fillRect(8,6,9,2);c.fillStyle='#fffbe8';c.fillRect(10,10,5,5);c.fillStyle='#e8c040';c.fillRect(11,11,3,3);c.fillStyle='#f4f4f4';c.fillRect(15,1,1,6);c.fillRect(15,1,3,1)});
  canv(sc,'pr_waffel',24,20,c=>{c.fillStyle='#bfe0f4';c.fillRect(1,6,22,10);c.fillStyle='#d8a458';c.fillRect(3,8,18,6);c.fillStyle='#f4e2b8';for(let x=4;x<21;x+=3)c.fillRect(x,8,1,6);c.fillRect(3,10,18,1);c.fillStyle='#9ac8e4';c.fillRect(0,7,1,8);c.fillRect(23,7,1,8)});
  canv(sc,'pr_gummi',24,20,c=>{c.fillStyle='#e88ab0';c.fillRect(6,3,12,16);c.fillStyle='#c8608a';c.fillRect(6,3,12,2);c.fillRect(6,17,12,2);
    const cs=['#d9473b','#3fbf5a','#ffd23f','#f28c28','#7a3b8f'];for(let k=0;k<7;k++){c.fillStyle=cs[k%5];c.fillRect(8+(k*3)%9,7+Math.floor(k/3)*3,2,2)}});
  // Münzen und Scheine (nur Farbe und Wert, keine echten Motive)
  const coin=(key,d,outer,inner,label)=>canv(sc,key,d,d,c=>{const r=d/2;
    for(let y=0;y<d;y++)for(let x=0;x<d;x++){const q=Math.hypot(x+.5-r,y+.5-r);if(q>r-.1)continue;c.fillStyle=q>r-1.3?'#6a5a3a':(inner&&q<r*.62)?inner:outer;c.fillRect(x,y,1,1)}
    mt(c,label,Math.round(r-mw(label)/2),Math.round(r-2.5),'#3a2a10')});
  coin('m10',14,'#d4a93a',null,'10');coin('m20',16,'#d4a93a',null,'20');coin('m50',18,'#dcb24a',null,'50');
  coin('m100',18,'#d4a93a','#c9ced4','1');coin('m200',20,'#c9ced4','#d4a93a','2');
  const bill=(key,col,dark,label)=>canv(sc,key,34,18,c=>{c.fillStyle=dark;c.fillRect(0,0,34,18);c.fillStyle=col;c.fillRect(1,1,32,16);c.fillStyle=shade(col,.25);c.fillRect(4,4,10,10);mt(c,label,30-mw(label),11,'#1d1a17');mt(c,label,5,7,'#1d1a17')});
  bill('m500','#a3ab8f','#6b7260','5');bill('m1000','#d87a6a','#9a4a3a','10');
  // Kinder an der Theke (aus der Spielerfigur-Vorlage, verschiedene Farben)
  const hair=['#3a2a1a','#1d1a17','#c9a060','#8a4a20','#5a3a20'],jack=['#d9473b','#3fbf5a','#2f6fd6','#7a3b8f','#f2c230','#2a2f45','#e88ab0','#2bb3a3'];
  for(let i=0;i<8;i++){const h=hair[i%5],cap=i%2?h:jack[(i+3)%8];
    pix(sc,'kk'+i,[...HEAD,...BODY,...LEGS.idle],Object.assign({},PAL,{h:cap,w:i%2?h:'#f4f4f4',j:jack[i],J:shade(jack[i],-.25),b:jack[(i+5)%8],n:jack[(i+2)%8]}))}
}

class Kiosk extends Phaser.Scene{
  constructor(){super('kiosk')}
  create(){
    const S=this;window.__zsPaused=false;window.__zsKiosk=S;S.paused=false;S.dialog=null;S.dbox=null;S.typeEv=null;
    S.state='intro';S.gsec=KI_START;S.idx=-1;S.drawer=KI_DRAWER0.slice();S.cart=[];S.tray=[];S.cust=null;
    S.served=0;S.errProd=0;S.errMoney=0;S.perfect=0;S.pts=0;S.beckerServed=false;
    S.add.image(0,0,'kioskbg').setOrigin(0);
    S.queue=[0,1,2].map(i=>S.add.image(318+i*24,104,'kunde'+((i+1)%6)+'_0').setOrigin(.5,1).setScale(2).setDepth(1));
    S.kid=S.add.image(-60,124,'kk0').setOrigin(.5,1).setScale(3).setDepth(2);
    S.add.image(0,104,'theke').setOrigin(0).setDepth(4);
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setDepth(8);
    // Produktfächer
    KI_PROD.forEach((p,i)=>{const x=6+i*75;S.add.image(x+36,129,'pr_'+p.id).setDepth(5);
      T(x+36,141,p.n,5,'#3a2a10').setOrigin(.5,0);T(x+36,149,kiEuro(p.p),6,'#8a1a28').setOrigin(.5,0)});
    // Kassenlade
    S.cntT=KI_DEN.map((d,i)=>{S.add.image(4+i*40+19,178,'m'+d).setDepth(5);return T(4+i*40+19,197,'',6).setOrigin(.5,0)});
    S.tSum=T(334,166,'TELLER',5,'#9be8b0').setOrigin(.5,0);S.tSumV=T(334,174,'',8,'#fff').setOrigin(.5,0);S.tSoll=T(334,185,'',5,'#ffd23f').setOrigin(.5,0);
    S.btnG=S.add.graphics().setDepth(7);S.btnT=T(334,201,'',7,'#1d1a17').setOrigin(.5,0);
    S.counter=[];S.trayImgs=[];S.payImgs=[];
    // Sprechblase, Geduld, Info
    S.bub=S.add.graphics().setDepth(6);S.bubT=S.add.text(118,26,'',{fontFamily:F,fontSize:'7px',color:'#1d1a17',lineSpacing:3,wordWrap:{width:256}}).setDepth(8);
    S.info=S.add.text(116,66,'',{fontFamily:F,fontSize:'7px',color:'#fff',backgroundColor:'#1d1a17',padding:{x:3,y:3}}).setDepth(8).setVisible(false);
    // Anzeige oben
    S.hud=S.add.graphics().setDepth(49);
    const H=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setDepth(50);
    S.tInfo=H(6,6,'',7,'#ffd23f');S.btnM=H(GW/2-14,5,'♪',8);S.btnP=H(GW/2+4,5,'II',8);S.tTime=H(GW-6,5,'',8).setOrigin(1,0);
    S.tMsg=H(GW/2,92,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4).setDepth(60);
    S.pauseT=H(GW/2,GH/2,'PAUSE\n\nTIPPEN ZUM WEITERSPIELEN',8).setOrigin(.5).setAlign('center').setBackgroundColor('#1d1a17').setPadding(10,10).setVisible(false).setDepth(80);
    // Eingabe: alles per Antippen; Tastatur: 1–5 Produkte, Q W E R T Z U Münzen/Scheine, Rücktaste zurück, Enter Knopf
    S.input.on('pointerdown',p=>{unlock();if(S.dialog){S.advance();return}if(S.paused){S.setPause(false);return}
      if(p.y<18){if(Math.abs(p.x-(GW/2-10))<9)S.toggleMusic();else if(Math.abs(p.x-(GW/2+12))<9)S.setPause(true);return}
      S.tap(p.x,p.y)});
    S.input.keyboard.on('keydown',e=>{unlock();
      if(S.dialog){if(['Space','Enter','KeyX','ArrowUp'].includes(e.code))S.advance();return}
      if(e.code==='KeyP'||e.code==='Escape'){S.setPause(!S.paused);return}if(e.code==='KeyM'){S.toggleMusic();return}if(S.paused)return;
      const pi=['Digit1','Digit2','Digit3','Digit4','Digit5'].indexOf(e.code);if(pi>=0){S.addProd(pi);return}
      const ci=['KeyQ','KeyW','KeyE','KeyR','KeyT','KeyY','KeyU'].indexOf(e.code);if(ci>=0){S.addCoin(ci);return}
      if(e.code==='Backspace'){if(S.state==='change')S.takeBack();else if(S.state==='order')S.removeProd();return}
      if(e.code==='Enter')S.button()});
    S.events.once('shutdown',()=>clearInterval(songTimer));
    play('office');S.refresh();
    S.startDialog([['','ZWISCHENSPIEL: KIOSK-DIENST'],['','11:30 Uhr. Durch die Glastür am Ende vom Laubengang, Schürze an. Draußen wartet schon die Schlange.'],
      ['KOLLEGIN','Da bist du ja! Ich räum nach, du machst die Kasse.'],
      ['KOLLEGIN','Tipp an, was bestellt wird, dann KASSIEREN. Antippen auf der Theke nimmt ein Produkt wieder weg.'],
      ['KOLLEGIN','Dann das Rückgeld aus der Kassenlade auf den Teller legen und GEBEN. Antippen auf dem Teller legt das letzte Stück zurück.'],
      ['KOLLEGIN','Am Anfang sag ich dir noch, wie viel zurück muss. Danach rechnest du selbst!'],
      ['KOLLEGIN','Um 11:40 ist Gong. Bis dahin so viele wie möglich!']],()=>{play('kiosk');S.nextCustomer()});
  }
  toggleMusic(){music=!music;this.btnM.setAlpha(music?1:.35)}
  msg(s,ms=1000){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  say(s){const S=this;S.bubT.setText(s);const h=Math.max(20,S.bubT.height+8);S.bub.clear().fillStyle(0xffffff).fillRoundedRect(112,22,270,h,4).lineStyle(2,0x1d1a17).strokeRoundedRect(112,22,270,h,4)
    .fillStyle(0xffffff).fillTriangle(112,34,104,40,112,42);S.bub.setVisible(true);S.bubT.setVisible(true)}
  hideSay(){this.bub.setVisible(false);this.bubT.setVisible(false)}
  // ---------- Kunden ----------
  nextCustomer(){
    const S=this;S.idx++;S.cart=[];S.tray=[];S.refresh();S.info.setVisible(false);S.hideSay();
    const beck=S.idx===KI_BECKER;
    if(beck)S.cust=S.beckerOrder();
    else{S.cust=kiCustomer(S.idx,S.drawer);S.cust.order=kiOrderText(S.cust.items)}
    const c=S.cust;c.pat=c.lvl===0?45:35;c.patMax=c.pat;c.err=0;c.slow=false;
    if(beck)S.kid.setTexture('beck_n').setScale(3).setOrigin(.5,1).setPosition(GW+40,130);
    else S.kid.setTexture('kk'+(S.idx%8)).setScale(3).setOrigin(.5,1).setPosition(GW+40,124);
    S.kid.setVisible(true);S.state='walk';
    S.queue.forEach((q,i)=>q.setTexture('kunde'+((S.idx+i+1)%6)+'_0'));
    S.tweens.add({targets:S.kid,x:64,duration:700,ease:'Quad.Out',onComplete:()=>{S.state='order';S.say(c.order);if(c.becker&&c.items.length>1)S.time.delayedCall(1200,()=>S.msg('SO VIEL?!',1200));snd(880,.05,'square',.03);snd(990,.05,'square',.03,0,.07)}});
  }
  // Herr Becker kauft viel zu viel und zahlt mit einem 10-€-Schein (Bestellung so gewählt, dass das Rückgeld machbar ist)
  beckerOrder(){
    const S=this,big=[[0,0,0,1,1,3,3,4],[0,0,0,1,1,3,3],[0,0,1,1,2,3,4],[0,0,0,0,1,1,1]],ten=KI_DEN.indexOf(1000);
    for(const items of Phaser.Utils.Array.Shuffle(big.slice())){const total=items.reduce((t,i)=>t+KI_PROD[i].p,0),cnt=S.drawer.slice();cnt[ten]++;
      if(kiMin(1000-total,cnt)<Infinity)return{lvl:1,items,total,pay:[ten],becker:true,say:'Ist für die Lehrerkonferenz gleich. Hier, zehn Euro.',
        order:kiOrderText(items,'Ah, der Kiosk-Dienst! Wenigstens hier bist du pünktlich.')}}
    return{lvl:1,items:[0],total:80,pay:[3],becker:true,say:'Hier, ein Euro.',order:'Ah, der Kiosk-Dienst! Wenigstens hier bist du pünktlich. Einen Schokoriegel, bitte!'};
  }
  tap(x,y){
    const S=this;
    if(y>=118&&y<158){const i=Math.floor((x-6)/75);if(i>=0&&i<5&&x-6-i*75<72)S.addProd(i);return}
    if(y>=162&&x<284){const i=Math.floor((x-4)/40);if(i>=0&&i<7)S.addCoin(i);return}
    if(x>=288&&y>=196)return S.button();
    if(y>=84&&y<120){if(x<244)S.removeProd();else S.takeBack()}
  }
  addProd(i){const S=this;if(S.state!=='order')return;if(S.cart.length>=10){S.msg('THEKE VOLL!',700);return}S.cart.push(i);snd(660+i*60,.05,'square',.04);S.refresh()}
  removeProd(){const S=this;if(S.state!=='order'||!S.cart.length)return;S.cart.pop();snd(330,.05,'square',.04);S.refresh()}
  addCoin(i){const S=this;if(S.state!=='change')return;if(S.drawer[i]<=0){S.msg('FACH LEER!',700);snd(150,.1,'square',.04);return}
    S.drawer[i]--;S.tray.push(i);snd(1300+i*80,.04,'square',.035);S.refresh()}
  takeBack(){const S=this;if(S.state!=='change'||!S.tray.length)return;const i=S.tray.pop();S.drawer[i]++;snd(500,.04,'square',.03);S.refresh()}
  button(){if(this.state==='order')this.kassieren();else if(this.state==='change')this.geben()}
  kassieren(){
    const S=this,c=S.cust,a=S.cart.slice().sort().join(),b=c.items.slice().sort().join();
    if(!S.cart.length){S.msg('ERST PRODUKTE ANTIPPEN!',900);return}
    if(a!==b){c.err++;S.errProd++;const extra=S.cart.some(i=>S.cart.filter(x=>x===i).length>c.items.filter(x=>x===i).length);
      S.say((extra?'Hä? Das hab ich nicht bestellt!':'Da fehlt noch was!')+'\n'+c.order.replace(/^(Hi!|Hallo!|Moin!|Ähm …|Hey!) /,''));
      snd(160,.2,'sawtooth',.05,-50);S.cameras.main.shake(100,.004);return}
    // Kind bezahlt, das Geld kommt in die Lade
    S.state='pay';snd(1046,.06,'square',.04);S.say(c.say);
    S.payImgs=c.pay.map((i,k)=>S.add.image(262+k*14,108,'m'+KI_DEN[i]).setDepth(6));
    S.time.delayedCall(900,()=>{
      S.payImgs.forEach((im,k)=>{const i=c.pay[k];S.tweens.add({targets:im,x:4+i*40+19,y:178,duration:350,delay:k*60,onComplete:()=>im.destroy()})});
      S.time.delayedCall(420+c.pay.length*60,()=>{c.pay.forEach(i=>S.drawer[i]++);noise(.06,.03);
        c.change=kiSum(c.pay)-c.total;c.minN=kiMin(c.change,S.drawer);S.state='change';
        S.info.setText(c.lvl===2?'BEZAHLT '+kiEuro(kiSum(c.pay))+' · RECHNE SELBST!':'PREIS '+kiEuro(c.total)+' · BEZAHLT '+kiEuro(kiSum(c.pay))).setVisible(true);S.refresh()})});
  }
  geben(){
    const S=this,c=S.cust,sum=kiSum(S.tray);
    if(sum<c.change){c.err++;S.errMoney++;S.say('Da fehlen noch '+kiEuro(c.change-sum)+'!');snd(160,.2,'sawtooth',.05,-50);return}
    if(sum>c.change){c.err++;S.errMoney++;S.say('Das ist zu viel! Da sind '+kiEuro(sum-c.change)+' zu viel drauf.');snd(160,.2,'sawtooth',.05,-50);return}
    // Richtig
    const perfect=S.tray.length<=c.minN,pts=Math.max(10,50+Math.round(40*Math.max(0,c.pat)/c.patMax)+(perfect?20:0)-15*c.err);
    S.pts+=pts;S.served++;if(perfect)S.perfect++;if(c.becker)S.beckerServed=true;S.state='leave';S.info.setVisible(false);
    S.msg((perfect&&S.tray.length?'PERFEKT GEWECHSELT! ':'')+'+'+pts,1100);[1318,1760].forEach((f,i)=>snd(f,.09,'square',.045,0,i*.08));
    S.say(c.becker?'Danke. Und um 11:40 bist du pünktlich in der Halle, ja?':Phaser.Utils.Array.GetRandom(['Danke!','Danke, tschüss!','Cool, danke!','Merci!']));
    S.trayImgs.forEach(im=>S.tweens.add({targets:im,x:64,y:96,alpha:0,duration:350}));S.tray=[];S.cart=[];
    S.time.delayedCall(c.becker?1700:800,()=>{S.refresh();S.hideSay();S.tweens.add({targets:S.kid,x:-60,duration:600,ease:'Quad.In',onComplete:()=>{if(S.state==='leave')S.nextCustomer()}})});
  }
  // ---------- Anzeige ----------
  refresh(){
    const S=this,c=S.cust;
    S.cntT.forEach((t,i)=>t.setText('×'+S.drawer[i]).setColor(S.drawer[i]?'#fff':'#ff6b5e'));
    for(const im of S.counter)im.destroy();S.counter=S.cart.map((i,k)=>S.add.image(126+k*(S.cart.length>6?12:18),108,'pr_'+KI_PROD[i].id).setDepth(6));
    for(const im of S.trayImgs)im.destroy();S.trayImgs=S.tray.map((i,k)=>S.add.image(262+Math.min(k,11)*10,110-(k>11?6:0),'m'+KI_DEN[i]).setDepth(6+k*.01));
    const ch=S.state==='change';S.tSumV.setText(ch?kiEuro(kiSum(S.tray)):'–');
    S.tSoll.setText(ch?(c&&c.lvl===0?'SOLL '+kiEuro(c.change):'SOLL ?'):'');
    const lab=S.state==='order'?'KASSIEREN':ch?'GEBEN':'';S.btnT.setText(lab);
    S.btnG.clear();if(lab)S.btnG.fillStyle(0xffd23f).fillRect(288,196,92,18).fillStyle(0xc99a1a).fillRect(288,212,92,2);
  }
  drawHud(){
    const S=this;S.hud.clear().fillStyle(0x1d1a17,.92).fillRect(0,0,GW,18);
    S.tInfo.setText(`KUNDE ${Math.max(1,S.idx+1)} · GONG 11:40`);S.tTime.setText(fmt(S.gsec)).setColor(S.gsec>KI_END-60?'#ff6b5e':'#fff');
    // Geduld des Kunden
    const c=S.cust;if(c&&(S.state==='order'||S.state==='change'||S.state==='pay')){const f=Math.max(0,c.pat/c.patMax);
      S.hud.fillStyle(0x1d1a17,.85).fillRect(8,33,58,8).fillStyle(f>.5?0x3fd16b:f>.2?0xffd23f:0xe33333).fillRect(10,35,54*f,4)}
  }
  endKiosk(){
    const S=this;S.state='end';S.gsec=KI_END;play(null);S.hideSay();S.info.setVisible(false);snd(660,.6,'triangle',.06);snd(523,.8,'triangle',.06,0,.5);
    S.startDialog([['','GONG! 11:40 Uhr.'],['KOLLEGIN',`Puh! ${S.served} Leute bedient. Ich mach den Rest, ab in die Turnhalle!`],['DU','Sport. Jetzt. Na super.']],()=>{
      const pts=S.pts;addScore(S,'kiosk',pts);S.registry.set('kk',{served:S.served});
      S.scene.start('end',{ch:'kiosk',pts,arrival:KI_END,served:S.served,errProd:S.errProd,errMoney:S.errMoney,perfect:S.perfect,becker:S.beckerServed})});
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000;S.drawHud();
    if(S.dialog||S.paused||S.state==='intro'||S.state==='end')return;
    S.gsec=Math.min(KI_END,S.gsec+dt*KI_SPEED);
    const c=S.cust;if(c&&(S.state==='order'||S.state==='change')){c.pat-=dt;if(c.pat<=0&&!c.slow){c.slow=true;S.msg(c.becker?'„NA, WIRD DAS HEUTE NOCH?“':'„BOAH, DAUERT DAS …“',1300)}}
    if(S.gsec>=KI_END)S.endKiosk();
  }
}
for(const m of['setPause','startDialog','showLine','advance'])Kiosk.prototype[m]=Level.prototype[m];
