# Wordle Showdown

Et Kahoot-agtigt Wordle-partyspil til nytår. Tv'et er fælles skærm, og alle spiller på deres egen telefon.

## Sådan spiller I

1. Åbn siden på den computer, der er koblet til tv'et, og tryk **Opret nyt spil**.
2. Alle scanner QR-koden på tv'et og skriver et navn. Værten trykker **Start spillet**, når alle er inde.
3. Alle skriver et hemmeligt dansk ord på 5 bogstaver. Spillet går automatisk videre, når alle er klar.
4. **Uddeling:** Én ad gangen vælger, hvem der skal gætte ens ord. Man kan kun vælge folk, der ikke har fået et ord endnu.
5. Værten trykker **Start nedtælling**. Efter en fælles nedtælling spiller alle samtidig.
6. Resultaterne vises på tv'et. Tryk **Ny runde** for at spille igen. Den samlede stilling tælles med.

## Point

- Alle starter på 1000 point.
- Hvert forkert gæt koster 100 point, og hvert sekund koster 1 point.
- Gætter man ikke ordet på 6 forsøg, eller løber tiden ud, får man 0.
- Tidsgrænsen vælges i lobbyen (2, 3, 5 eller 10 minutter).

## Filer

| Fil | Hvad |
|---|---|
| `index.html` | Hele spillet (tv-skærm og telefon) |
| `config.js` | Firebase-konfigurationen |
| `words.js` | ~9.400 danske ord på 5 bogstaver, udledt af [Stavekontrolden](http://www.stavekontrolden.dk) (GPL/LGPL/MPL) |
| `vendor.js` | Firebase SDK 13.4.0 og qrcode-generator, samlet i én fil |
| `database.rules.json` | Adgangsregler til Firebase Realtime Database |

## Opsætning af Firebase (én gang)

1. Opret et Firebase-projekt.
2. **Authentication → Sign-in method → Anonymous → Enable**.
3. **Realtime Database → Create database** (locked mode).
4. **Realtime Database → Rules:** indsæt indholdet af `database.rules.json`, og tryk **Publish**.
5. Opret en web-app under **Project settings → Your apps**, og indsæt dens `firebaseConfig` i `config.js`.

## Tip

Lav et testspil med to telefoner dagen før festen.
