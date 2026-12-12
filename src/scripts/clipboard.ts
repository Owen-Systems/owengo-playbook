const feedbackTimers = new WeakMap<HTMLElement, number>();
const pendingCopies = new WeakMap<HTMLElement, symbol>();

function copyWithTextarea(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.readOnly = true;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  const previousFocus = document.activeElement;
  document.body.append(textarea);

  try {
    textarea.select();
    return document.execCommand('copy');
  } finally {
    textarea.remove();
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
  }
}

export async function copyTextWithFeedback(
  text: string,
  statusEl: HTMLElement | null,
  successLabel: string,
  errorLabel = '复制失败，请手动复制上方代码块',
): Promise<boolean> {
  const request = Symbol();
  if (statusEl) {
    window.clearTimeout(feedbackTimers.get(statusEl));
    pendingCopies.set(statusEl, request);
  }

  let copied = false;
  try {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch {
    // Fall back when the Clipboard API is blocked.
  }
  if (!copied) {
    try {
      copied = copyWithTextarea(text);
    } catch {
      copied = false;
    }
  }

  if (statusEl && pendingCopies.get(statusEl) === request) {
    pendingCopies.delete(statusEl);
    statusEl.textContent = copied ? successLabel : errorLabel;
    feedbackTimers.set(statusEl, window.setTimeout(() => {
      statusEl.textContent = '';
      feedbackTimers.delete(statusEl);
    }, 2500));
  }
  if (copied) document.dispatchEvent(new Event('playbook:copied'));
  return copied;
}
