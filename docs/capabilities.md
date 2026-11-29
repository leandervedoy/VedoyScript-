---
title: Supported capabilities
sidebar_position: 9
---
# Capability matrix

The standalone Rust compiler on main is an experimental JavaScript emitter, not a production runtime. Forge UI examples belong to a separate experimental toolchain.

| Area | Status |
| --- | --- |
| Zero-argument functions, Let and Return | Implemented in standalone prototype |
| Positional parameters and duplicate binding validation | Draft PR #3; tests not yet verified |
| Full expression parser, AST, types, control flow, modules, errors, async | Planned |
| Arrays, objects, standard library, classes and interfaces | Planned for standalone compiler |
| HTML, CSS, UI interactions | Separate Forge experiments; not standalone support |
| HTTP, GraphQL, SQL, authentication | Planned |
| Package manager, debugger, editor tooling | Planned |
| Native AOT, LLVM/Cranelift, WASM, SIMD | Planned |
| Shopify adapter | Planned; no production integration |

[Compiler source](https://github.com/leandervedoy/VedoyScript-/blob/main/src/main.rs) · [Development updates](/updates)

No benchmark or passing-test claim is implied by a draft implementation.
