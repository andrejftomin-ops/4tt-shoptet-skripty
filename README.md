# 4TT – skripty pre Shoptet

Spoločné skripty pre e-shopy **stolnytenis.sk**, **pingpongobchod.cz** a **pingpongbolt.hu**.
Jazyk (SK/CZ/HU) sa vyberá automaticky podľa domény.

## Vloženie do Shoptetu
*Vzhľad a obsah → Editor → HTML kód → Pätička (pred uzatváracím tagom BODY):*

```html
<script src="https://cdn.jsdelivr.net/gh/andrejftomin-ops/4tt-shoptet-skripty@main/4tt.js" defer></script>
```

## Moduly v `4tt.js`
| Modul | Kde | Kedy |
|---|---|---|
| Upozornenie chlad – lepidlá | detail produktu, košík | celý rok |
| Upozornenie chlad – čističe | detail produktu, košík | november – marec (`CLEANER_MONTHS`) |
| Vianočné okno | 2. krok košíka (Doprava a platba) | 1. – 24. december (`XMAS_FROM`, `XMAS_TO`) |

Nastavenia sú na začiatku súboru `4tt.js`.

## Po zmene súboru
jsDelivr drží súbory v cache až 12 hodín. Okamžité obnovenie:
`https://purge.jsdelivr.net/gh/andrejftomin-ops/4tt-shoptet-skripty@main/4tt.js`
