# Zu spät! – 8-Bit-Spiel für iPads

Ein humorvolles 8-Bit-Spiel über einen Schüler der Friedrich-Ebert-Realschule, der zu spät zum Unterricht kommt. Entwickelt mit Herrn Becker (Deutschlehrer, kommt selbst als Boss vor und ist damit einverstanden). Sprache im Spiel und in der Zusammenarbeit: Deutsch.

Konzept-Dokument (Story, Level, Bosse, Items): https://claude.ai/artifact/LVkzFnW1G8F9RiP3NKJnQh

## Ziel
- Fertige App, installierbar auf Schul-iPads und privaten iPads, ohne App Store.
- Weg: installierbare Web-App (PWA) mit `manifest.json` und Service Worker, gehostet z. B. auf GitHub Pages oder der Schul-Website. Schul-iPads bekommen das Icon per Geräteverwaltung (Web-Clip).
- Optional später: Capacitor + Xcode auf dem Mac (Apple-Entwicklerkonto nötig, bisher keins vorhanden).

## Technik (aktueller Stand)
- Phaser 3.80.1 vom CDN (cdnjs), Schrift „Press Start 2P“ von Google Fonts. Kein Build-Schritt: `index.html` lädt `css/spiel.css` und normale `<script>`-Dateien (keine ES-Module, globaler Gültigkeitsbereich, läuft auch per Doppelklick ohne Server).
- Dateien in `js/`, Ladereihenfolge in `index.html` ist wichtig: `grundlagen.js` (Konstanten, `FONT`/`mt()`, `pix()`/`canv()`, Ton, Spielerfigur) → `kapitel1-wilhelmstrasse.js` (`Level`; andere Szenen kopieren Methoden aus `Level.prototype`, z. B. `startDialog`, `makeInput`) → `kapitel2-sekretariat.js` (`Sek`) → `geheimlevel-kasse.js` (`Kasse`) → `kapitel3-becker.js` (`Becker`) → `kapitel3-hausaufgaben.js` (`BeckerTop`) → `kapitel4-pause.js` (`Pause`) → `kapitel5-mathe.js` (`Mathe`) → `menue.js` (`Boot`, `Title`, `End`, `HS`, `addScore`, Highscore) → `start.js` (Phaser-Game, Szenenliste). Jede Szenendatei bringt ihre eigene `makeTextures…()`-Funktion und ihren Song mit; `Boot` ruft alle Texturfunktionen auf. Neues Kapitel = neue Datei, in `index.html`, `Boot` und der Szenenliste in `start.js` eintragen.
- Lokal testen: `python3 tools/server.py` im Projektordner (liefert ohne Zwischenspeicher aus), dann http://127.0.0.1:8123/. Test-Abkürzung: `?kapitel=1…5` (bei 5 mit allen Spickzettel-Jokern), `?kapitel=kasse` oder `?kapitel=hausaufgaben` springt direkt in die Szene (in `Boot`, `menue.js`). Den Server per Bash im Hintergrund starten; der Eintrag „spiel“ in `.claude/launch.json` hängt sich nur an diesen Server an (direkt aus der App gestartet scheitert Python am Zugriff auf den Ordner „Dokumente“).
- Logische Auflösung 384×216, `pixelArt: true`, Skalierung FIT. Alle Grafiken werden im Code als Pixel-Art erzeugt (`pix()` aus Zeichen-Rastern, `canv()` für Canvas-Zeichnungen), keine Bilddateien.
- Eigene 3×5-Pixelschrift `mt()` für Schilder in Texturen (Glyphen in `FONT`, inkl. Ä Ö Ü € & = + | ( )).
- Sound und Musik: WebAudio-Chiptune im Code (`snd()`, `noise()`, `SONGS`, `play()`), keine Audio-Dateien. Ton erst nach erstem Antippen (`unlock()`).
- Touch-Steuerung im Spiel gezeichnet: ◀ ▶ A (Springen) B (Werfen); in Draufsicht-Leveln Steuerkreuz + A/B. Tastatur: Pfeile, Leertaste, X, P (Pause), M (Musik).
- Spielstand zwischen Kapiteln über `registry` (k1…k4, `score`, `parts`). Highscore in `localStorage` (Schlüssel `zs-highscore`), also nur pro Gerät.
- Test-Hooks: `window.__zs` (Phaser-Game), `window.__zsMap` (Karte Kapitel 4). Getestet wurde headless mit Playwright (Phaser lokal per npm eingebunden, Route auf die CDN-URL).
- Git-Repository (Zweig `main`). Name/E-Mail nur lokal im Repo gesetzt; vor einem Upload zu GitHub die private E-Mail durch die GitHub-noreply-Adresse ersetzen.

