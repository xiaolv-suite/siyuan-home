import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

function walkSvelte(dir, out) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
        if (e.name === "node_modules" || e.name === "dist") continue;
        const p = join(dir, e.name);
        if (e.isDirectory()) walkSvelte(p, out);
        else if (e.name.endsWith(".svelte")) out.push(p);
    }
    return out;
}

function findUnkeyedEach(text) {
    const hits = [];
    const re = /\{#each\b/g;
    let m;
    while ((m = re.exec(text))) {
        let i = m.index + 6, depth = 1, quote = null, end = -1;
        for (; i < text.length; i++) {
            const c = text[i];
            if (quote) {
                if (c === "\\") { i++; continue; }
                if (c === quote) quote = null;
                continue;
            }
            if (c === '"' || c === "'" || c === "`") { quote = c; continue; }
            if (c === "{") depth++;
            else if (c === "}") { depth--; if (depth === 0) { end = i; break; } }
        }
        if (end < 0) continue;
        const raw = text.slice(m.index, end + 1);
        const inner = raw.slice(6, -1).trim();
        let hasKey = false;
        if (inner.endsWith(")")) {
            let d = 0, start = -1;
            for (let j = inner.length - 1; j >= 0; j--) {
                if (inner[j] === ")") d++;
                else if (inner[j] === "(") { d--; if (d === 0) { start = j; break; } }
            }
            if (start > 0 && /\bas\b/.test(inner.slice(0, start))) hasKey = true;
        }
        if (!hasKey) hits.push({ line: text.slice(0, m.index).split("\n").length, raw: raw.replace(/\s+/g, " ") });
    }
    return hits;
}

function scanUnkeyed() {
    const root = join(import.meta.dirname, "..", "src");
    const files = walkSvelte(root, []).sort();
    const hits = [];
    for (const file of files) {
        const text = readFileSync(file, "utf8");
        if (!text.includes("{#each")) continue;
        for (const h of findUnkeyedEach(text)) hits.push(`${relative(root, file)}:${h.line} ${h.raw}`);
    }
    return { files: files.length, hits };
}

describe("T-W2-13 Svelte keyed each", () => {
    it("src 下所有 {#each} 都带稳定 key（无无 key each）", () => {
        const { files, hits } = scanUnkeyed();
        expect(files).toBeGreaterThan(0);
        expect(hits).toEqual([]);
    });
});
