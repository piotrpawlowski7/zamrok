# ZAMROK

Tower defense w jednym pliku HTML: 16 map, 48 bossów, czary, kombinacje wież, tryb kart i maraton bossów. Polski i angielski.

Zapada mrok. Zamek czuwa. · Darkness falls. The castle holds.

Strona: https://piotrpawlowski7.github.io/zamrok/

## Struktura
- `index.html`: cała gra (zasady między `CORE-START` a `CORE-END`, widok i dźwięk poniżej)
- `lang-en.js`: angielskie teksty (klucze to polskie oryginały)
- `assets/`: grafiki WebP, PNG i JPG generowane w Nano Banana
- `tools/check.sh`: testy przed każdym commitem
- `tools/twierdza-sim/`: symulacje balansu, testy zasad i skrypty grafik
- `tools/fixtures/basic-6a7099e.html`: wzorzec trybu Basic, z którym porównuje się `golden.mjs`

## Uruchomienie
Gra nie potrzebuje serwera ani instalacji: otwórz `index.html` w przeglądarce albo wystaw katalog jako stronę statyczną.

Testy (wymagają Node 18+):
```bash
sh tools/check.sh
```

## Pochodzenie
Projekt powstał jako część repozytorium `piotrpawlowski7/orbita-threejs` i został przeniesiony tu ze stanem `5dc53ea` (wersja Twierdza HD, przemianowana na ZAMROK).

## Prawa do grafik
Grafiki zostały wygenerowane przez AI (Gemini, model Nano Banana). Przed użyciem komercyjnym trzeba sprawdzić prawa.