## Ablauf (linear, keine Kapitelwahl)
Titel („Spiel starten“, „Highscore“) → Kapitel 1 → 2 → 3 → 4 → 5 → Highscore mit Namenseingabe (max. 12 Zeichen, Top 10). Nach jedem Kapitel Ergebnisbildschirm mit Punkten, nur „Weiter“. Scheitern wiederholt nur die betroffene Stelle/Stufe.

Uhrzeit läuft mit (Start 07:50, Klingel 08:00). Kapitel 2 beginnt frühestens 08:01, Kapitel 3 frühestens 08:04 (im Unterricht ist man immer zu spät). Kapitel 4 spielt 09:35–09:50, Kapitel 5 09:55–10:40.

## Kapitel (Szenen)
1. **Wilhelmstraße** (`Level`, Jump'n'Run, Winter): Start in der Eisenbahnunterführung (orange Pfeiler, Wandbilder, 3,5-m-Schild) → Wilhelmstraße mit Stau, Altbauten, Dönerbuden, Obsthändler, Optiker, Kaminbauer, Autohändler, Bushaltestelle → Sparkasse (Backstein, hier biegt man zur Schule ab; Dialog „Oh, ich habe noch 30 Sekunden … Geflügelrolle und Energy Drink beim Lidl!“) → Lidl (graues Portal, Backtheke mit Geflügelrolle) → Schule. Doppelsprung, unterschiedlich große Baugruben, Glatteis, Tauben (fliegen auf, wenn man näherkommt; mit Zetteln verscheuchen). Easter Egg: versteckter E-Scooter auf dem Balkon über dem Kaminbauer (schneller, höher springen). Geheimlevel `Kasse` „Darf ich mal vorbei?“: mit dem Scooter in die Lidl-Tür fahren → Space-Invaders-Warteschlange, höfliche „BITTE“-Blasen. Boss: **Frühaufsicht** mit Uhr am Eingang; man schießt Erklärungs-Sprechblasen (WEIL, STAU, ECHT!, ABER), bevor die Glastür zu ist. Schule nach Foto: langer Flügel mit Fensterbändern und Waschbeton, Backsteingiebel mit Schriftzug „Friedrich-Ebert-Realschule“, Vordach, Glastür (gespiegelt, Eingang rechts).
2. **Sekretariat** (`Sek`): kurzer Flur (Figur doppelt so groß), dann Dialogspiel mit Höflichkeits- und Geduld-Meter. Sekretärin telefoniert (Krankmeldung wegen Schmerzen im linken Zeh) – wer unterbricht oder kommentiert, fliegt sofort raus. Dann: Schulplaner zeigen (Stundenplan leer), elegante Ausrede, ehrlich zugeben + Besserung geloben, Klasse nennen (**9a**), spannende Ausrede fürs Zuspätkommen. Ziel: **Raum B121**, Deutsch bei Herrn Becker. Keine Komplimente/„Charmeoffensive“ (bewusst gestrichen, könnte verletzend wirken) – höflich, nicht vorlaut.
3. **Raum B121, Herr Becker** (`Becker` + `BeckerTop`): Vorderwand nach Foto (blaue Tür „B 121“, OSB-Platten, grüne Kreidetafel mit Konjunktiv II, Fernseher mit AirPlay-Code). Herr Becker nach Foto: dunkle Locken, transparente Brille, Stoppeln, olivgrüner Hoodie. Drei Stufen:
   1. Ausweichen: Sprüche fliegen auf 4 Bahnen (Boden, Tischhöhe, zwischen Tisch und Tafel, Tafelhöhe); man kann auf Boden, Tisch und Tafel stehen. Ganzer Spruch als Sprechblase über Becker, nur kurzes Stichwort fliegt (z. B. „STAU?!“). Ankündigung mit „!“.
   2. Anruf: Becker ruft die Eltern an, man wirft Entschuldigungsschreiben, bevor sie abheben.
   3. Hausaufgabenkontrolle in Draufsicht (Pac-Man-Stil): 6 Konjunktiv-II-Formen einsammeln, Becker verfolgt per Wegsuche, Indikativ-Formen machen ihn schneller.
   Typische Sprüche: „War die Geflügelrolle bei Lidl im Angebot?“, „E-Scooter vergessen zu laden?“, „Stau auf der Wilhelmstraße?“, „Zum Geburtstag wünschst du dir am besten einen Wecker!“
