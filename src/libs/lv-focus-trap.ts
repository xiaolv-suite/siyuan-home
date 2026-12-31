// GENERATED — do not edit. Projected from packages/lv-kit/lv-focus-trap.ts by sync-kit --emit-lock.
/**
 * 小驴生态通用焦点陷阱与循环管理工具 (LvFocusTrap)
 * Protocol: Lv-Ergonomics-v1.0.0
 *
 * 职责：
 * 1. 将键盘 Tab / Shift+Tab 导航限制在当前弹窗/面板容器内，杜绝焦点穿透到背后的思源文档与外壳。
 * 2. 支持弹窗关闭时自动毫秒级归还原先的触发元素焦点 (restoreFocus)。
 * 3. 支持多层弹窗/子面板的 LIFO 栈式激活与恢复。
 * 4. 零外部依赖，纯 TypeScript 实现，具备完善的环境探测与测试隔离。
 * 5. 性能守卫：无泄漏断开观察器，严格限定在父容器 childList: false，杜绝全局 body 子树监听与打字卡顿。
 */
import { LV_SHARED_SLOTS, peekSharedSlot, readLegacyOrSlot, writeSharedSlot } from "./core/lv-shared-slots";

export interface FocusTrapOptions {
  /** 初始聚焦的选择器或元素（默认聚焦首个可聚焦元素） */
  initialFocus?: HTMLElement | string | null;
  /** 关闭后是否将焦点归还给原触发元素，默认 true */
  restoreFocus?: boolean;
  /** 是否在捕获阶段监听按键事件 */
  capture?: boolean;
  /** 允许在没有可聚焦元素时退化到容器自身获得焦点 */
  fallbackToContainer?: boolean;
}

export interface FocusTrapInstance {
  /** 激活焦点陷阱 */
  activate: () => void;
  /** 释放焦点陷阱并可选还原原焦点 */
  release: () => void;
  /** 暂停陷阱（被更高层弹窗覆盖时） */
  pause: () => void;
  /** 恢复陷阱（高层弹窗关闭后） */
  unpause: () => void;
  /** 当前是否处于激活状态 */
  readonly isActive: boolean;
  /** 当前被保护的容器元素 */
  readonly container: HTMLElement;
}

const FOCUSABLE_SELECTOR = 'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

function isElementFocusable(el: HTMLElement): boolean {
  if (!el || typeof el.hasAttribute !== 'function') return false;
  if (el.hasAttribute('disabled') || (el as unknown as { disabled?: boolean }).disabled === true) return false;
  const tagName = String(el.tagName || '').toUpperCase();
  if (tagName === 'INPUT' && typeof el.getAttribute === 'function' && String(el.getAttribute('type') || '').toLowerCase() === 'hidden') {
    return false;
  }
  const tabindexAttr = typeof el.getAttribute === 'function' ? el.getAttribute('tabindex') : null;
  if (tabindexAttr !== null && Number(tabindexAttr) < 0) return false;

  const win = typeof window !== 'undefined' ? window : null;
  const getCS = win && typeof win.getComputedStyle === 'function' ? win.getComputedStyle.bind(win) : null;
  if (getCS) {
    try {
      const cs = getCS(el);
      if (cs && (cs.visibility === 'hidden' || cs.visibility === 'collapse')) return false;
    } catch { /* ignore */ }
  } else if (el.style && (el.style.visibility === 'hidden' || el.style.visibility === 'collapse')) {
    return false;
  }

  for (let ancestor: HTMLElement | null = el; ancestor; ancestor = ancestor.parentElement) {
    if ((ancestor as unknown as { hidden?: boolean }).hidden === true) return false;
    if (typeof ancestor.hasAttribute === 'function' && (ancestor.hasAttribute('hidden') || ancestor.hasAttribute('inert'))) return false;
    if (typeof ancestor.getAttribute === 'function' && ancestor.getAttribute('aria-hidden') === 'true') return false;
    if (ancestor.style && ancestor.style.display === 'none') return false;
    if (getCS) {
      try {
        const acs = getCS(ancestor);
        if (acs && acs.display === 'none') return false;
      } catch { /* ignore */ }
    }
  }
  return true;
}

