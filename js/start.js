// FERspätet! – Start
// Erzeugt das Phaser-Spiel, sobald Engine und Schrift geladen sind.

function boot(){
  const el=document.getElementById('load');if(el)el.remove();
  window.__zs=new Phaser.Game({type:Phaser.AUTO,parent:'game',width:GW,height:GH,pixelArt:true,roundPixels:true,backgroundColor:'#10131f',
    physics:{default:'arcade',arcade:{gravity:{y:900},debug:false}},
    scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
    input:{activePointers:4},
    scene:[Boot,Logo,Title,Level,Sek,Kasse,Becker,BeckerTop,Klo,Pause,Bolz,Mathe,Englisch,Pause2,Kiosk,Sport,Info,Finale,Cut,End,HS]});
}
if(!window.Phaser){document.getElementById('load').textContent='Die Spiele-Engine konnte nicht geladen werden. Bitte Internetverbindung prüfen.'}
else{let started=false;const go=()=>{if(!started){started=true;boot()}};if(document.fonts&&document.fonts.load){document.fonts.load('8px "Press Start 2P"').then(go,go);setTimeout(go,2500)}else go()}
