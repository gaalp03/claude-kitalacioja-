# Rutin 30

Magyar nyelvű, telefonra tervezett napi rutinkövető egy 30 napos célhoz: séta, víz, kaja, alvás, otthoni edzés, heti súly- és derékmérés. Backend és regisztráció nincs, minden adat a böngésző `localStorage`-ában marad.

## Futtatás

Nincs build lépés, bármilyen statikus tárhely kiszolgálja (HTTPS kell a telepíthetőséghez és az offline módhoz).

```sh
npm start   # http://localhost:8080
npm test    # logika, import, service worker lista
npm run sw  # fájlmódosítás után: frissíti a service worker verzióját
```

Ha az `npm run sw` kimarad, a telepített app a régi verziót mutatja tovább. Az `npm test` ezt jelzi.

## Felépítés

| Fájl | Mire való |
|---|---|
| `js/logic.js` | Számítások: dátum, kalória, napi haladás, sorozat, edzéslépések |
| `js/store.js` | Állapot, mentés, export/import, adatellenőrzés |
| `js/today.js`, `workout.js`, `progress.js`, `settings.js` | A négy fül és az edzés mód |
| `js/charts.js`, `figure.js`, `ui.js`, `sound.js` | Grafikonok, mozgó ábrák, közös elemek, hangjelzés |
| `vendor/preact-htm.js` | Preact 10 + htm 3.1.1 egy fájlban |

## Hogyan számol

- **Kalória:** tempós séta, 5,6 km/h és 4,3 MET, a beállított testsúllyal; 1 km ≈ 1400 lépés. Hozzávetőleges érték.
- **Napi haladás:** 6 egyforma súlyú tétel (séta, víz, alvás és három kaja-szokás); az első három részlegesen is számít.
- **Teljesített nap:** alapból 6-ból 5 kész tétel, a Beállításokban módosítható. Ez adja a sorozatot és a naptár pipáit.
- **Edzés:** heti célként fut, a napi százalékba nem számít bele.
