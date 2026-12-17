import { mountLangSwitcher, t } from './lib/i18n';

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          appearance?: 'always' | 'execute' | 'interaction-only';
          execution?: 'execute' | 'render';
          callback: (token: string) => void;
          'before-interactive-callback'?: () => void;
          'after-interactive-callback'?: () => void;
          'error-callback'?: () => void;
          'expired-callback'?: () => void;
        },
      ) => string;
      execute: (widgetId: string) => void;
      reset: (widgetId: string) => void;
    };
  }
}

let turnstileSiteKey = '';
let turnstileWidgetId: string | null = null;
let turnstileResolver: ((token: string) => void) | null = null;
let turnstileRejecter: ((err: Error) => void) | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

async function getTurnstileToken(): Promise<string> {
  if (!turnstileSiteKey) return '';
  if (!window.turnstile) {
    await loadScript('https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit');
  }
  const container = document.getElementById('turnstile-mount');
  if (!container) return '';
  return new Promise<string>((resolve, reject) => {
    turnstileResolver = resolve;
    turnstileRejecter = reject;
    if (!turnstileWidgetId) {
      turnstileWidgetId = window.turnstile!.render(container, {
        sitekey: turnstileSiteKey,
        theme: 'light',
        appearance: 'interaction-only',
        execution: 'execute',
        'before-interactive-callback': () => {
          container.classList.remove('turnstile-silent');
        },
        'after-interactive-callback': () => {
          container.classList.add('turnstile-silent');
        },
        callback: (token: string) => {
          container.classList.add('turnstile-silent');
          turnstileResolver?.(token);
          turnstileResolver = null;
          turnstileRejecter = null;
        },
        'error-callback': () => {
          container.classList.add('turnstile-silent');
          turnstileRejecter?.(new Error('Bot verification failed.'));
          turnstileResolver = null;
          turnstileRejecter = null;
        },
        'expired-callback': () => {
          if (turnstileWidgetId) window.turnstile?.reset(turnstileWidgetId);
        },
      });
    } else {
      window.turnstile!.reset(turnstileWidgetId);
    }
    window.turnstile!.execute(turnstileWidgetId);
  });
}

function setFormStatus(msg: string | null, tone: '' | 'ok' | 'err' = ''): void {
  const el = document.getElementById('contact-status');
  if (!el) return;
  if (!msg) {
    el.classList.add('hidden');
    return;
  }
  el.textContent = msg;
  el.className = `status-line${tone ? ` ${tone}` : ''}`;
  el.classList.remove('hidden');
}

function bindCopyEmail(): void {
  const btn = document.getElementById('copy-email-btn') as HTMLButtonElement | null;
  if (!btn) return;
  btn.addEventListener('click', async () => {
    await navigator.clipboard.writeText('info@pqdock.com').catch(() => {});
    btn.textContent = t('recv.copied');
    setTimeout(() => {
      btn.textContent = t('recv.copy');
    }, 1200);
  });
}

async function initContactForm(): Promise<void> {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  if (!form) return;

  try {
    const res = await fetch('/api/config', { credentials: 'same-origin' });
    if (res.ok) {
      const cfg = (await res.json()) as { turnstileSiteKey?: string };
      turnstileSiteKey = cfg.turnstileSiteKey || '';
    }
  } catch {
    // ignore
  }

  const submitBtn = document.getElementById('contact-submit') as HTMLButtonElement | null;
  const kind = form.dataset.kind === 'solutions' ? 'solutions' : 'feedback';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submitBtn) submitBtn.disabled = true;
    setFormStatus(t('form.sending'), '');

    try {
      const fd = new FormData(form);
      const turnstileToken = await getTurnstileToken();
      const payload = {
        kind,
        name: String(fd.get('name') || ''),
        company: String(fd.get('company') || ''),
        email: String(fd.get('email') || ''),
        setupMode: String(fd.get('setupMode') || ''),
        teamSize: String(fd.get('teamSize') || ''),
        message: String(fd.get('message') || ''),
        turnstileToken,
      };

      const res = await fetch('/api/contact', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      form.reset();
      setFormStatus(t('form.sent'), 'ok');
    } catch (err) {
      setFormStatus((err as Error).message, 'err');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

mountLangSwitcher();
bindCopyEmail();
void initContactForm();
