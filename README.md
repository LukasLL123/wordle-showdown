# Wordle Showdown

Et Kahoot-agtigt Wordle-partyspil til nytår. Tv'et er fælles skærm, og alle spiller på deres egen telefon.

## Sådan spiller I

1. Åbn siden på den computer, der er koblet til tv'et, og tryk **Opret nyt spil**.
2. Alle scanner QR-koden på tv'et og skriver et navn. Værten trykker **Start spillet**, når alle er inde.
3. Alle skriver et hemmeligt dansk ord på 5 bogstaver. Spillet går automatisk videre, når alle er klar.
4. **Uddeling:** Én ad gangen vælger, hvem der skal gætte ens ord. Man kan kun vælge folk, der ikke har fået et ord endnu.
5. Værten trykker **Start nedtælling**. Efter en fælles nedtælling spiller alle samtidig.
6. Resultaterne vises på tv'et. Tryk **Ny runde** for at spille igen. Den samlede stilling tælles med.

## Det sjove ekstra

- **Lyd på tv'et:** Musik til lobbyen og spillet plus lydeffekter. Al lyd laves i browseren (`sound.js`), så der er ingen lydfiler. Knappen nederst til højre slår lyden til og fra.
- **Avatarer:** Hver spiller vælger en emoji, når de går ind.
- **Uddeling med gave:** Tv'et viser, hvem der giver sit ord til hvem.
- **Live-nyheder:** Tv'et viser bannere som "Emma knækkede Lukas' ord på 2 gæt!" eller "Oliver er på sidste forsøg!".
- **Reaktioner:** Spillere, der venter, kan sende emojis, som flyver hen over tv'et.
- **Dramatisk afsløring:** Resultaterne afsløres fra sidstepladsen og op, med trommehvirvel, podie og fyrværkeri. Telefonerne venter med at vise placeringen, til tv'et har afsløret den.
- **Priser:** Lynet, Heldig, Skarpskytten, Kæmperen, Sadisten og Sneglen.
- **Nedtælling til nytår:** Tv'et viser tiden til midnat det sidste døgn, tæller de sidste 10 sekunder ned og fejrer med fyrværkeri. Prøv det ved at tilføje `?nytaar=20` til adressen (så er der "nytår" om 20 sekunder).

## Point

- Alle starter på 1000 point.
- Hvert forkert gæt koster 100 point, og hvert sekund koster 1 point.
- Gætter man ikke ordet på 6 forsøg, eller løber tiden ud, får man 0.
- Tidsgrænsen vælges i lobbyen (2, 3, 5 eller 10 minutter).

## Filer

| Fil | Hvad |
|---|---|
| `index.html` | Hele spillet (tv-skærm og telefon) |
| `sound.js` | Musik og lydeffekter (Web Audio) |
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
