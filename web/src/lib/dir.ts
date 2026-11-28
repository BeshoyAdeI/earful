/** True while the document is laid out right to left (Arabic). */
export const isDocRtl = () => typeof document !== "undefined" && document.documentElement.dir === "rtl";

/** Left edge for a context menu opened at `x`: toward the start side of the pointer, clamped on screen. */
export function menuLeft(x: number, width: number): number {
  const left = isDocRtl() ? x - width : x;
  return Math.max(12, Math.min(left, window.innerWidth - width - 12));
}

/** Anchor x for a menu opened from a button: aligned to the button's end edge in LTR, its start edge in RTL. */
export function buttonMenuX(r: DOMRect, width = 256): number {
  return isDocRtl() ? r.left + width : r.right - width;
}
