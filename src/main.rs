use std::{collections::HashSet, env, fs, process};

fn identifier(s: &str) -> bool {
    let mut chars = s.chars();
    matches!(chars.next(), Some('A'..='Z' | 'a'..='z' | '_'))
        && chars.all(|c| c.is_ascii_alphanumeric() || c == '_')
}

fn binding(s: &str) -> bool {
    identifier(s) && !matches!(s, "await" | "break" | "case" | "catch" | "class" | "const" | "continue" | "debugger" | "default" | "delete" | "do" | "else" | "enum" | "export" | "extends" | "false" | "finally" | "for" | "function" | "if" | "implements" | "import" | "in" | "instanceof" | "interface" | "let" | "new" | "null" | "package" | "private" | "protected" | "public" | "return" | "static" | "super" | "switch" | "this" | "throw" | "true" | "try" | "typeof" | "var" | "void" | "while" | "with" | "yield" | "eval" | "arguments")
}

fn signature(line: &str) -> Result<(&str, Vec<&str>), &'static str> {
    let body = line.strip_prefix("Function ").and_then(|s| s.strip_suffix("):"))
        .ok_or("expected Function Name(parameters):")?;
    let (name, args) = body.split_once('(').ok_or("missing parameter list")?;
    if !binding(name) { return Err("invalid function name"); }
    let mut params = Vec::new();
    let mut seen = HashSet::new();
    if !args.trim().is_empty() {
        for arg in args.split(',').map(str::trim) {
            if !binding(arg) { return Err("invalid parameter"); }
            if params.len() >= 255 { return Err("too many parameters"); }
            if !seen.insert(arg) { return Err("duplicate parameter"); }
            params.push(arg);
        }
    }
    Ok((name, params))
}

mod expression;

fn compile(source: &str) -> Result<String, String> {
    let mut js = String::from("// Experimental VedoyScript output\n");
    let mut in_function = false;
    let mut names = HashSet::new();
    let mut locals = HashSet::new();
    for (index, raw) in source.lines().enumerate() {
        let line = raw.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        let indentation = raw.len() - raw.trim_start().len();
        if raw[..indentation].contains('\t') {
            return Err(format!("Line {}: tabs are not supported", index + 1));
        }
        if indentation == 0 {
            if in_function {
                js.push_str("}\n");
                in_function = false;
            }
            let (name, params) = signature(line)
                .map_err(|error| format!("Line {}: {error}", index + 1))?;
            if !names.insert(name) {
                return Err(format!("Line {}: duplicate function", index + 1));
            }
            locals.clear();
            locals.extend(params.iter().copied());
            js.push_str(&format!("function {name}({}) {{\n", params.join(", ")));
            in_function = true;
        } else if indentation == 4 && in_function {
            if let Some(body) = line.strip_prefix("Let ").and_then(|s| s.strip_suffix('.')) {
                let (name, value) = body.split_once(" = ")
                    .ok_or_else(|| format!("Line {}: invalid Let", index + 1))?;
                if !binding(name) || locals.contains(name) {
                    return Err(format!("Line {}: invalid assignment", index + 1));
                }
                let value = expression::emit(value, &locals).map_err(|e| format!("Line {}: {e}", index + 1))?;
                locals.insert(name);
                js.push_str(&format!("  const {name} = {value};\n"));
            } else if let Some(value) = line.strip_prefix("Return ").and_then(|s| s.strip_suffix('.')) {
                let value = expression::emit(value, &locals).map_err(|e| format!("Line {}: {e}", index + 1))?;
                js.push_str(&format!("  return {value};\n"));
            } else {
                return Err(format!("Line {}: unsupported statement", index + 1));
            }
        } else {
            return Err(format!("Line {}: unexpected indentation", index + 1));
        }
    }
    if in_function {
        js.push_str("}\n");
    }
    Ok(js)
}

fn main() {
    let args: Vec<_> = env::args().collect();
    if args.len() != 3 || args[1] != "compile" {
        eprintln!("Usage: vedoyscript compile <file.vdy>");
        process::exit(2);
    }
    let source = fs::read_to_string(&args[2]).unwrap_or_else(|error| {
        eprintln!("Read error: {error}");
        process::exit(1);
    });
    match compile(&source) {
        Ok(js) => print!("{js}"),
        Err(error) => {
            eprintln!("{error}");
            process::exit(1);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn compiles_simple_function() {
        let js = compile("Function Hello():\n    Let Name = \"Vedoy\".\n    Return Name.\n").unwrap();
        assert!(js.contains("function Hello() {"));
        assert!(js.contains("const Name = \"Vedoy\";"));
    }
    #[test]
    fn parameters_and_bindings() {
        let js = compile("Function Add(a, b):\n    Return a + b.").unwrap();
        assert!(js.contains("function Add(a, b)"));
        for input in ["Function F(a, a):", "Function F(a,):", "Function F(class):", "Function F(a):\n    Let a = 2.", "Function F():\nFunction F():"] {
            assert!(compile(input).is_err(), "{input}");
        }
    }
    #[test]
    fn simulated_developer_months() {
        for user in 0..100 {
            for month in 1..=12 {
                let count = (user * 17 + month * 13) % 16 + 1;
                let args = (0..count).map(|n| format!("p{n}")).collect::<Vec<_>>().join(", ");
                let input = format!("Function U{user}({args}):\n    Return p0.");
                assert!(compile(&input).unwrap().contains(&format!("U{user}({args})")));
                assert!(compile(&format!("Function U{user}({args}, p0):")).is_err());
            }
        }
    }
    #[test]
    fn expression_lifecycle_simulation() {
        for profile in 0..100 {
            for month in 1..=12 {
                let n = (profile * 13 + month * 7) % 100;
                let old = format!("Function F(x):\n    Let n = x + {n}.\n    Return n.");
                assert!(compile(&old).unwrap().contains(&format!("const n = x + {n};")));
                let upgrade = format!("Function F(x):\n    Let n = (x+{n})*2.\n    Return n-1.");
                assert!(compile(&upgrade).unwrap().contains("return n - 1;"));
                let bad = ["globalThis", "x.foo", "x()", "x=3", "x/*a*/", "(x+1"][(profile + month) % 6];
                assert!(compile(&format!("Function F(x):\n    Return {bad}.")).is_err());
                let depth = (profile + month) % 64 + 1;
                let load = format!("Function F(x):\n    Return {}x{}.", "(".repeat(depth), ")".repeat(depth));
                assert!(compile(&load).is_ok());
            }
        }
        assert!(compile("Function F():\n    Let x = x.").is_err());
    }

    #[test]
    fn rejects_bad_indentation() {
        assert!(compile("Function Hello():\n  Return 1.").is_err());
    }
    #[test]
    fn rejects_unknown_syntax() {
        assert!(compile("Execute Anything.").is_err());
    }
}
