# 🏐 VR Röplabda – Strand Kupa

Teljes értékű **WebXR röplabda játék**, amiben **a valóságban kell mozognod**: odalépsz a labda alá, leguggolsz, nyújtózkodsz, és a saját kezeddel (kontrollerrel vagy kézkövetéssel) ütöd a labdát. Böngészőben fut, nem kell telepíteni semmit.

## Játék indítása

**Meta Quest (vagy más VR headset) böngészőjében** nyisd meg:

👉 https://raw.githack.com/gaalp03/claude-kitalacioja-/claude/trusting-mayer-y8z658/index.html

Az első alkalommal a githack egy „One more step” oldalt mutat – nyomd meg az **Open the page** gombot. Majd: **VR indítása**. (HTTPS kell a VR-hoz – ez a link HTTPS.)

VR nélkül is kipróbálható gépen: **„Kipróbálom böngészőben”** (egér + billentyűzet).

> Ha a `main` ágra kerül, a mellékelt GitHub Actions workflow GitHub Pages-re is kiteszi (Settings → Pages → Source: *GitHub Actions*).

## Játékmódok

| Mód | Leírás |
|---|---|
| **Meccs a gép ellen** | Valódi szabályok: rally pontszámítás, adogatás, max. 3 érintés, kint/bent, háló alatt, antennán kívül, ász. 11/15/21/25 pontig, 1 vagy 3 szett. |
| **Edzés – labdagép** | 20 labda, a gép a térfeledre lő. Üsd vissza és találd el a piros célkört (30/50 pont). |
| **Dekázás** | Tartsd a levegőben a labdát minél tovább. Rekord mentve. |

A gépi ellenfél animált, fut a labda után, alás–feladás–leütés kombinációt játszik, adogat, és néha hibázik (nehézségtől függően).

## Irányítás (VR)

- **Alás:** két kezed összeérintve deréktájon, a labda alá állva – az alkarod az ütőfelület.
- **Feladás:** két kéz a fejed fölött, a labda elé.
- **Ütés / leütés:** lendítsd a kezed – a kéz sebessége átadódik a labdának.
- **Adogatás:** *grip* = megfogod a labdát, elengeded = feldobod, majd ütöd. Vagy *ravasz* = automatikus feldobás.
- **A / X:** szünet menü · **hüvelykujj-kar lenyomás:** középre állás.
- **Menük:** mutass rá és ravasz (vagy csípés kézkövetésnél), vagy egyszerűen érintsd meg a gombot.
- Rezgés visszajelzés minden érintésnél, térhatású hangok.

## Irányítás (böngésző)

WASD mozgás, egér nézés, **Szóköz / jobb klikk** = alás, **F** = feladás, **bal klikk** = ütés oda, ahová nézel, **E** = adogatás (feldobás), **Esc** = szünet.

## Valós mozgás és biztonság

- A térfeled mérete a **szobádhoz igazodik**: *Automatikus* (a headset játéktér-határából), vagy Kicsi 2,5×2,5 m, Közepes 3,5×3 m, Nagy 4,5×4 m, Valódi 9×9 m.
- A szobád közepe = a térfeled közepe. Indításkor állj a játéktered közepére, nézz előre (a háló felé). Bármikor újra igazíthatod: *Középre állás*.
- A joystick mozgás alapból **KI** – a lábaddal mozogsz. (Beállításokban bekapcsolható.)
- **Tisztítsd meg a játékteret**, a játékban valóban lépni, guggolni és nyújtózkodni kell.

## Beállítások

Nehézség (Könnyű / Közepes / Nehéz – lassított idő, ütés-rásegítés, AI sebesség és pontosság), pályaméret, hálómagasság (1,80 / 2,00 / 2,24 / 2,43 m), pontok, szettek, becsapódás-jelző, joystick mozgás, hang.

## Technika

- [three.js](https://threejs.org) r188 (helyben, `vendor/three/`), WebXR Device API – nincs build lépés, nincs külső letöltés.
- Saját labdafizika: gravitáció, légellenállás, pörgés, háló és felső szalag ütközés, al-lépéses ütközés a kezekkel (gyors ütésnél sem megy át a labda a kézen).
- Kéz/alkar ütközők: tenyér gömb + becsült alkar kapszula (vállpozícióból), alás-platform és feladás-„kosár” felismerés.
- Minden textúra és hang procedurálisan generált (canvas + Web Audio).
- Quest-barát: ~100 rajzolási hívás, instanced közönség/pálmák, fix foveáció.

### Helyi futtatás

```bash
python3 -m http.server 8000
# majd: http://localhost:8000
```

Headsetről helyi gépre HTTPS nélkül nem indul a VR – ehhez használd a fenti githack linket, GitHub Pages-t, vagy `adb reverse tcp:8000 tcp:8000` után a `http://localhost:8000` címet a Quest böngészőjében.

### Fájlok

```
index.html          kezdőoldal + importmap
src/main.js         renderer, WebXR munkamenet, fő ciklus
src/game.js         játéklogika, szabályok, módok, menük, ütés-rásegítés
src/physics.js      labdafizika, előrejelzés, lövés-megoldó
src/player.js       VR kontroller/kézkövetés bemenet, ütközők, asztali vezérlés
src/opponent.js     gépi ellenfél (avatar + döntéshozatal)
src/world.js        strand, tenger, pálmák, lelátó, pálya és háló
src/ball.js         labda megjelenés, árnyék, becsapódás-jelző
src/ui.js           3D menü, eredményjelző, üzenetek
src/audio.js        szintetizált hangok
src/config.js       beállítások, nehézségi szintek
```
