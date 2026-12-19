# Kouzelné počty – souboj

Souboj ve stylu [Kouzelných počtů](https://rm60cz.github.io/kouzelne-pocty/): víc hráčů, každý na svém zařízení,
počítá úplně stejné příklady. Žádné přihlašování, PINy ani ukládání: stačí jméno a kód.

## Jak to funguje

- Každý klikne na **Ano** (nebo **SOUBOJ**) a napíše své jméno.
- **Zakladatel** dá **Nová hra** a hned uvidí **kód ze 4 číslic**, který nadiktuje ostatním.
  Pak si v klidu vybere bručouna a příklady. Souboj začne, až zmáčkne **Ano**: jemu hned a ostatním se nabídne.
- Ostatní dají **Připojit se ke hře** a napíšou kód. Po 4. číslici se připojí sami.
- Kód platí **celou dobu**. Pod jedním kódem se dá odehrát kolik soubojů chcete, kód se nemění.
- **Jen zakladatel** určuje, co se bude počítat (bručoun, počet příkladů, číslice, zápis), a **jen on spouští souboje**:
  po dohrání klikne na **Ano** (nebo **Další souboj**). Ostatním se nový souboj nabídne sám.
- Zakladatel hraje jako každý jiný: pořadí uvidí, až svou sérii dopočítá.
- V každém souboji mají všichni stejné příklady ve stejném pořadí (losují se ze společného „semínka“).
- **Pořadí** je přímo na stránce a doplňuje se, jak kdo dopočítá. Kdo ještě počítá, pořadí nevidí.
  Až dopočítá (nebo se vzdá) poslední, všichni vidí **konečné pořadí**.
  Řadí se podle počtu příkladů napoprvé, pak méně NEVÍM, pak kratšího času.
- **Moje souboje** ukáže všechny souboje od otevření stránky i s místem. Po zavření stránky se vynulují.
- Když zakladatel dá **Ukončit kód** nebo zavře stránku, hra skončí všem a pod tímto kódem se už nehraje.
  Kdo zrovna počítá, tomu hra také skončí.
- Hráč může odejít tlačítkem **Odejít**. Kdo uprostřed počítání dá NOVÁ HRA nebo obnoví stránku, v tom souboji se vzdal.
- Do zařízení se ukládá jen rozehraný souboj (pojistka proti obnovení stránky), nic jiného.

## Server: Firebase Realtime Database (zdarma)

Hra sama běží na GitHub Pages. Souboje se ukládají do Firebase Realtime Database v bezplatném tarifu Spark
(bez platební karty; 1 GB dat a 100 současných připojení).

Projekt: `kouzelne-pocty-souboj`, databáze `https://kouzelne-pocty-souboj-default-rtdb.europe-west1.firebasedatabase.app` (Belgie).

Data: `souboje/<kód>` = `{t, by, kolo (0 = zatím žádný souboj), kola: {1: {m, d1, d2, lay, pc, seed, t, vysledky: {...}}, 2: ...}, hraci: {...}, konec}`.

Pravidla (`firebase-rules.json`, vkládají se v konzoli Firebase: Realtime Database → Pravidla → Publikovat) dovolují:
- založit kód, jen když je volný, ukončený, nebo starší než den;
- přidat hráče, nový souboj a výsledek, každé jen jednou a jen dokud kód není ukončený;
- zapsat konec jen jednou. Číst celý seznam kódů nejde.
- hlasový hovor: hráč pod kódem zapíše, že je v hovoru (`hlas/<pid>`), a pozvánky ke spojení (`sig/<a>_<b>`). Zvuk jde přímo mezi zařízeními (WebRTC, jen veřejné STUN servery Google, bez TURN), na server ne.

Žádné heslo ani klíč do hry nepatří.

## Zkoušení v počítači

`node test-server.js` a otevřít http://localhost:5173. Zkušební server napodobuje Firebase (data jen v paměti).
S adresou http://localhost:5173/?firebase hra i v počítači mluví se skutečnou databází.
Druhého hráče jde vyzkoušet v druhém okně na http://127.0.0.1:5173.

## Poznámky

- Na mobilu se konec nemusí odeslat, když zakladatel prohlížeč jen „odsune“ v přepínači aplikací.
  Spolehlivé je tlačítko **Ukončit kód**.
- Šikovný hráč by si cizí výsledky mohl přečíst přes vývojářské nástroje prohlížeče. Pro soutěžení pro zábavu to nevadí.
