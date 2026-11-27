export interface CodeToken {
  kind: "plain" | "comment" | "string" | "keyword" | "builtin" | "number";
  text: string;
}

const pythonKeywords = new Set([
  "and", "as", "assert", "async", "await", "break", "class", "continue", "def", "del", "elif", "else",
  "except", "False", "finally", "for", "from", "global", "if", "import", "in", "is", "lambda", "None",
  "nonlocal", "not", "or", "pass", "raise", "return", "True", "try", "while", "with", "yield",
]);
const pythonBuiltins = new Set([
  "abs", "all", "any", "bool", "dict", "enumerate", "float", "input", "int", "len", "list", "map", "max",
  "min", "print", "range", "set", "str", "sum", "tuple", "type", "zip",
]);
const pythonTokenPattern = /#[^\r\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b/g;

export function highlightCode(code: string, language: string): CodeToken[] {
  if (language.trim().toLowerCase() !== "python") return [{ kind: "plain", text: code }];

  const tokens: CodeToken[] = [];
  let cursor = 0;
  for (const match of code.matchAll(pythonTokenPattern)) {
    const index = match.index ?? cursor;
    if (index > cursor) tokens.push({ kind: "plain", text: code.slice(cursor, index) });
    const text = match[0];
    let kind: CodeToken["kind"] = "plain";
    if (text.startsWith("#")) kind = "comment";
    else if (text.startsWith("\"") || text.startsWith("'")) kind = "string";
    else if (/^\d/.test(text)) kind = "number";
    else if (pythonKeywords.has(text)) kind = "keyword";
    else if (pythonBuiltins.has(text)) kind = "builtin";
    tokens.push({ kind, text });
    cursor = index + text.length;
  }
  if (cursor < code.length) tokens.push({ kind: "plain", text: code.slice(cursor) });
  return tokens;
}
