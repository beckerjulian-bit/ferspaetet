// FERspätet! – Geheimlevel: Darf ich mal vorbei?
// Szene `Kasse` (Warteschlange im Lidl, nur mit dem E-Scooter erreichbar).

function makeTexturesKasse(sc){
  // Lidl-Minispiel
  const CP=[['#8a4fbf','#c9c9c9'],['#3fa66b','#7a4a2a'],['#d9473b','#1d1a17'],['#2f6fd6','#ffd23f'],['#f28c28','#5a3417'],['#5a6070','#f4f4f4']];
  CP.forEach(([coat,hair],i)=>{for(const f of[0,1])canv(sc,`kunde${i}_${f}`,14,18,c=>{c.fillStyle=hair;c.fillRect(3,0,8,3);c.fillStyle='#f2c6a0';c.fillRect(3,3,8,6);c.fillStyle='#1d1a17';c.fillRect(5,5,1,1);c.fillRect(8,5,1,1);c.fillRect(5,7,4,1);c.fillStyle=coat;c.fillRect(2,9,10,6);c.fillRect(f?0:1,10,2,4);c.fillRect(f?12:11,10,2,4);c.fillStyle='#2a2f45';c.fillRect(3,15,3,3);c.fillRect(8,15,3,3);if(i===0){c.fillStyle='#8a96a3';c.fillRect(12,12,2,6)}if(i===3){c.fillStyle='#ffd23f';c.fillRect(0,9,3,4)}})});
  // Kassiererin (eigene Figur, NICHT die Sekretärin): rote kurze Haare mit Zopfgummi, keine Brille, blaues Shirt mit gelbem Kragen, Namensschild
  pix(sc,'kassiererin',['.....rrrrrrr........','....rrrrrrrrr.......','...rrrrrrrrrrry.....','...rrssssssssrrr....','...rsseessseesr.....','...rsswessswesr.....','...rssssssssssr.....','....sssssnsssss.....','....ssskkkkksss.....','.....sssssssss......','.......sssss........','....yyybbbbbyyy.....','...bbbbyybyybbbb....','..bbbbbbbbbbbbbbb...','..bbbbbbbbbwwwbbbb..','..bsbbbbbbbbbbbbsb..','..ssbbbbbbbbbbbbss..'],
    {r:'#c0502a',y:'#ffd23f',s:'#f2c6a0',e:'#1d1a17',w:'#fff',n:'#d9a07a',k:'#b0503c',b:'#2448a8'});
  canv(sc,'bitte',22,11,c=>{c.fillStyle='#fff';c.fillRect(1,0,20,8);c.fillRect(0,1,22,6);c.fillRect(4,8,3,3);mt(c,'BITTE',1,2,'#1d1a17')});
  canv(sc,'tz',13,8,c=>{c.fillStyle='#d9473b';c.fillRect(0,0,13,8);mt(c,'TZ!',1,2,'#fff')});
  canv(sc,'kassebg',GW,GH,c=>{c.fillStyle='#eef0f2';c.fillRect(0,0,GW,GH);c.fillStyle='#d9dde2';c.fillRect(0,0,GW,8);for(let x=20;x<GW;x+=90){c.fillStyle='#fffbe0';c.fillRect(x,4,50,3)}
    for(const x0 of[0,GW-56]){c.fillStyle='#9aa3ad';c.fillRect(x0,12,56,GH-12);for(let r=0;r<6;r++){c.fillStyle='#7d8691';c.fillRect(x0,40+r*30,56,3);for(let k=0;k<6;k++){c.fillStyle=['#e9573f','#f6bb42','#4a89dc','#8cc152','#fff','#d770ad'][(k+r)%6];c.fillRect(x0+3+k*9,22+r*30,7,18)}}}
    c.fillStyle='#c9ced4';c.fillRect(56,182,GW-112,34);c.fillStyle='#b8bec6';for(let x=56;x<GW-56;x+=24)c.fillRect(x,182,1,34);
    c.fillStyle='#4a4a52';c.fillRect(110,22,164,18);c.fillStyle='#2a2a2e';for(let x=112;x<272;x+=8)c.fillRect(x,24,4,14);c.fillStyle='#5a6070';c.fillRect(150,10,40,14);c.fillStyle='#3fd16b';c.fillRect(154,13,32,6);mt(c,'KASSE 1',158,14,'#1d1a17');c.fillStyle='#fff';c.fillRect(220,8,46,12);mt(c,'KASSE 2 ZU',222,11,'#d9473b')});
}