// 活跃的 FocusTrap 栈，用于处理嵌套弹窗；挂在 window 上做跨 bundle 真单例。
const TRAP_STACK_KEY = "__LV_FOCUS_TRAP_STACK__";
const fallbackTrapStack: FocusTrapInstance[] = [];

function getTrapStack(): FocusTrapInstance[] {
  if (typeof window !== "undefined" || typeof globalThis !== "undefined") {
    const host = (typeof window !== "undefined" ? window : globalThis) as unknown as Record<string, unknown>;
    const existing = readLegacyOrSlot<FocusTrapInstance[]>(host, LV_SHARED_SLOTS.focusTrapStack, TRAP_STACK_KEY);
    const stack = Array.isArray(existing) ? existing : [];
    if (peekSharedSlot(host, LV_SHARED_SLOTS.focusTrapStack) === undefined) {
      writeSharedSlot(host, LV_SHARED_SLOTS.focusTrapStack, stack, {
        ownerId: "lv-focus-trap",
        version: 1,
        legacyKey: TRAP_STACK_KEY,
        mirror: true,
      });
    }
    return stack;
  }
  return fallbackTrapStack;
}

/**
 * 获取容器内所有真正可见且可聚焦的 DOM 元素
 */
export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  if (!container || typeof container.querySelectorAll !== 'function') {
    return [];
  }
  const elements = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return elements.filter(isElementFocusable);
}

const FLOATING_MENU_PASSTHROUGH_SELECTOR = '.b3-menu, #commonMenu, .protyle-hint, [role="menu"]';

function isElementInFloatingMenu(el: HTMLElement | null | undefined): boolean {
  if (!el || typeof el.closest !== 'function') return false;
  try {
    return Boolean(el.closest(FLOATING_MENU_PASSTHROUGH_SELECTOR));
  } catch {
    return false;
  }
}

function safeNodeContains(parent: unknown, child: unknown): boolean {
  if (!parent || !child || typeof parent !== 'object' || typeof child !== 'object') return false;
  const p = parent as { contains?: unknown };
  if (typeof p.contains !== 'function') return false;
  try {
    if (typeof Node === 'function') {
      const isParentRealNode = parent instanceof Node;
      const isChildRealNode = child instanceof Node;
      if (isParentRealNode && !isChildRealNode) return false;
      if (!isChildRealNode && typeof (child as { nodeType?: unknown }).nodeType !== 'number') return false;
    } else if (typeof (child as { nodeType?: unknown }).nodeType !== 'number') {
      return false;
    }
    return Boolean((p as { contains: (c: unknown) => boolean }).contains(child));
  } catch {
    return false;
  }
}

function isTopmostDialogContext(container: HTMLElement, doc: Document | null, current: HTMLElement | null): boolean {
  if (!doc || typeof doc.querySelectorAll !== 'function') return true;
  let dialogs: HTMLElement[];
  try {
    dialogs = Array.from(doc.querySelectorAll<HTMLElement>('.b3-dialog__container')).filter((d) => {
      if (!d) return false;
      if (d.isConnected === false) return false;
      if (d.classList?.contains?.('fn__none')) return false;
      if (d.style?.display === 'none') return false;
      return true;
    });
  } catch {
    return true;
  }
  if (dialogs.length === 0) return true;
  const topDialog = dialogs[dialogs.length - 1]!;
  const ownDialog = typeof container.closest === 'function' ? container.closest('.b3-dialog__container') : null;
  if (ownDialog) {
    return topDialog === ownDialog || safeNodeContains(topDialog, container) || safeNodeContains(container, topDialog);
  }
  // 若当前焦点的元素位于最顶层原生思源弹窗内，放行不拉回
  if (current && safeNodeContains(topDialog, current)) {
    return false;
  }
  return true;
}

