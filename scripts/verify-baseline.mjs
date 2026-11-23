import fs from "node:fs";
import path from "node:path";
import cp from "node:child_process";

console.log("=== [S0] 小驴管家重构基准防线固化验证 ===");

// 1. 验证 vite.config.ts 的 codeSplitting: false
const viteConfig = fs.readFileSync("vite.config.ts", "utf-8");
if (!viteConfig.includes("codeSplitting: false")) {
    console.error("❌ 严重错误: vite.config.ts 未锁定 codeSplitting: false !");
    process.exit(1);
}
console.log("✓ vite.config.ts codeSplitting: false 校验通过");

// 2. 统计源码与测试文件行数 (标准换行符)
const list = (dir) =>
    cp.execSync("git ls-files " + dir, { encoding: "utf8" })
        .trim()
        .split("\n")
        .filter(Boolean);
const count = (files) =>
    files.reduce((acc, f) => {
        if (!fs.existsSync(f)) return acc;
        return acc + (fs.readFileSync(f, "utf8").match(/\n/g)?.length || 0);
    }, 0);

const srcFiles = list("src/").length;
const srcLines = count(list("src/"));
const testsFiles = list("tests/").length;
const testsLines = count(list("tests/"));

console.log(`✓ 源码统计: ${srcFiles} 文件, ${srcLines} LF 行`);
console.log(`✓ 测试统计: ${testsFiles} 文件, ${testsLines} LF 行`);

// 3. 验证主入口文件行数
const indexLines = fs.readFileSync("src/index.ts", "utf-8").match(/\n/g)?.length || 0;
console.log(`✓ src/index.ts 行数: ${indexLines}`);

// 4. 验证循环依赖上限 <= 9
try {
    const madgeOut = cp.execSync("npx madge --circular --extensions ts,js,svelte src/", { encoding: "utf8" });
    console.log("✓ madge 检测无循环依赖");
} catch (e) {
    const output = (e.stdout || "") + (e.stderr || "") + (e.message || "");
    const match = output.match(/Found (\d+) circular/);
    const count = match ? parseInt(match[1], 10) : 999;
    if (count <= 9) {
        console.log(`✓ madge 循环依赖受控: ${count} 处拓扑环 (基线 <= 9)`);
    } else {
        console.error(`❌ madge 循环依赖恶化: ${count} 处拓扑环 (基准上限为 9)`);
        process.exit(1);
    }
}

console.log("=== [S0] 基准固化校验全部合格 ===");
