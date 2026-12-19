import { RubySegment } from '../types/curriculum';

/**
 * Copies text to clipboard using the modern Clipboard API with an automatic
 * selection-based fallback for sandboxed iframes or restricted contexts.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea fallback
    }
  }

  if (typeof document === 'undefined') return false;

  const previousActiveElement = document.activeElement as HTMLElement | null;
  let textarea: HTMLTextAreaElement | null = null;
  try {
    textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    if (textarea && textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
    previousActiveElement?.focus?.();
  }
}

/**
 * Extracts a clean kana-only reading string from RubySegment[] (e.g. for copying readings).
 */
export function getKanaReadingFromSegments(segments: ReadonlyArray<RubySegment>): string {
  return segments.map((seg) => seg.reading || seg.text).join('');
}