// ---------- Geheimlevel: Darf ich mal vorbei? ----------
class Kasse extends Phaser.Scene{
  constructor(){super('kasse')}
  create(){
    const S=this;S.dialog=null;S.paused=false;S.dbox=null;S.typeEv=null;S.lives=3;S.tLeft=45;S.points=0;S.cleared=0;S.inv=0;S.cd=0;S.over=false;S.dir=1;S.prevA=false;S.started=false;
    S.add.image(0,0,'kassebg').setOrigin(0);
    S.cashier=S.add.image(96,42,'kassiererin').setOrigin(.5,1).setDepth(2);
    // Werbung: Deckenhänger über den Regalen, schaukeln leicht
    for(const[x,k,d]of[[28,'ad_roll',0],[GW-28,'ad_drink',400]]){const g=S.add.graphics().setDepth(1);g.lineStyle(1,0x5a6070).lineBetween(x-18,8,x-18,24).lineBetween(x+18,8,x+18,24);
      const a=S.add.image(x,24,k).setOrigin(.5,0).setDepth(1);S.tweens.add({targets:a,angle:{from:-3,to:3},duration:1400,yoyo:true,repeat:-1,ease:'Sine.easeInOut',delay:d})}
    S.queue=S.add.group();
    for(let r=0;r<3;r++)for(let c=0;c<6;c++){const k=(r*2+c)%6,q=S.add.image(92+c*36,62+r*26,`kunde${k}_0`).setDepth(3);q.k=k;q.alive=true;S.queue.add(q)}
    S.pl=S.add.image(GW/2,200,'p_idle').setOrigin(.5,1).setDepth(5);
    S.bubbles=[];S.tzs=[];
    const T=(x,y,s,sz=8,col='#fff')=>S.add.text(x,y,s,{fontFamily:F,fontSize:sz+'px',color:col}).setDepth(50);
    S.hud=S.add.graphics().setDepth(49);S.tInfo=T(8,6,'',7);S.tTime=T(GW-8,6,'',8).setOrigin(1,0);
    S.btnM=T(GW/2-14,5,'',8);S.btnP=T(GW/2+4,5,'',8);
    S.tMsg=T(GW/2,110,'',8,'#ffd23f').setOrigin(.5).setStroke('#1d1a17',4);
    S.pauseT=T(GW/2,GH/2,'PAUSE',8).setOrigin(.5).setVisible(false);
    S.makeInput();
    play('kasse');
    S.time.addEvent({delay:11000,loop:true,callback:()=>{if(S.started&&!S.over&&!S.dialog){S.msg(Phaser.Utils.Array.GetRandom(['DURCHSAGE: GEFLÜGELROLLE NUR 1,99 €!','DURCHSAGE: ENERGY DRINK NUR 0,99 €!']),1600);snd(784,.12,'triangle',.05);snd(659,.12,'triangle',.05,0,.14);snd(523,.2,'triangle',.05,0,.28)}}});
    S.startDialog([['','GEHEIMLEVEL: DARF ICH MAL VORBEI?'],['DU','Oh nein, nur eine Kasse offen! Und so eine lange Schlange …'],['','Überzeuge die Leute mit höflichen BITTE-Sprechblasen (A oder B), dich vorzulassen.'],['','Weiche dem genervten „TZ!“ aus. Du hast 45 Sekunden!']],()=>{S.started=true});
  }
  update(time,dms){
    const S=this,dt=Math.min(dms,40)/1000,inp=S.readInput();
    S.drawHud();if(S.dialog||S.over||!S.started)return;
    S.tLeft-=dt;if(S.tLeft<=0){S.finish(false);return}
    const dir=(inp.r?1:0)-(inp.l?1:0);S.pl.x=Phaser.Math.Clamp(S.pl.x+dir*130*dt,64,GW-64);S.pl.setTexture(dir?(Math.floor(time/120)%2?'p_r1':'p_r2'):'p_idle').setFlipX(dir<0);
    const fire=(inp.a||inp.b)&&!S.prevA;S.prevA=inp.a||inp.b;S.cd-=dt;
    if(fire&&S.cd<=0&&S.bubbles.length<2){S.cd=.35;S.bubbles.push(S.add.image(S.pl.x,S.pl.y-24,'bitte').setDepth(6));snd(880,.06,'square',.04,200)}
    // Schlange bewegen
    const alive=S.queue.getChildren().filter(q=>q.alive);
    if(!alive.length){S.finish(true);return}
    const speed=(14+(18-alive.length)*2)*dt;let edge=false;
    for(const q of alive){q.x+=S.dir*speed;if(q.x>GW-72||q.x<72)edge=true;q.setTexture(`kunde${q.k}_${Math.floor(time/300)%2}`)}
    if(edge){S.dir*=-1;for(const q of alive){q.y+=5;q.x+=S.dir*2}}
    if(alive.some(q=>q.y>170)){S.finish(false,'Die Schlange hat dich überrollt!');return}
    // Blasen
    for(const b of S.bubbles.slice()){b.y-=190*dt;let hit=null;for(const q of alive)if(Math.abs(q.x-b.x)<11&&Math.abs(q.y-b.y)<11){hit=q;break}
      if(hit){hit.alive=false;S.cleared++;S.points+=50;b.destroy();S.bubbles.splice(S.bubbles.indexOf(b),1);snd(660,.06);snd(990,.08,'square',.05,0,.06);
        const t=S.add.text(hit.x,hit.y-12,Phaser.Utils.Array.GetRandom(['Na gut!','Geh ruhig vor!','Bitte schön!','Na, dann los!','Weil du so nett fragst!']),{fontFamily:F,fontSize:'5px',color:'#1d1a17',backgroundColor:'#fff',padding:{x:2,y:2}}).setOrigin(.5).setDepth(20);
        S.tweens.add({targets:hit,x:hit.x<GW/2?-20:GW+20,alpha:.2,duration:900,onComplete:()=>hit.destroy()});S.tweens.add({targets:t,y:t.y-14,alpha:0,duration:900,onComplete:()=>t.destroy()});continue}
      if(b.y<20){b.destroy();S.bubbles.splice(S.bubbles.indexOf(b),1)}}
    // Genervtes TZ!
    if(Math.random()<dt*(1+(18-alive.length)*.08)){const q=Phaser.Utils.Array.GetRandom(alive);S.tzs.push(S.add.image(q.x,q.y+10,'tz').setDepth(6))}
    S.inv-=dt;S.pl.setVisible(!(S.inv>0&&Math.floor(time/70)%2));
    for(const z of S.tzs.slice()){z.y+=80*dt;if(z.y>GH){z.destroy();S.tzs.splice(S.tzs.indexOf(z),1);continue}
      if(S.inv<=0&&Math.abs(z.x-S.pl.x)<10&&z.y>S.pl.y-20&&z.y<S.pl.y){S.lives--;S.inv=1.2;z.destroy();S.tzs.splice(S.tzs.indexOf(z),1);S.cameras.main.shake(120,.008);snd(160,.2,'sawtooth',.07,-60);S.msg('„HINTEN ANSTELLEN!“',900);if(S.lives<=0){S.finish(false,'Zu viel TZ! Du stellst dich hinten an.');return}}}
  }
  finish(win,why){
    const S=this;if(S.over)return;S.over=true;play(null);for(const b of S.bubbles)b.destroy();for(const z of S.tzs)z.destroy();
    let lines;
    if(win){S.points+=Math.ceil(S.tLeft)*10;[523,659,784,1046].forEach((f,i)=>snd(f,.12,'square',.06,0,i*.1));lines=[['KASSIERERIN','So, eine Geflügelrolle und ein Energy Drink? Bitte schön, schönen Tag noch!'],['',`GEHEIMLEVEL GESCHAFFT! ${S.points} Bonuspunkte und 30 Sekunden gespart.`]]}
    else lines=[['',(why||'Die Zeit ist um!')+` Trotzdem ${S.points} Bonuspunkte.`],['DU','Na gut … dann eben ohne. Zurück auf die Straße!']];
    S.startDialog(lines,()=>{const L=S.scene.get('level');S.scene.stop();S.scene.resume('level');L.onKasse({win,points:S.points,cleared:S.cleared})});
  }
  drawHud(){const S=this,g=S.hud;g.clear();g.fillStyle(0x1d1a17,.85).fillRect(4,3,150,13).fillRect(GW-66,3,62,13);S.tInfo.setText(`♥${S.lives}  PUNKTE ${S.points}`);S.tTime.setText(Math.max(0,Math.ceil(S.tLeft))+' S').setColor(S.tLeft<10?'#ff6b5e':'#fff')}
  msg(s,ms=1000){const t=this.tMsg;t.setText(s).setAlpha(1);this.tweens.killTweensOf(t);this.tweens.add({targets:t,alpha:0,delay:ms,duration:300})}
  toggleMusic(){music=!music}
}
for(const m of['makeInput','readInput','setPause','startDialog','showLine','advance'])Kasse.prototype[m]=Level.prototype[m];
