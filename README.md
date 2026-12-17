# Kouzelné počty – souboj

Stejná hra jako [Kouzelné počty](https://rm60cz.github.io/kouzelne-pocty/), navíc s tlačítkem **SOUBOJ**:
víc dětí, každé na svém zařízení, počítá úplně stejné příklady a výsledky ostatních vidí až po dopočítání.

## Jak souboj funguje

- Jedno dítě klikne na **SOUBOJ → Založit nový souboj**. Souboj převezme jeho současné nastavení
  (bručoun, počet příkladů, číslice, zápis) a dostane **kód ze 4 číslic**.
- Ostatní kliknou na **SOUBOJ**, napíšou jméno a kód a dají **Připojit se**. Nastavení se jim samo přepne.
- Každý začne, kdy chce (Ano u bručouna). Příklady se losují ze společného „semínka“, takže je mají všichni stejné
  a ve stejném pořadí.
- Kdo dopočítá (nebo se šašek vzdá), odešle výsledek a hned uvidí tabulku. Kdo ještě počítá, cizí výsledky nevidí;
  v tabulce je jen „Ještě počítá: …“ a doplňuje se sama.
- Pořadí: nejvíc příkladů napoprvé, pak méně NEVÍM, pak kratší čas.
- Během souboje nejde měnit nastavení ani bručouna. NOVÁ HRA nebo obnovení stránky uprostřed souboje se počítá jako „vzdal se“,
  aby nešlo příklady zkoušet nanečisto.
- Souboj platí jeden den, pak se jeho kód může použít znovu.
- Výsledky, hvězdičky a Trénink se dál ukládají v zařízení jako dřív, souboj je jen přidává.

## Server: Firebase Realtime Database (zdarma)

Hra sama běží na GitHub Pages. Výsledky souboje se ukládají do Firebase Realtime Database v bezplatném tarifu Spark
(bez platební karty; 1 GB dat a 100 současných připojení, pro třídu víc než dost).

Hotový projekt: `kouzelne-pocty-souboj`, databáze `https://kouzelne-pocty-souboj-default-rtdb.europe-west1.firebasedatabase.app` (Belgie).

Jak se nastavoval (kdyby bylo potřeba znovu):

1. Otevři https://console.firebase.google.com a přihlas se Google účtem.
2. **Vytvořit projekt** (název např. `kouzelne-pocty-souboj`). Google Analytics můžeš vypnout.
3. Vlevo **Sestavení → Realtime Database → Vytvořit databázi**. Umístění **Belgie (europe-west1)**,
   režim **uzamčený** (locked mode).
4. Záložka **Pravidla**: smaž, co tam je, vlož celý obsah souboru `firebase-rules.json` a klikni **Publikovat**.
5. Záložka **Data**: nahoře je adresa databáze. Je doplněná v `index.html` v řádku `const DB_URL=...`

Žádné heslo ani klíč do hry nepatří, pravidla dovolují jen zakládat souboje, přidávat hráče a jednou zapsat výsledek.

## Zkoušení v počítači

`node test-server.js` a otevřít http://localhost:5173. Zkušební server napodobuje Firebase (data jen v paměti).
S adresou http://localhost:5173/?firebase hra i v počítači mluví se skutečnou databází.
Druhého hráče jde vyzkoušet v druhém okně na http://127.0.0.1:5173 (má vlastní úložiště).

## Poznámky

- Hra je na stejné adrese `rm60cz.github.io` jako původní Kouzelné počty, proto sdílí i jejich data v prohlížeči:
  stejné děti s PINy, rodičovský kód, výsledky i Trénink.
- Šikovný hráč by si cizí výsledky mohl přečíst přes vývojářské nástroje prohlížeče. Pro dětské soutěžení to nevadí.
- Přihlašování dětí, rodičovský režim, centrální kódy a zkratka fungují stejně jako v původní hře
  (zkratka je během souboje vypnutá).
