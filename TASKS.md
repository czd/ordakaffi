# ☕ Dagens oppdrag – Orðakaffi

Dere skal bygge et spill som lærer nordmenn islandsk – og dere skal gjøre det
**sammen med en AI**. Dere trenger ikke å kunne kode fra før. Jobben deres er å
lede AI-en: beskrive hva dere vil ha, teste resultatet, og si fra når noe er feil.
Det er slik mange utviklere faktisk jobber i dag.

Jobb dere nedover listen. Det er helt OK å ikke rekke alt – kvalitet slår kvantitet.

---

## 🤖 Slik jobber du med AI-en (les dette først!)

1. **Beskriv HVA du vil, ikke hvordan.** «Lag en knapp som viser neste ord i listen»
   fungerer bedre enn å prøve å diktere kode.
2. **Én ting om gangen.** Små endringer er lette å teste. Store endringer er kaos.
3. **Test alt selv.** AI-en sier gjerne «nå fungerer det». Det er ikke sant før
   DU har sett det fungere i nettleseren.
4. **Forstår du ikke koden?** Be AI-en forklare den, linje for linje. Det er lov –
   og det er sånn man lærer.
5. **Commit hver gang noe fungerer.** Da kan du alltid gå tilbake hvis noe ryker.
   (Se huskelappen nederst.)

### 🆘 Når du står fast

1. Les feilmeldingen. Hele.
2. Lim **hele feilmeldingen** inn i AI-chatten og skriv:
   *«Forklar denne feilen før du foreslår en løsning.»*
3. Fungerer ikke løsningen? Si nøyaktig hva som skjedde i stedet.
4. Helt fast i 15 minutter? Spør hverandre. Fortsatt fast? Spør en voksen.

---

## Oppdrag 0 – Gjør kaféen til din (oppvarming)

- [ ] Endre tittelen og underteksten til noe dere liker bedre
- [ ] Bytt fargene i `style.css` (tips: alle fargene ligger samlet øverst i `:root`)
- [ ] Legg til minst 5 nye ord i `words.json` – Nataniel er kvalitetskontroll på islandsken! 🇮🇸

## Oppdrag 1 – Ordentlige flashcards

- [ ] En **«Neste»-knapp** som går videre i ordlisten (ikke bare tilfeldig)
- [ ] En **«Forrige»-knapp**
- [ ] En teller som viser hvor du er, f.eks. **«7 av 38»**
- [ ] En **«Stokk om»-knapp** som blander rekkefølgen

## Oppdrag 2 – Quizmodus

- [ ] En quiz som viser et norsk ord og **fire islandske svaralternativer**
- [ ] Riktig svar blir grønt, feil svar blir rødt
- [ ] En poengteller
- [ ] En måte å bytte mellom flashcards og quiz på

## Oppdrag 3 – Fremgang

- [ ] En **streak**-teller: hvor mange riktige på rad? 🔥
- [ ] Lagre rekorden med `localStorage`, så den overlever at siden lastes på nytt
- [ ] Vis rekorden på skjermen

## Oppdrag 4 – Velg og vrak (bonus!)

Plukk det som frister mest – eller finn på noe eget:

- [ ] **Hint som falmer:** vis første bokstav i svaret som hint – og gi færre hint
      på ord du allerede kan godt
- [ ] **Uttale:** en 🔊-knapp som leser opp det islandske ordet (tips: spør AI-en
      om `SpeechSynthesis`)
- [ ] **Skjult álfur:** på Island bor det huldufólk... La en liten 🧝 dukke opp
      når du klarer 5 riktige på rad
- [ ] **Smart repetisjon:** ord du bommer på, dukker oftere opp igjen
- [ ] **Skrivemodus:** skriv det islandske ordet selv (godta æ/ø/å-tabber med
      islandske bokstaver? Dere bestemmer!)
- [ ] **Kategorivelger:** øv bare på f.eks. `kafé` eller `dyr`
- [ ] **Mørk/lys modus**
- [ ] Noe helt eget – overrask oss!

---

## 🎤 Slutten av dagen: Demo!

Vis frem spillet til teamet. Fortell:

- Hva er dere mest stolte av?
- Hva var vanskeligst?
- Hva sa AI-en som viste seg å være **feil**?

---

## 📌 Git-huskelapp

Kjør disse i terminalen hver gang noe fungerer:

```bash
git add .
git commit -m "Kort beskrivelse av hva du gjorde"
git push
```

Usikker på hva som har skjedd? `git status` er vennen din.