4. **Die Pause** (`Pause`, Schleichen in Draufsicht, Karte nach beschriftetem Google-Maps-Luftbild + Fotos, Norden oben, 48×27 Felder): oben Straße „Auf dem Hilkenhohl“; links Fahrradkäfig und Sportplatz (Ascheplatz mit Grasflecken, zwei Tore, Basketballkorb), Asphaltweg an der Sporthalle, davon ein Asphaltweg an der Aula entlang zum Schulhof und ein glatter Schrägweg bis zum MGH (Felder `v`, als Linie gezeichnet); Mitte Sporthalle, Aula (Backstein, Uhr, rote Tür), Hauptgebäude (Dachschriftzug „FER“) mit WC-Trakt und überdachtem Laubengang davor; Schulhof (rotbraunes Pflaster, zwei Hochbeete mit Birken, Tischtennisplatten, bunter Kreis); rechts Ostflügel mit dunklem Pflasterstreifen und Hüpfspiel 1–10, dahinter Wiese mit Kletterwürfel (Startpunkt); unten MGH (andere Schule) und Mensa, dazwischen der MGH-Schulhof hinter einer rot-weißen Kette (nicht betretbar). Gebäude stehen in `PBUILD`, Sichtblocker in `PBLOCK`. 7 Aufsichten in gelben Warnwesten (2 Sportplatz, 2 Schulhof, 2 Laubengang, 1 an der Kette) mit Blickkegeln. 4 Handy-Ecken (Sportplatz am Fahrradkäfig, Laubengang-Ende an der Aula, Ecke zur Mensa, ganz hinten links am MGH; Anzahl überall über `PSPOTS.length`, 300 Punkte pro Teil) als blau leuchtende 3×3-Zonen mit Schild, Pfeilen am Bildschirmrand und Hinweis „B halten“; in den Zonen keine Büsche. Jede Ecke ist etwa 4–29 % der Zeit im Blickfeld (gemessen), mit mehreren Lücken ≥ 3 s pro Minute. B halten, KI baut Spickzettel. Büsche verstecken, Börek-Käsestange (Tempo), Durstlöscher (austrinken mit A, Knall lenkt ab). Gong 09:50. Kein Fehler im Spickzettel.
5. **Die Mathearbeit** (`Mathe`, Aufgaben-Shooter): Klassenraum mit Tafel (Aufgabe + Thema), Fenstern mit Schnee, Mitschülern von hinten. 12 Aufgaben aus `MATHE_AUFGABEN` (Klasse 9: Prozente, Zinsen, Brüche, Gleichungen, Pythagoras, Flächen, Volumen, binomische Formeln, Potenzen, Funktionen, Mittelwert; nur Latin-1-Zeichen, Minus als „-“), reihum aus verschiedenen Themen gezogen. 4 Antwort-Blasen fallen (12 s, später 8 s); B schießt ein Häkchen: richtig 100 Punkte (nach Fehlversuch 50), falsch = Fehler. Spickzettel-Joker = Teile aus Kapitel 4 (`k4.parts`), A: richtige Blase leuchtet golden und fällt langsamer – nur außerhalb des gelben Blickkegels der Mathe-Aufsicht (erfundene Figur: graue Haare, große Brille, Strickjacke, Stoppuhr), sonst „Spickzettel her!“ und Joker weg. Aufsicht läuft, bleibt stehen oder korrigiert (Blick aus); jedes Umdrehen/Aufschauen mit „!“ angekündigt. Note: ab 11/9/7/6 richtigen 1/2/3/4, darunter 5 → Kapitel 5 nochmal. Punkte: Aufgaben + (5 − Note)·200 − 50 pro abgenommenem Spickzettel.

## Nächste Kapitel (geplant)
6. **Unterrichtsgang** in die Innenstadt/Stadtbücherei: Gruppe zusammenhalten, in der Bücherei „Pssst“-Meter.
7. **Finale gegen die Schulleitung**: kombiniert Angriffe aller Bosse.

## Gestaltungsregeln
- Waffen nie martialisch: Zettel, Sprechblasen, Schulplaner, Hausaufgaben. Gegner werden „überzeugt“ oder verscheucht.
- Lehrkräfte sind überzeichnete, erfundene Typen; echte Personen nur mit Einverständnis (Herr Becker: ja).
- Keine Logos nachzeichnen (Lidl, Sparkasse nur als Schriftzug).
- Highscore: nur Spitznamen, keine echten Namen speichern; bei Online-Liste Datenschutz klären.
- Schwierigkeit fair halten: alles muss auf dem iPad mit Touch lösbar sein; Gefahren ankündigen.

## Offene Punkte
- Echte Tests auf dem iPad (Steuerung, Schwierigkeit, Lesbarkeit kleiner Schrift in den Draufsicht-Leveln).
- PWA-Dateien (Manifest, Icons, Service Worker) und Hosting.
- Optional: eigene Sounds/Sprachaufnahmen (MP3), schulweite Highscore-Liste mit Online-Speicher.
