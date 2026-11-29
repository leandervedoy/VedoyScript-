//! Bounded validation and canonical emission for the experimental JS backend.
//! No raw JavaScript fragments, calls, member access or comments are accepted.
use std::collections::HashSet;

const MAX_BYTES: usize = 16 * 1024;
const MAX_DEPTH: usize = 64;

pub(super) fn emit(input: &str, locals: &HashSet<&str>) -> Result<String, &'static str> {
    if input.len() > MAX_BYTES {
        return Err("expression too long");
    }
    let bytes = input.as_bytes();
    let mut i = 0;
    let mut depth = 0;
    let mut operand = true;
    let mut output = String::with_capacity(input.len());
    while i < bytes.len() {
        if matches!(bytes[i], b' ' | b'\t') {
            i += 1;
            continue;
        }
        let start = i;
        let b = bytes[i];
        if operand {
            match b {
                b'(' => {
                    depth += 1;
                    if depth > MAX_DEPTH {
                        return Err("expression nesting limit exceeded");
                    }
                    i += 1;
                }
                b'+' | b'-' | b'!' => i += 1,
                b'0'..=b'9' => {
                    i += 1;
                    while i < bytes.len() && bytes[i].is_ascii_digit() {
                        i += 1;
                    }
                    if b == b'0' && i > start + 1 {
                        return Err("leading zero in number");
                    }
                    if bytes.get(i) == Some(&b'.') {
                        i += 1;
                        let fraction = i;
                        while i < bytes.len() && bytes[i].is_ascii_digit() {
                            i += 1;
                        }
                        if i == fraction {
                            return Err("expected fraction digits");
                        }
                    }
                    operand = false;
                }
                b'"' => {
                    i += 1;
                    loop {
                        match bytes.get(i).copied() {
                            None => return Err("unterminated string"),
                            Some(b'"') => {
                                i += 1;
                                break;
                            }
                            Some(b'\\') => {
                                i += 1;
                                if !matches!(bytes.get(i).copied(), Some(b'"' | b'\\' | b'n' | b'r' | b't' | b'b' | b'f')) {
                                    return Err("unsupported string escape");
                                }
                                i += 1;
                            }
                            Some(0..=31 | 127) => return Err("control character in string"),
                            Some(_) => i += 1,
                        }
                    }
                    if input[start..i].chars().any(|c| c.is_control() || matches!(c, '\u{2028}' | '\u{2029}')) {
                        return Err("control character in string");
                    }
                    operand = false;
                }
                b'a'..=b'z' | b'A'..=b'Z' | b'_' => {
                    i += 1;
                    while i < bytes.len() && (bytes[i].is_ascii_alphanumeric() || bytes[i] == b'_') {
                        i += 1;
                    }
                    let name = &input[start..i];
                    if !matches!(name, "true" | "false" | "null") && !locals.contains(name) {
                        return Err("unknown identifier");
                    }
                    operand = false;
                }
                _ => return Err("expected expression operand"),
            }
        } else if b == b')' {
            if depth == 0 {
                return Err("unexpected closing parenthesis");
            }
            depth -= 1;
            i += 1;
        } else {
            let tail = &bytes[i..];
            let len = if [b"===".as_slice(), b"!==".as_slice()].iter().any(|op| tail.starts_with(op)) {
                3
            } else if [b"<=".as_slice(), b">=".as_slice(), b"&&".as_slice(), b"||".as_slice()].iter().any(|op| tail.starts_with(op)) {
                2
            } else if matches!(b, b'+' | b'-' | b'*' | b'/' | b'%' | b'<' | b'>') {
                1
            } else {
                return Err("expected expression operator");
            };
            i += len;
            operand = true;
        }
        // Separate every token: "- -1" must never become the JS decrement operator.
        if !output.is_empty() {
            output.push(' ');
        }
        output.push_str(&input[start..i]);
    }
    if operand || depth != 0 {
        return Err("incomplete expression");
    }
    Ok(output)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn literals_and_operators() {
        let locals = HashSet::from(["a", "b"]);
        for (source, expected) in [
            ("a+b*2", "a + b * 2"),
            ("(a+b)*2", "( a + b ) * 2"),
            ("a--b", "a - - b"),
            ("a===b && !false", "a === b && ! false"),
            ("\"Vedøy; {}\"", "\"Vedøy; {}\""),
            ("\"a\\\"b\"", "\"a\\\"b\""),
            ("0.25", "0.25"),
        ] {
            assert_eq!(emit(source, &locals).unwrap(), expected);
        }
    }

    #[test]
    fn rejects_raw_javascript_and_invalid_tokens() {
        let locals = HashSet::from(["a"]);
        for source in [
            "", "a+", "(a", "a)", "a b", "a=1", "a.foo", "a()", "a[0]",
            "globalThis", "a/*comment*/+1", "a//comment", "\x60x\x60",
            "01", "1.", "a == 1", "a & 1", "\"unterminated",
            "\"\\x41\"", "\"\u{2028}\"", "a;1", "a\u{00a0}+1", "💥",
        ] {
            assert!(emit(source, &locals).is_err(), "{source:?}");
        }
    }

    #[test]
    fn bounds() {
        let locals = HashSet::new();
        let nested = |n| format!("{}1{}", "(".repeat(n), ")".repeat(n));
        assert!(emit(&nested(MAX_DEPTH), &locals).is_ok());
        assert!(emit(&nested(MAX_DEPTH + 1), &locals).is_err());
        assert!(emit(&" ".repeat(MAX_BYTES + 1), &locals).is_err());
    }
}
