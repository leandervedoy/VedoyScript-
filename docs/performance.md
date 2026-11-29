---
title: Performance
sidebar_position: 14
---
# Performance methodology

We aim to reduce source verbosity without penalizing runtime speed or deployment size.

For equivalent implementations in JS/TS and VedoyScript, track:

- Nonblank, noncomment source lines;
- Generated and compressed output size, including dependencies;
- Cold start and warm runtime p50/p95 latency;
- Memory, CPU and correctness;
- Toolchain build time and developer maintenance effort.

**80% less source code and world's fastest runtime are ambitions, not established facts.** Evaluate with reproducible fixtures, real devices and published test scripts.


## Mandatory performance targets

For suitable equivalent workloads, target 2–5× CPU-intensive throughput, 30–60% lower memory, 30% lower CPU usage and 50% shorter cold startup for native programs relative to modern JavaScript engines, and approach Rust performance. These are not established results.

Evaluate AOT, LLVM or Cranelift, WASM, SIMD, vectorization, allocation, cache locality, escape analysis, inlining, constant folding, dead code elimination, PGO, LTO, generic specialization, parallelism and minimal runtime overhead. Avoid unnecessary garbage collection.

Compare V8, JavaScriptCore, Rust, Go and Python using equivalent algorithms, datasets, hardware and workloads. Record cold/warm startup, median, p95, memory, compile time and energy where reliable. A statistically reliable regression above 2% requires investigation and approved exception before merge. Correctness, security and stability take precedence. Report workloads where JavaScript wins. Do not manipulate benchmarks.

[Full performance requirements](https://github.com/leandervedoy/VedoyScript-/blob/quality/performance-robustness/docs/PERFORMANCE_REQUIREMENTS.md). Automated enforcement is not yet verified.
