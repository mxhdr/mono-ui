#!/usr/bin/env node
// Usage: node audit.ts <file or dir> [...]   (Node 22.18+ or: npx tsx audit.ts)
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const rules: [name: string, pattern: RegExp][] = [
  ["gradient", /\bbg-(gradient|linear|radial|conic)\b|(linear|radial|conic)-gradient\(/],
  ["hue class (use tokens)", /\b(bg|text|border|ring|fill|stroke|from|to|via|shadow|outline)-(purple|violet|indigo|fuchsia|pink|blue|sky|cyan|teal|emerald|green|lime|yellow|amber|orange|red|rose|slate|gray|zinc|stone)-\d{2,3}\b/],
  ["raw color (use tokens)", /(?<![&\w/])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b(?![\w-])/],
  ["emoji", /\p{Emoji_Presentation}|\p{Extended_Pictographic}️/u],
  ["all caps label", /(?<=["'`\s:])uppercase(?=["'`\s])/],
  ["transition-all", /\btransition-all\b|transition:\s*all\b/],
  ["focus removed", /\boutline-(none|hidden)\b(?!.*focus-visible:)/],
  ["native picker (use styled Select)", /<select(?=[\s>])/],
  ["decorative motion", /\banimate-(bounce|ping)\b/],
  ["shadow (overlays only)", /\bshadow-(md|lg|xl|2xl)\b|\bdrop-shadow/],
  ["blur (use glass-overlay)", /\bbackdrop-blur/],
  ["accent stripe", /\bborder-l-[248]\b/],
  ["text under 12px", /\btext-\[(?:[0-9]|1[01])px\]/],
  ["click handler on non-control", /<(div|span|li)\b[^>]*\bonClick=/],
  ["dead link", /href=["']#["']/],
  ["zoom disabled", /user-scalable\s*=\s*no|maximum-?[sS]cale["']?\s*[:=]\s*1\b/],
  ["use dvh", /\b(min-)?h-screen\b/],
  ["asChild (Base UI uses render)", /\basChild\b/],
  ["filler copy", /lorem ipsum|\b(seamless(ly)?|supercharge|unleash|unlock your|elevate your|revolutioni[sz]e|game.chang)/i],
  ["placeholder identity", /\b(John|Jane) Doe\b|\bAcme\b/],
];

const skip = new Set(["node_modules", ".next", ".git", "dist", "build"]);

function walk(path: string): string[] {
  if (statSync(path).isDirectory()) {
    return readdirSync(path).filter((n) => !skip.has(n)).flatMap((n) => walk(join(path, n)));
  }
  return [".tsx", ".ts", ".jsx", ".js", ".css"].includes(extname(path)) ? [path] : [];
}

const targets = process.argv.slice(2);
if (targets.length === 0) {
  console.error("usage: node audit.ts <file or dir> [...]");
  process.exit(2);
}

let count = 0;
const files = targets.flatMap(walk);
for (const file of files) {
  const lines = readFileSync(file, "utf8").split("\n");
  // Token definitions are where raw colors belong.
  const isTokens = extname(file) === ".css" && lines.some((l) => l.includes("--background:"));
  let cardDepth = 0;
  lines.forEach((line, i) => {
    const report = (name: string) => {
      count++;
      console.log(`${file}:${i + 1}  ${name}  ${line.trim().slice(0, 100)}`);
    };
    const ignored = line.includes("audit-ignore") || (lines[i - 1] ?? "").includes("audit-ignore");
    for (const [name, pattern] of rules) {
      if (ignored || (isTokens && name === "raw color (use tokens)")) continue;
      if (pattern.test(line)) report(name);
    }
    for (const tag of line.matchAll(/<(\/?)(Card|Panel)(?=[\s/>]|$)([^>]*?)(\/?)>|<(Card|Panel)(?=\s|$)/g)) {
      if (tag[1] === "/") cardDepth = Math.max(0, cardDepth - 1);
      else {
        if (cardDepth > 0 && !ignored) report("nested card");
        if (tag[4] !== "/") cardDepth++;
      }
    }
  });
}

console.log(`\n${count} finding(s) in ${files.length} file(s)`);
process.exit(count ? 1 : 0);