function isImeComposingEvent(e: KeyboardEvent): boolean {
  const ke = e as KeyboardEvent & { isComposing?: boolean; keyCode?: number };
  return ke.keyCode === 229 || Boolean(ke.isComposing);
}

/**
 * 创建并返回一个焦点陷阱实例
 */
export function createFocusTrap(
  container: HTMLElement,
  options: FocusTrapOptions = {}
): FocusTrapInstance {
  const {
    initialFocus = null,
    restoreFocus = true,
    capture,
    fallbackToContainer = false,
  } = options;

  let active = false;
  let paused = false;
  let previousActiveElement: HTMLElement | null = null;
  let disconnectObserver: (() => void) | null = null;

  const onKeyDown = (e: KeyboardEvent) => {
    if (!active || paused) return;
    // 中文/日文输入法 IME 合成期（isComposing 或 keyCode === 229）整体让路
    if (isImeComposingEvent(e)) {
      return;
    }
    if (e.key !== 'Tab') return;

    const doc = container.ownerDocument || (typeof document !== 'undefined' ? document : null);
    const current = (doc ? doc.activeElement : null) as HTMLElement | null;

    // 焦点位于思源原生右键菜单 / 命令提示 / 悬浮菜单内时直接放行，绝不强行拉回弹窗
    if (isElementInFloatingMenu(current)) {
      return;
    }

    // 多弹窗共存时仲裁最顶层 .b3-dialog__container，非顶层陷阱让路
    if (!isTopmostDialogContext(container, doc, current)) {
      return;
    }

    const focusables = getFocusableElements(container);
    if (focusables.length === 0) {
      if (fallbackToContainer && typeof container.focus === 'function') {
        container.focus();
        e.preventDefault();
      }
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    // 焦点已在容器外（程序化跳转等）——按 Tab 自动拉回圈内
    if (!current || !safeNodeContains(container, current)) {
      e.preventDefault();
      if (first && typeof first.focus === 'function') first.focus();
      return;
    }

    if (e.shiftKey) {
      // Shift + Tab：如果在第一个元素，循环到最后一个
      if (current === first) {
        e.preventDefault();
        if (last && typeof last.focus === 'function') last.focus();
      }
    } else {
      // Tab：如果在最后一个元素，循环到第一个
      if (current === last) {
        e.preventDefault();
        if (first && typeof first.focus === 'function') first.focus();
      }
    }
  };

  const instance: FocusTrapInstance = {
    get isActive() {
      return active;
    },
    get container() {
      return container;
    },
    activate() {
      if (active) return;

      const doc = container.ownerDocument || (typeof document !== 'undefined' ? document : null);
      if (doc && doc.activeElement) {
        previousActiveElement = doc.activeElement as HTMLElement;
      }

      // 如果已有其他激活的 trap，先暂停它
      const stack = getTrapStack();
      const topTrap = stack[stack.length - 1];
      if (topTrap && topTrap !== instance) {
        topTrap.pause();
      }
      stack.push(instance);

      active = true;
      paused = false;

      // 绑定键盘监听：挂在 container 上，天然跟随容器生命周期
      if (container && typeof container.addEventListener === 'function') {
        if (typeof capture === 'boolean') {
          container.addEventListener('keydown', onKeyDown as EventListener, capture);
        } else {
          container.addEventListener('keydown', onKeyDown as EventListener);
        }
      }

      // 自动侦听容器脱离 DOM：若外部销毁未显式 release，由 MutationObserver 自动释放并清理栈
      if (typeof MutationObserver !== 'undefined' && container.parentNode) {
        const obs = new MutationObserver(() => {
          if (!container.isConnected) {
            instance.release();
          }
        });
        try {
          // 性能护栏：仅监听直接父级容器 childList（subtree: false），绝不全局监听 body 子树，并在 release 时显式断开
          obs.observe(container.parentNode, { childList: true, subtree: false });
          disconnectObserver = () => obs.disconnect();
        } catch {
          // 降级兼容非标准 DOM 容器
        }
      }

      // 执行初始聚焦（缺省时自动聚焦首个可聚焦控件，若无且开启 fallbackToContainer 则聚焦容器）
      let target: HTMLElement | null = null;
      if (typeof initialFocus === 'string' && typeof container.querySelector === 'function') {
        target = container.querySelector<HTMLElement>(initialFocus);
      } else if (initialFocus && typeof (initialFocus as HTMLElement).focus === 'function') {
        target = initialFocus as HTMLElement;
      } else {
        target = getFocusableElements(container)[0] || (fallbackToContainer ? container : null);
      }

      if (target && typeof target.focus === 'function') {
        setTimeout(() => {
          if (active && !paused && target && typeof target.focus === 'function') {
            target.focus();
          }
        }, 16);
      }
    },
    release() {
      if (!active) return;
      active = false;
      paused = false;

      // 性能护栏：显式断开 DOM 监听器，彻底消除残留常驻泄漏
      if (disconnectObserver) {
        disconnectObserver();
        disconnectObserver = null;
      }

      // 解绑键盘监听
      if (container && typeof container.removeEventListener === 'function') {
        if (typeof capture === 'boolean') {
          container.removeEventListener('keydown', onKeyDown as EventListener, capture);
        } else {
          container.removeEventListener('keydown', onKeyDown as EventListener);
        }
      }

      // 从栈中移除
      const stack = getTrapStack();
      const index = stack.indexOf(instance);
      if (index !== -1) {
        stack.splice(index, 1);
      }

      // 恢复栈顶前一个 trap
      const previousTrap = stack[stack.length - 1];
      if (previousTrap) {
        previousTrap.unpause();
      }

      // 归还焦点
      if (restoreFocus && previousActiveElement && typeof previousActiveElement.focus === 'function') {
        try {
          previousActiveElement.focus();
        } catch {
          // 忽略元素被销毁等边缘情况
        }
      }
      previousActiveElement = null;
    },
    pause() {
      paused = true;
    },
    unpause() {
      paused = false;
    },
  };

  return instance;
}

export interface PortalSurfaceStackLike {
  push: (handle: {
    id: string;
    type?: 'card' | 'dialog' | 'menu' | 'drawer';
    layer?: 'modal' | 'popover' | 'sheet' | 'notice-card';
    priority?: number;
    dismiss: () => boolean | void | 'keep';
  }) => () => void;
  pop: (id: string) => void;
  top?: () => { id: string } | undefined;
}

export interface MountPortalOverlayOptions {
  id: string;
  element: HTMLElement;
  mountParent?: HTMLElement | null;
  surfaceStack?: PortalSurfaceStackLike | null;
  surfaceId?: string;
  surfaceType?: 'card' | 'dialog' | 'menu' | 'drawer';
  surfaceLayer?: 'modal' | 'popover' | 'sheet' | 'notice-card';
  priority?: number;
  initialFocus?: HTMLElement | string | null;
  restoreFocus?: boolean;
  fallbackToContainer?: boolean;
  closeOnEscape?: boolean;
  onDismiss?: () => boolean | void | 'keep';
}

export interface PortalOverlayHandle {
  close: () => void;
  readonly isClosed: boolean;
}

const fallbackPortalClosers = new Map<string, () => void>();

function getSharedPortalClosers(): Map<string, () => void> {
  if (typeof window !== 'undefined') {
    const host = window as unknown as Record<string, unknown>;
    const legacyKey = "__LV_PORTAL_CLOSERS__";
    const existing = readLegacyOrSlot<Map<string, () => void>>(host, LV_SHARED_SLOTS.portalClosers, legacyKey);
    const closers = existing && typeof existing.get === 'function' && typeof existing.set === 'function'
      ? existing
      : new Map<string, () => void>();
    if (peekSharedSlot(host, LV_SHARED_SLOTS.portalClosers) === undefined) {
      writeSharedSlot(host, LV_SHARED_SLOTS.portalClosers, closers, {
        ownerId: "lv-focus-trap",
        version: 1,
        legacyKey,
        mirror: true,
      });
    }
    return closers;
  }
  return fallbackPortalClosers;
}

/**
 * 统一生态弹出层挂载原语 (LvFocusTrap + lvSurfaceStack + 单实例互斥 + Esc 仲裁)
 */
export function mountPortalOverlay(options: MountPortalOverlayOptions): PortalOverlayHandle {
  const {
    id,
    element,
    mountParent,
    surfaceStack,
    surfaceId,
    surfaceType = 'dialog',
    surfaceLayer = 'modal',
    priority,
    initialFocus = null,
    restoreFocus = true,
    fallbackToContainer = true,
    closeOnEscape = true,
    onDismiss,
  } = options;

  const closers = getSharedPortalClosers();
  const prevCloser = closers.get(id);
  if (prevCloser) {
    try { prevCloser(); } catch { /* ignore */ }
    closers.delete(id);
  }
  if (typeof document !== 'undefined' && typeof document.getElementById === 'function') {
    const existingEl = document.getElementById(id) as (HTMLElement & { __lvPortalClose?: () => void }) | null;
    if (existingEl && existingEl !== element) {
      try {
        if (typeof existingEl.__lvPortalClose === 'function') existingEl.__lvPortalClose();
        else existingEl.remove();
      } catch { /* ignore */ }
    }
  }

  if (!element.id) element.id = id;
  if (typeof element.getAttribute === 'function' && typeof element.setAttribute === 'function') {
    if (!element.getAttribute('role')) element.setAttribute('role', 'dialog');
    if (!element.getAttribute('aria-modal')) element.setAttribute('aria-modal', 'true');
  }

  const targetParent = mountParent || (typeof document !== 'undefined' ? document.body : null);
  if (targetParent && element.parentNode !== targetParent && typeof targetParent.appendChild === 'function') {
    targetParent.appendChild(element);
  }

  const trap = createFocusTrap(element, { initialFocus, restoreFocus, fallbackToContainer });
  const stackKey = surfaceId || id;
  let closed = false;
  let popSurface: (() => void) | null = null;

  const onKeyDown = (e: KeyboardEvent) => {
    if (closed || !closeOnEscape) return;
    if (isImeComposingEvent(e)) return;
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    if (surfaceStack && typeof surfaceStack.top === 'function') {
      const top = surfaceStack.top();
      if (top && top.id !== stackKey) return;
    }
    if (onDismiss) {
      const res = onDismiss();
      if (res === false || res === 'keep') {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
    }
    e.preventDefault();
    e.stopPropagation();
    close();
  };

  const close = () => {
    if (closed) return;
    closed = true;
    if (closers.get(id) === close) closers.delete(id);
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      try { window.removeEventListener('keydown', onKeyDown, true); } catch { /* ignore */ }
    }
    if (popSurface) {
      try { popSurface(); } catch { /* ignore */ }
      popSurface = null;
    } else if (surfaceStack && typeof surfaceStack.pop === 'function') {
      try { surfaceStack.pop(stackKey); } catch { /* ignore */ }
    }
    try { trap.release(); } catch { /* ignore */ }
    try { element.remove(); } catch { /* ignore */ }
  };

  (element as HTMLElement & { __lvPortalClose?: () => void }).__lvPortalClose = close;
  closers.set(id, close);

  if (surfaceStack && typeof surfaceStack.push === 'function') {
    try {
      popSurface = surfaceStack.push({
        id: stackKey,
        type: surfaceType,
        layer: surfaceLayer,
        priority,
        dismiss: () => {
          if (!closeOnEscape) return false;
          if (onDismiss) {
            const res = onDismiss();
            if (res === false || res === 'keep') return res;
          }
          close();
          return true;
        },
      });
    } catch { /* ignore */ }
  } else if (closeOnEscape && typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('keydown', onKeyDown, true);
  }

  trap.activate();

  return {
    close,
    get isClosed() {
      return closed;
    },
  };
}
