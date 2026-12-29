# Symulacje i grafiki

Reguły gry w `index.html` (między `CORE-START` a `CORE-END`) nie używają przeglądarki, więc da się je testować w Node.

| Skrypt | Do czego |
|---|---|
| `golden.mjs` | tryb Basic musi grać identycznie jak w wersji `6a7099e` (`../fixtures/basic-6a7099e.html`, 120 gier, 1440 fal) |
| `skills.mjs` | testy zasad Advanced: czary, moce bossów, wrogowie, wieże, mapy 11–13, gwiazdki, wyzwanie dnia, zapis gry |
| `tune.mjs [mapy] [gry]` | dobiera życie wrogów na mapach Advanced; `LATE=1` dobiera wzrost życia na falach 13–20; `FIX=1` tylko mierzy obecne wartości |
| `fair.mjs [mapy] [gry]` | dobiera życie wrogów na mapę i poziom trudności dla trzech typów graczy (nowicjusz, niedzielny, dobry); `FIX=1` tylko mierzy, `TREE=5,5,5 FIX=1` mierzy z ulepszeniami z Kuźni (ile w każdej gałęzi) |
| `compare.mjs` | sprawdza, czy żadna specjalizacja ani nowa wieża nie dominuje |
| `modes.mjs` | długość Trybu kart i Maratonu bossów; `CARDS=all` mierzy siłę każdej karty |
| `mapdraw.mjs` | podgląd układu mapy w terminalu |
| `syntax.mjs` | sprawdza, czy cały skrypt strony się parsuje |
| `lang.mjs` | sprawdza, czy każdy napis ma angielską wersję i czy słownik nie ma zbędnych wpisów |
| `art/` (narzędzia do grafik: wymagają `assets-src/` i `awwards-level-website`, których tu nie ma) | prompty i konwersja grafik (klucz Gemini tylko przez `--env-file`, nigdy w repo) |
