# Installed offline timings

Run node r2-benchmark.mjs after building. Baseline is the preserved local C04-R2 log. Both runs use Playwright Chromium on Windows and the same benchmark. The independent Linux numbers are not a controlled comparison. Five pages in a browser context after worker installation. First means first visit per page. Warm visits reuse that page. Visible and keyboard columns report median and p95 in milliseconds. Each subject has five first and ten repeat observations. Search has only five per condition so its p95 is the slowest sample. Focus readiness is a proxy for interactivity. The results are variable, especially search. No reliable claim about fresh network startup, physical mobile devices, large imports, restoration time or long-session heap growth.

## C04-R2

~~~text
153.0.8010.12 win32 10.0.22631 AMD Ryzen 7 5800H with Radeon Graphics         
navigation first 30 visible [ 118, 275 ] keyboard [ 149, 315 ]
navigation warm 60 visible [ 21, 53 ] keyboard [ 38, 84 ]
course first 5 visible [ 129, 146 ] keyboard [ 165, 170 ]
course warm 10 visible [ 23, 53 ] keyboard [ 45, 68 ]
vocabulary first 5 visible [ 139, 152 ] keyboard [ 157, 169 ]
vocabulary warm 10 visible [ 15, 23 ] keyboard [ 34, 43 ]
grammar first 5 visible [ 273, 319 ] keyboard [ 308, 357 ]
grammar warm 10 visible [ 22, 77 ] keyboard [ 41, 113 ]
kanji first 5 visible [ 64, 68 ] keyboard [ 83, 86 ]
kanji warm 10 visible [ 15, 32 ] keyboard [ 36, 48 ]
sentences first 5 visible [ 108, 128 ] keyboard [ 138, 153 ]
sentences warm 10 visible [ 40, 49 ] keyboard [ 56, 89 ]
library first 5 visible [ 16, 18 ] keyboard [ 33, 40 ]
library warm 10 visible [ 8, 14 ] keyboard [ 29, 36 ]
search first 5 visible [ 236, 268 ] keyboard [ 286, 323 ]
search warm 5 visible [ 236, 376 ] keyboard [ 260, 403 ]

~~~

## C05

~~~text
153.0.8010.12 win32 10.0.22631 AMD Ryzen 7 5800H with Radeon Graphics         
navigation first 30 visible [ 118, 274 ] keyboard [ 137, 307 ]
navigation warm 60 visible [ 20, 50 ] keyboard [ 38, 72 ]
course first 5 visible [ 129, 139 ] keyboard [ 162, 165 ]
course warm 10 visible [ 19, 57 ] keyboard [ 45, 73 ]
vocabulary first 5 visible [ 145, 151 ] keyboard [ 163, 171 ]
vocabulary warm 10 visible [ 15, 20 ] keyboard [ 32, 41 ]
grammar first 5 visible [ 270, 315 ] keyboard [ 306, 350 ]
grammar warm 10 visible [ 23, 75 ] keyboard [ 38, 110 ]
kanji first 5 visible [ 64, 68 ] keyboard [ 84, 89 ]
kanji warm 10 visible [ 18, 27 ] keyboard [ 37, 40 ]
sentences first 5 visible [ 107, 119 ] keyboard [ 128, 137 ]
sentences warm 10 visible [ 40, 44 ] keyboard [ 54, 72 ]
library first 5 visible [ 16, 18 ] keyboard [ 30, 35 ]
library warm 10 visible [ 8, 16 ] keyboard [ 30, 37 ]
search first 5 visible [ 237, 295 ] keyboard [ 289, 365 ]
search warm 5 visible [ 128, 374 ] keyboard [ 154, 405 ]
~~~
