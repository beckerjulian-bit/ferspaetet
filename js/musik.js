// FERspätet! – Musik: kleine Tracker-Engine im NES-Stil und ein eigenes Theme für jedes Level.
// Stimmen: Melodie (Puls 25 %), Begleitung (Puls 12,5 %), Bass (Dreieck), Schlagzeug (Rauschen + Sinus).
// Ein Schritt ist eine Achtelnote; ein Takt hat 8 Schritte. Noten als Text: „C5“, „F#4“, „Bb3“, „-“ hält, „.“ ist Pause.
// Bass und Begleitung werden aus den Akkorden erzeugt (Stile siehe BASS_ST und HARM_ST), die Melodie steht ausgeschrieben da.
// Schlagzeug pro Takt: k Bassdrum, s Snare, h Hi-Hat, o offene Hi-Hat, x Becken, t Tom – kombinierbar, z. B. „kh“.

// ---------- Noten und Akkorde ----------
const MU_SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function muFreq(n){const m=/^([A-G])([#b]?)(\d)$/.exec(n);if(!m)return 0;return 440*Math.pow(2,(MU_SEMI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)-9)/12+(+m[3]-4))}
const MU_Q={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],dim:[0,3,6],sus4:[0,5,7],aug:[0,4,8]};
function muChord(c){const m=/^([A-G][#b]?)(.*)$/.exec(c);const r=MU_SEMI[m[1][0]]+(m[1][1]==='#'?1:m[1][1]==='b'?-1:0);return{r,iv:MU_Q[m[2]]||MU_Q['']}}
const muHz=(semi,oct)=>440*Math.pow(2,(semi-9)/12+(oct-4));
// Text → Liste von Schritten: {fs:[Hz…],len} oder null
function muTrack(s){const t=s.split(/\s+/).filter(x=>x&&x!=='|'),out=new Array(t.length).fill(null);
  for(let i=0;i<t.length;i++){const x=t[i];if(x==='-'||x==='.')continue;let len=1;while(t[i+len]==='-')len++;out[i]={fs:x.split('+').map(muFreq),len}}return out}
// Bass-Stile: Liste von [Schritt, Ton (0 Grundton, 1 Terz, 2 Quinte, 8 Oktave), Länge]
const BASS_ST={
  oct:[[0,0,1],[1,8,1],[2,0,1],[3,8,1],[4,0,1],[5,8,1],[6,0,1],[7,8,1]],
  pump:[[0,0,1],[1,0,1],[2,0,1],[3,0,1],[4,0,1],[5,0,1],[6,0,1],[7,0,1]],
  root:[[0,0,4],[4,0,4]],
  walk:[[0,0,2],[2,1,2],[4,2,2],[6,8,2]],
  march:[[0,0,2],[2,2,2],[4,0,2],[6,2,2]],
  gallop:[[0,0,1],[2,0,1],[3,0,1],[4,0,1],[6,0,1],[7,8,1]],
  sneak:[[0,0,1],[3,0,1],[5,2,1]],
  bossa:[[0,0,3],[3,2,1],[4,2,3],[7,0,1]]};
// Begleit-Stile: [Schritt, Töne (Indizes in den Akkord, 3 = Oktave), Länge]
const HARM_ST={
  arp:[[0,[0],1],[1,[1],1],[2,[2],1],[3,[3],1],[4,[2],1],[5,[1],1],[6,[0],1],[7,[1],1]],
  stab:[[1,[0,1,2],1],[3,[0,1,2],1],[5,[0,1,2],1],[7,[0,1,2],1]],
  pad:[[0,[0,1,2],8]],
  half:[[0,[0,1,2],3],[4,[0,1,2],3]],
  off:[[2,[0,1,2],1],[6,[0,1,2],1]]};
function muBuild(s){
  if(s._b)return s;const L=s.bar||8,ch=s.chords.split(/\s+/).filter(Boolean),bass=[],harm=[];
  ch.forEach((c,bi)=>{const{r,iv}=muChord(c),base=bi*L,tone=k=>k===8?r+12:k===3?r+12:r+(iv[k]!=null?iv[k]:12);
    for(const[st,k,len]of BASS_ST[s.bass||'root'])bass[base+st]={fs:[muHz(tone(k),s.bo||2)],len};
    if(s.harm)for(const[st,ks,len]of HARM_ST[s.harm])harm[base+st]={fs:ks.map(k=>muHz(r+(k===3?12:(iv[k]!=null?iv[k]:12)),s.ho||4)),len}});
  s._len=ch.length*L;s._bass=Array.from({length:s._len},(_,i)=>bass[i]||null);s._harm=Array.from({length:s._len},(_,i)=>harm[i]||null);
  s._lead=muTrack(s.lead);s._drum=s.drum.split('|').map(b=>b.trim().split(/\s+/));s._b=true;
  if(s._lead.length!==s._len)console.warn('Musik: Melodie hat',s._lead.length,'Schritte, Akkorde',s._len,'–',s.name);
  return s}

// ---------- Klangerzeugung ----------
let muBus=null,muWaves={},muNoise=null;
function muInit(){if(muBus||!ac)return;muBus=ac.createGain();muBus.gain.value=1;muBus.connect(ac.destination);
  for(const d of[.125,.25,.5]){const n=32,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)im[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*d);muWaves[d]=ac.createPeriodicWave(re,im)}
  muNoise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=muNoise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
function muTone(f,t,dur,wave,vol,vib){
  const o=ac.createOscillator(),g=ac.createGain();if(typeof wave==='number')o.setPeriodicWave(muWaves[wave]);else o.type=wave;o.frequency.setValueAtTime(f,t);
  if(vib&&dur>.3){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.007,t+.25);l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur+.05)}
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.setTargetAtTime(vol*.65,t+.01,.09);g.gain.setValueAtTime(vol*.65,t+Math.max(.02,dur-.04));g.gain.linearRampToValueAtTime(0,t+dur);
  o.connect(g);g.connect(muBus);o.start(t);o.stop(t+dur+.02)}
function muHit(t,d,vol,type,freq,q){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=muNoise;f.type=type;f.frequency.value=freq;if(q)f.Q.value=q;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f);f.connect(g);g.connect(muBus);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
function muKick(t,vol){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(muBus);o.start(t);o.stop(t+.18)}
function muTom(t,vol){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(90,t+.15);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(muBus);o.start(t);o.stop(t+.2)}
function muDrum(c,t,dv){
  for(const x of c){if(x==='k')muKick(t,.32*dv);if(x==='s'){muHit(t,.12,.16*dv,'bandpass',1900,.8);muTone(190,t,.05,'triangle',.06*dv)}
    if(x==='h')muHit(t,.03,.05*dv,'highpass',7500);if(x==='o')muHit(t,.16,.045*dv,'highpass',6500);if(x==='x')muHit(t,.6,.07*dv,'highpass',4000);if(x==='t')muTom(t,.12*dv)}}

// ---------- Ablauf (vorausplanend, damit nichts ruckelt) ----------
const mus={name:null,s:null,step:0,next:0,timer:null,tick:0,rate:1};
function play(name){
  if(name&&name===mus.name&&mus.timer&&performance.now()-mus.tick<400)return;
  if(mus.timer)clearInterval(mus.timer);mus.timer=null;mus.name=name;mus.s=null;mus.rate=1;
  const s=SONGS[name];if(!s)return;s.name=name;mus.s=muBuild(s);mus.step=0;mus.next=0;mus.tick=performance.now();
  mus.timer=setInterval(muTick,25);songTimer=mus.timer;muTick()}
function muRate(r){mus.rate=r}
function muTick(){
  mus.tick=performance.now();if(!ac||!mus.s)return;muInit();const s=mus.s,now=ac.currentTime;
  if(mus.next<now-.25)mus.next=now+.03;
  while(mus.next<now+.12){const dt=s.ms/1000/mus.rate;
    if(music&&!window.__zsPaused&&ac.state==='running')muStep(s,mus.step,mus.next,dt);
    mus.step++;mus.next+=dt}}
function muStep(s,i,t,dt){
  const v=s.vol||1,at=a=>a[i%a.length];
  const l=at(s._lead);if(l)for(const f of l.fs)muTone(f,t,l.len*dt*.95,s.lw!=null?s.lw:.25,.032*v,true);
  const h=at(s._harm);if(h)for(const f of h.fs)muTone(f,t,h.len*dt*.9,s.hw!=null?s.hw:.125,(s.harm==='pad'?.011:.014)*v/Math.sqrt(h.fs.length));
  const b=at(s._bass);if(b)for(const f of b.fs)muTone(f,t,b.len*dt*(s.bass==='sneak'?.45:.9),'triangle',.11*v);
  const bars=s._drum,bar=bars[Math.floor(i/(s.bar||8))%bars.length],c=bar[i%(s.bar||8)];if(c&&c!=='.')muDrum(c,t,s.dv||1)}

// ---------- Die Themes ----------
const D_ROCK='k h s h k k s h|k h s h k h s o';
Object.assign(SONGS,{
  // Titelbild: hell und eingängig, C-Dur
  titel:{ms:135,chords:'C G Am F C G F G',bass:'oct',harm:'arp',drum:'kx h s h k k s h|'+D_ROCK,
    lead:'E5 - G5 - C6 - G5 - | D5 - G5 - B5 - A5 G5 | C5 - E5 - A5 - G5 E5 | F5 - A5 - C6 - - - | G5 - E5 - C5 - E5 G5 | B5 - A5 - G5 - D5 - | C6 - A5 - F5 - A5 C6 | B5 - - - D6 - - -'},
  // Kapitel 1: Wilhelmstraße – flotter Winterlauf, F-Dur
  street:{ms:125,chords:'F C Dm Bb F C Bb C',bass:'oct',harm:'stab',drum:D_ROCK,
    lead:'A5 A5 . C6 . A5 F5 . | G5 G5 . C6 . G5 E5 . | F5 - A5 - D6 - C6 A5 | Bb5 - A5 - G5 - F5 - | A5 A5 . C6 . F6 . C6 | E6 - D6 C6 - G5 . C6 | D6 - C6 Bb5 - A5 G5 F5 | G5 - - - C5 - - -'},
  // Kapitel 1: Bosskampf Frühaufsicht und Hausmeister – treibend, d-Moll
  boss:{ms:112,chords:'Dm Dm Bb C Dm Dm Gm A',bass:'gallop',harm:'stab',drum:'kx h s h k k s h|k h s h k k s s',
    lead:'D5 - F5 - A5 - G5 F5 | E5 - F5 - D5 - - . | D5 - F5 - Bb5 - A5 G5 | A5 - G5 - E5 - C5 - | D6 - . D6 C6 - A5 - | F5 - A5 - D6 - E6 F6 | G6 - F6 - D6 - Bb5 - | C#6 - - - A5 - E5 -'},
  // Geheimlevel Lidl-Kasse: Supermarkt-Musik zum Mitwippen, G-Dur
  kasse:{ms:150,chords:'Gmaj7 Em7 Am7 D7 Gmaj7 Em7 Am7 D7',bass:'walk',harm:'pad',drum:'h . s . h h s .',dv:.8,
    lead:'B5 - - A5 G5 - D5 - | E5 - G5 - B5 - A5 - | C6 - - B5 A5 - E5 - | F#5 - A5 - C6 - B5 A5 | B5 - - D6 B5 - G5 - | E5 - G5 - B5 - D6 - | C6 - E6 - C6 - A5 - | D6 - C6 - A5 - F#5 -'},
  // Kapitel 2: Sekretariat – Warteschleifen-Musik („Bitte warten …“), F-Dur, Bossa
  sekretariat:{ms:170,chords:'Fmaj7 Gm7 C7 Fmaj7 Dm7 Gm7 C7 F',bass:'bossa',harm:'off',drum:'h . h h . h h .',dv:.7,lw:.5,
    lead:'A5 - - - G5 A5 C6 - | Bb5 - - - A5 G5 F5 - | E5 - G5 - Bb5 - A5 G5 | A5 - - - - - . . | F5 - A5 - C6 - D6 - | Bb5 - - - D5 - F5 - | E5 - G5 - C6 - Bb5 - | A5 - - - F5 - . .'},
  // Kapitel 3: Herr Becker – frech und verschmitzt, a-Moll
  becker:{ms:125,chords:'Am Dm G C F Dm E E7',bass:'walk',harm:'stab',drum:'k . s h k h s .',
    lead:'A4 . C5 . E5 . A5 G#5 | A5 . F5 . D5 - - . | B4 . D5 . G5 . B5 A5 | G5 - E5 - C5 - - . | A5 - C6 - A5 - F5 - | D5 - F5 - A5 - D6 - | B5 - G#5 - E5 - B4 - | D5 - C5 - B4 - G#4 -'},
  // Kapitel 3, Stufe 3: Hausaufgabenkontrolle – Verfolgungsjagd mit Chromatik, c-Moll
  hausaufgaben:{ms:105,chords:'Cm Cm Ab G Cm Cm Ab G7',bass:'oct',harm:'arp',drum:'k h s h k h s h',hw:.25,
    lead:'C5 D5 Eb5 G5 C6 . G5 . | Eb5 D5 C5 . G4 . C5 . | Ab4 C5 Eb5 Ab5 . G5 F5 Eb5 | D5 . G4 . B4 . D5 . | C6 B5 C6 G5 Eb5 G5 C6 . | D6 C6 B5 C6 G5 . Eb5 . | Ab5 G5 F5 Eb5 C5 Eb5 Ab5 . | G5 . F5 . D5 . B4 .'},
  // Zwischenspiel Toilettenschlüssel – es wird dringend, e-Moll
  klo:{ms:110,chords:'Em C D B7 Em C D B7',bass:'pump',harm:'stab',drum:'k h s h k h s s',
    lead:'E5 . E5 G5 . B5 . G5 | C6 . B5 . G5 . E5 . | F#5 . A5 . D6 . C6 B5 | D#6 - - - B5 - F#5 - | E6 . D6 B5 . G5 . B5 | C6 . E6 . C6 . G5 . | A5 . D6 . F#6 . E6 D6 | D#6 - C6 - B5 - A5 -'},
  // Kapitel 4: Die Pause – Schleichen, gezupft und leise, d-Moll
  pause:{ms:160,chords:'Dm Dm A A Dm Dm Bb A',bass:'sneak',drum:'h . . h . . s .',dv:.7,lw:.5,vol:1.4,
    lead:'D5 . . F5 . . E5 . | D5 . . . A4 . . . | C#5 . . E5 . . G5 . | F5 . E5 . C#5 . . . | D5 . . F5 . . A5 . | D6 . . C6 . . A5 . | Bb5 . A5 . G5 . F5 . | E5 . . . C#5 . . .'},
  // Kapitel 5: Mathearbeit – Anspannung, die Uhr tickt, a-Moll
  mathe:{ms:150,chords:'Am Am F F Dm Dm E E',bass:'root',harm:'pad',drum:'kh h h h h h h h|h h h h h h h h',dv:.8,
    lead:'E5 - - - A5 - - - | C6 - - - B5 - A5 - | F5 - - - A5 - - - | C6 - - - D6 - C6 - | D5 - - - F5 - - - | A5 - - - G5 - F5 - | E5 - - - G#5 - - - | B5 - - - E6 - - -'},
  // Kapitel 6: Englisch bei Ms Pepper – fröhlicher Marsch zur Teestunde, G-Dur
  englisch:{ms:140,chords:'G C G D G C D7 G',bass:'march',harm:'off',drum:'k . s . k . s .',
    lead:'D5 . G5 . G5 A5 B5 G5 | C6 . E5 . E5 - . . | D5 . G5 . B5 A5 G5 B5 | A5 - - - F#5 - D5 - | D5 . G5 . G5 A5 B5 C6 | E6 - D6 - C6 - E5 - | D5 . A5 . C6 B5 A5 F#5 | G5 - - - G4 . . .'},
  // Zwischenspiel Lauf zum Kiosk – unter dem Laubengang hindurch, B-Dur
  lauf:{ms:115,chords:'Bb F Gm Eb Bb F Eb F',bass:'oct',harm:'arp',drum:D_ROCK,
    lead:'D5 F5 Bb5 . D6 . Bb5 . | C6 . A5 . F5 . C6 . | Bb5 . D6 . G6 . F6 D6 | Eb6 - - - G5 - Bb5 - | D6 . C6 Bb5 . F5 . Bb5 | A5 . C6 . F6 . Eb6 C6 | Eb6 . D6 . C6 . Bb5 G5 | A5 - - - C6 - - -'},
  // Zwischenspiel Kiosk-Dienst – Laden-Jingle mit Kassen-Pling, C-Dur
  kiosk:{ms:140,chords:'C Am Dm G C Am F G',bass:'walk',harm:'stab',drum:'k h s h k h s h',lw:.125,
    lead:'G5 . C6 . E6 . C6 . | A5 . C6 . E6 - D6 C6 | F5 . A5 . D6 . C6 . | B5 - D6 - G5 - - . | G5 . C6 . E6 . G6 . | E6 . C6 . A5 - C6 - | F6 - E6 D6 - C6 A5 - | B5 - D6 - C6 - - .'},
  // Kapitel 7: Sportunterricht – Hallen-Hymne mit kräftigem Schlagzeug, D-Dur
  sport:{ms:120,chords:'D A Bm G D A G A',bass:'oct',harm:'stab',drum:'kx h s h k k s h|k h s h k k st tt',dv:1.1,
    lead:'F#5 - A5 - D6 - - . | E6 - C#6 - A5 - - . | B5 - D6 - F#6 - E6 D6 | D6 - B5 - G5 - - . | A5 . A5 . D6 . F#6 . | E6 - - C#6 A5 - E6 - | D6 - B5 - G5 - B5 D6 | E6 - - - A5 - - -'},
  // Kapitel 8: Informatik – Computer-Arpeggios, a-Moll
  info:{ms:110,chords:'Am F C G Am F C G',bass:'oct',harm:'arp',drum:'k h h h s h h h',hw:.5,lw:.125,
    lead:'A5 . A5 . E6 . . . | F5 . C6 . A5 . . . | G5 . C6 . E6 . G6 . | D6 . B5 . G5 . . . | A5 C6 E6 A6 . E6 C6 A5 | F5 A5 C6 F6 . C6 A5 F5 | G5 C6 E6 G6 . E6 C6 G5 | B5 . D6 . G6 - - -'},
  // Finale: im Büro der Schulleitung (Gespräch) – würdevoll, die Wanduhr tickt, g-Moll
  schulleitung:{ms:190,chords:'Gm Cm D D7 Gm Eb Cm D',bass:'root',harm:'pad',drum:'k . h . s . h .',dv:.6,
    lead:'G5 - - - Bb5 - A5 G5 | Eb5 - - - G5 - - - | F#5 - A5 - D6 - - - | C6 - Bb5 - A5 - F#5 - | G5 - - - D6 - - - | Eb6 - D6 - Bb5 - G5 - | C6 - Bb5 - G5 - Eb5 - | D5 - - - - - . .'},
  // Finale: der ganze Tag in 60 Sekunden – hektisch, wird jede Runde schneller, e-Moll
  finale:{ms:100,chords:'Em C G D Em C D B',bass:'gallop',harm:'arp',drum:D_ROCK,
    lead:'E5 G5 B5 . E6 . B5 . | C6 . E6 . G6 . E6 . | D6 . B5 . G5 . B5 D6 | F#6 - - - A5 . D6 . | E6 . D6 . B5 . G5 . | C6 . B5 . G5 . E5 . | F#5 . A5 . D6 . F#6 . | D#6 - - - B5 - F#5 -'},
  // Geheimlevel Pausenkick: Fangesang vom Bolzplatz, G-Dur
  bolz:{ms:120,chords:'G D Em C G D C D',bass:'march',harm:'stab',drum:'k . s . k k s .|k . s . k k s t',
    lead:'B5 - B5 - B5 - A5 B5 | A5 - - - F#5 - - - | G5 - G5 - G5 - F#5 G5 | E5 - - - - - . . | D5 - G5 - B5 - D6 - | C6 - B5 - A5 - F#5 - | G5 - E5 - C6 - B5 A5 | A5 - - - D6 - - -'},
  // Zwischensequenzen – ruhig erzählend, C-Dur
  cut:{ms:180,chords:'F G Em Am F G C C',bass:'root',harm:'arp',drum:'k . h . s . h .',dv:.6,
    lead:'A5 - - - C6 - - - | B5 - - - D6 - - - | G5 - - - B5 - - - | C6 - - - E6 - - - | F6 - E6 - C6 - A5 - | D6 - - - B5 - G5 - | C6 - - - G5 - E5 - | C6 - - - - - . .'}
});
SONGS.office=SONGS.sekretariat;
