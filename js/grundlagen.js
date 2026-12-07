// Zu spät! – Grundlagen
// Spielfläche, Pixelschrift, Zeichenhilfen, Ton und Musik, Spielerfigur. Wird von allen Szenen genutzt.

const GW=384,GH=216,GROUND=184,WORLD=5800,ARENA=5400;
const F='"Press Start 2P", monospace';

// ---------- Hilfen ----------
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const FONT={A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',M:'101111111101101',N:'110101101101101',O:'010101101101010',P:'110101110100100',Q:'010101101110011',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',W:'101101111111101',X:'101101010101101',Y:'101101010010010',Z:'111001010100111','Ä':'101010101111101','Ö':'101010101101010','Ü':'101000101101111','0':'111101101101111','1':'010110010010111','2':'110001010100111','3':'110001010001110','4':'101101111001001','5':'111100110001110','6':'011100111101111','7':'111001010010010','8':'111101111101111','9':'111101111001110','&':'010101010101011','€':'011100111100011','.':'000000000000010','-':'000000111000000',':':'000010000010000','!':'010010010000010','?':'110001010000010',',':'000000000010100','%':'101001010100101','>':'100010001010100','=':'000111000111000','+':'000010111010000','|':'010010010010010','(':'010100100100010',')':'010001001001010',' ':'000000000000000'};
const mw=(s,k=1)=>(s.length*4-1)*k;
function mt(c,s,x,y,col,k=1){c.fillStyle=col;for(const ch of s.toUpperCase()){const g=FONT[ch]||FONT[' '];for(let i=0;i<15;i++)if(g[i]==='1')c.fillRect(x+(i%3)*k,y+Math.floor(i/3)*k,k,k);x+=4*k}}
function canv(sc,key,w,h,fn){const t=sc.textures.createCanvas(key,w,h);const c=t.getContext();c.imageSmoothingEnabled=false;fn(c,w,h);t.refresh()}
function pix(sc,key,rows,pal){const w=Math.max(...rows.map(r=>r.length));canv(sc,key,w,rows.length,c=>rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const ch=r[x];if(ch!=='.'&&pal[ch]){c.fillStyle=pal[ch];c.fillRect(x,y,1,1)}}}))}
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const m=v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f)));return'#'+((1<<24)+(m(r)<<16)+(m(g)<<8)+m(b)).toString(16).slice(1)}
const fmt=s=>{const t=Math.round(7*3600+50*60+s);return String(Math.floor(t/3600)).padStart(2,'0')+':'+String(Math.floor(t%3600/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};

// ---------- Ton ----------
let ac=null,music=true,songTimer=null,song=null,step=0;
function unlock(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume()}
function snd(f,d,type='square',v=.06,slide=0,delay=0){if(!ac)return;const t0=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.linearRampToValueAtTime(Math.max(30,f+slide),t0+d);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0008,t0+d);o.connect(g);g.connect(ac.destination);o.start(t0);o.stop(t0+d+.02)}
function noise(d,v=.08){if(!ac)return;const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=v;s.buffer=b;s.connect(g);g.connect(ac.destination);s.start()}
const SONGS={
 street:{ms:150,mel:[523,0,659,784,659,0,523,587,659,0,587,523,494,0,440,494,523,0,659,784,880,0,784,659,587,0,659,587,523,0,0,0],bas:[131,131,175,175,196,196,131,131]},
 boss:{ms:120,mel:[440,440,0,523,0,440,659,0,622,0,587,0,523,494,0,415,440,440,0,523,0,659,880,0,831,0,784,0,740,659,0,0],bas:[110,110,110,110,104,104,123,123]}};
function play(name){song=SONGS[name]||null;step=0;clearInterval(songTimer);if(!song)return;songTimer=setInterval(()=>{if(!ac||!music||!song||window.__zsPaused)return;const f=song.mel[step%32];if(f)snd(f,song.ms/1000*.8,'square',.022);if(step%4===0)snd(song.bas[(step/4)%8],song.ms/1000*3.5,'triangle',.07);if(step%2===0)noise(.03,.015);step++},song.ms)}

// ---------- Texturen ----------
const PAL={k:'#1d1a17',s:'#f2c6a0',h:'#d9473b',w:'#f4f4f4',j:'#2f6fd6',J:'#1f4fa0',b:'#f28c28',p:'#2a2f45',n:'#ffd23f',e:'#1d1a17'};
const HEAD=['.....ww.......','....hhhh......','...hhhhhh.....','...hhhhhhh....','...ssssss.....','...ssssks.....','...ssssss.....','....ssss......','..nnnnnnn.....'];
const BODY=['.bbjjjjjjj....','.bbjjjjjjjj...','.bbjjjjjjsj...','.bbJjjjjjj....','.bbjjjjjjj....','..jjjjjjjj....'];
const BODYT=['.bbjjjjjjj....','.bbjjjjjjjjss.','.bbjjjjjjj....','.bbJjjjjjj....','.bbjjjjjjj....','..jjjjjjjj....'];
const LEGS={idle:['...pppppp.....','...pp..pp.....','...pp..pp.....','...pp..pp.....','...pp..pp.....','..kkk.kkk.....'],
 r1:['...pppppp.....','..ppp..ppp....','.pp.....pp....','.pp......pp...','kk.......pp...','k........kkk..'],
 r2:['...pppppp.....','....pppp......','....ppp.......','....pp.p......','....pp.pp.....','...kkk.kk.....'],
 jump:['...pppppp.....','...pp...ppp...','..pp......pp..','.kk.......kk..','..............','..............']};
