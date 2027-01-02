import { describe, it, expect, vi } from 'vitest';
import { safeCopyText } from '@/libs/core/lv-window-bus';
import * as fs from 'node:fs';
import * as path from 'node:path';

/**
 * 剪贴板失败路径覆盖率契约（R28）：
 * 源码中每一处 navigator.clipboard.writeText 调用，必须满足以下之一：
 * 1) 语句链携带 .catch(...)；
 * 2) .then(okFn, failFn) 双参拒绝回调；
 * 3) 被显式 try { ... } catch ( ...) 包裹。
 * 防止剪贴板写入权限被拒绝或非安全上下文中出现未捕获异常导致 UI 静默失败。
 */
describe('Clipboard Error-Handling Coverage Contracts (R28)', () => {
  const root = path.resolve(__dirname, '../..');

  function walk(dir: string, out: string[] = []): string[] {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (['node_modules', 'dist', 'build', 'release'].includes(e.name)) continue;
        walk(p, out);
      } else if (/\.(ts|svelte)$/.test(e.name)) out.push(p);
    }
    return out;
  }

  function balancedParens(src: string, openIdx: number, max = 600): number {
    let depth = 0;
    for (let i = openIdx; i < Math.min(src.length, openIdx + max); i++) {
      if (src[i] === '(') depth++;
      else if (src[i] === ')') { depth--; if (depth === 0) return i; }
    }
    return -1;
  }

  function hasTwoArgThen(src: string, from: number): boolean {
    const thenIdx = src.indexOf('.then(', from);
    if (thenIdx < 0 || thenIdx > from + 500) return false;
    const close = balancedParens(src, thenIdx + 5);
    if (close < 0) return false;
    let depth = 0;
    for (let i = thenIdx + 6; i < close; i++) {
      if (src[i] === '(') depth++;
      else if (src[i] === ')') depth--;
      else if (src[i] === ',' && depth === 0) return true;
    }
    return false;
  }

  function uncoveredSites(src: string): number[] {
    const out: number[] = [];
    for (const m of src.matchAll(/clipboard\.writeText\s*\(/g)) {
      const pos = m.index;
      const window = src.slice(pos, pos + 500);
      if (/\.catch\s*\(/.test(window) || hasTwoArgThen(src, pos)) continue;
      const before = src.slice(Math.max(0, pos - 2500), pos);
      const after = src.slice(pos, pos + 3000);
      const tryIdx = before.lastIndexOf('try {') >= 0 || before.lastIndexOf('try{') >= 0;
      if (tryIdx && /\bcatch\b/.test(after)) continue;
      const line = src.slice(0, pos).split('\n').length;
      out.push(line);
    }
    return out;
  }

  it('管家源码内所有 clipboard.writeText 调用均有失败处理 (catch/try-catch)', () => {
    const offenders: string[] = [];
    for (const file of walk(path.join(root, 'src'))) {
      const src = fs.readFileSync(file, 'utf8');
      if (!/clipboard\.writeText\s*\(/.test(src)) continue;
      for (const line of uncoveredSites(src)) {
        offenders.push(`${path.relative(root, file)}:${line}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it('T-P0-02：业务代码不再直接调用 navigator.clipboard.writeText（统一经 safeCopyText）', () => {
    const offenders: string[] = [];
    for (const file of walk(path.join(root, 'src'))) {
      const rel = path.relative(root, file).replace(/\\/g, '/');
      if (rel === 'src/libs/core/lv-window-bus.ts') continue;
      const src = fs.readFileSync(file, 'utf8');
      if (/navigator\.clipboard\.writeText\s*\(/.test(src)) offenders.push(rel);
    }
    expect(offenders).toEqual([]);
  });

  it('safeCopyText：安全上下文直接写入；不可用/被拒时降级 execCommand(copy)；均失败返回 false', async () => {
    const writeText = vi.fn(async () => undefined);
    const okDoc: any = { defaultView: { navigator: { clipboard: { writeText } } }, createElement: vi.fn(), execCommand: vi.fn() };
    await expect(safeCopyText('hello', okDoc)).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('hello');

    // 非安全上下文/权限拒绝：clipboard.writeText 抛错后回退 textarea + execCommand
    const area = { value: '', style: { cssText: '' }, setAttribute: vi.fn(), focus: vi.fn(), select: vi.fn(), setSelectionRange: vi.fn(), parentNode: { removeChild: vi.fn() } };
    const appendChild = vi.fn();
    const execCommand = vi.fn(() => true);
    const fallbackDoc: any = {
      defaultView: { navigator: { clipboard: { writeText: vi.fn(async () => { throw new Error('denied'); }) } } },
      body: { appendChild },
      createElement: vi.fn(() => area),
      execCommand,
    };
    await expect(safeCopyText('fallback text', fallbackDoc)).resolves.toBe(true);
    expect(area.value).toBe('fallback text');
    expect(appendChild).toHaveBeenCalledWith(area);
    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(area.parentNode.removeChild).toHaveBeenCalledWith(area);

    // 无 clipboard 且 execCommand 返回 false → false（调用方据此抛错）
    const failDoc: any = {
      defaultView: { navigator: {} },
      body: { appendChild },
      createElement: vi.fn(() => ({ ...area, parentNode: { removeChild: vi.fn() } })),
      execCommand: vi.fn(() => false),
    };
    await expect(safeCopyText('x', failDoc)).resolves.toBe(false);
    // 无 document 能力 → false，不抛错
    await expect(safeCopyText('x', null)).resolves.toBe(false);
  });
});
