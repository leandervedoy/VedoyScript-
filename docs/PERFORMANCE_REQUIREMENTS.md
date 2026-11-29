# Mandatory Performance Requirements

VedoyScript skal utvikles med mål om å overgå JavaScript og TypeScript i kjørehastighet, minneeffektivitet og ressursbruk der dette er teknisk mulig.

## Kompilator og kjøremotor

- Ahead-of-Time Compilation (AOT).
- Native maskinkode.
- LLVM eller Cranelift.
- WebAssembly-optimalisering.
- SIMD-instruksjoner.
- Automatisk vektorisering.
- Zero-cost abstractions.
- Effektiv minneallokering.
- Cache-optimaliserte datastrukturer.
- Escape analysis.
- Function inlining.
- Constant folding.
- Dead code elimination.
- Profile-guided optimization.
- Link-time optimization.
- Automatisk spesialisering av generiske funksjoner.
- Effektiv parallellisering.
- Minimal runtime overhead.
- Unngå unødvendig garbage collection.
- Plattformspesifikk maskinkodeoptimalisering.

## Målbare ytelsesmål

Sammenlignet med moderne JavaScript-motorer:

- 2–5 ganger raskere CPU-intensive beregninger.
- 30–60 % lavere minnebruk.
- 30 % lavere CPU-belastning ved sammenlignbare arbeidsoppgaver.
- 50 % kortere oppstartstid for egnede native programmer.
- Ytelse nær Rust ved tilsvarende optimaliserte algoritmer.

Dette er utviklingsmål, ikke garanterte resultater.

## Obligatorisk ytelsestesting

Sammenlign kontinuerlig med V8, JavaScriptCore, Rust, Go og Python.

Bruk identiske algoritmer, datasett, maskinvare og arbeidsbelastninger. Rapporter både kald og varm oppstart, median, p95, minnebruk, kompileringstid og energiforbruk der dette kan måles pålitelig.

Alle nye funksjoner skal gjennomgå automatisert regresjonstesting. En statistisk pålitelig ytelsesreduksjon på mer enn 2 % skal blokkere sammenslåing inntil årsaken er undersøkt og eventuelle avvik er godkjent.

Prioriter alltid korrekthet, sikkerhet og stabilitet foran mikrooptimaliseringer.

Ikke manipuler benchmarks eller fjern funksjonalitet for å oppnå bedre resultater. Dokumenter også arbeidsbelastninger der JavaScript er raskere.
