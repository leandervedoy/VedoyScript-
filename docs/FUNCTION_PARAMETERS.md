# Experimental function parameters

Syntax: `Function Add(a, b):` with four-space-indented `Return a + b.`. The JavaScript backend emits positional parameters. Names must be ASCII identifiers, not reserved JavaScript bindings. Duplicate function names, parameters and local bindings are rejected. Maximum 255 parameters. Existing zero-argument syntax remains supported.

The regression test models 100 synthetic profiles across 12 virtual months, varying parameter count and testing duplicate rejection (2,400 compile checks). This is a narrow deterministic parser test, not a simulation of real users, production traffic or full application lifecycles. Runtime execution, type checking, general expression parsing, cross-language benchmarking and native code generation remain outstanding. Local Rust toolchain was unavailable; tests have not been verified locally. No performance gains are claimed.
