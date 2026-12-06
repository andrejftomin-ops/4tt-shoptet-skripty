# 4TT – skripty pre Shoptet

Spoločné skripty pre e-shopy **stolnytenis.sk**, **pingpongobchod.cz** a **pingpongbolt.hu**.
Jazyk (SK/CZ/HU) sa vyberá automaticky podľa domény.

## Vloženie do Shoptetu
*Vzhľad a obsah → Editor → HTML kód → Pätička (pred uzatváracím tagom BODY):*

```html
<!-- 4TT skripty (GitHub: andrejftomin-ops/4tt-shoptet-skripty) -->
<script>(function(){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/andrejftomin-ops/4tt-shoptet-skripty@main/4tt.js?v='+new Date().toISOString().slice(0,10);s.defer=true;document.head.appendChild(s);})();</script>
```

Parameter `?v=` sa mení každý deň, takže prehliadače zákazníkov si súbor stiahnu nanovo najneskôr na druhý deň (bez neho by si ho mohli držať až 7 dní).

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
