import { getLang, mountLangSwitcher, onLangChange, type Lang } from './lib/i18n';

export interface GuideTranslation {
  title: string;
  html: string;
}

type GuideDict = Record<string, GuideTranslation>;

const main = document.querySelector<HTMLElement>('main[data-guide]');
const guideKey = main?.dataset.guide || '';
const defaultTitle = document.title;
const defaultHtml = main?.innerHTML || '';

const cache = new Map<Lang, GuideDict>();
let renderSeq = 0;

async function loadLangDict(lang: Lang): Promise<GuideDict | null> {
  if (lang === 'en') return null;
  const cached = cache.get(lang);
  if (cached) return cached;

  let mod: { GUIDES: GuideDict };
  if (lang === 'tr') {
    mod = await import('./lib/guides-tr');
  } else if (lang === 'de') {
    mod = await import('./lib/guides-de');
  } else {
    mod = await import('./lib/guides-fr');
  }
  cache.set(lang, mod.GUIDES);
  return mod.GUIDES;
}

async function renderGuide(): Promise<void> {
  if (!main || !guideKey) return;
  const seq = ++renderSeq;
  const lang = getLang();

  if (lang === 'en') {
    document.title = defaultTitle;
    main.innerHTML = defaultHtml;
    return;
  }

  try {
    const dict = await loadLangDict(lang);
    if (seq !== renderSeq) return;
    const entry = dict?.[guideKey];
    if (entry) {
      document.title = entry.title;
      main.innerHTML = entry.html;
    } else {
      document.title = defaultTitle;
      main.innerHTML = defaultHtml;
    }
  } catch {
    if (seq !== renderSeq) return;
    document.title = defaultTitle;
    main.innerHTML = defaultHtml;
  }
}

mountLangSwitcher();
onLangChange(() => {
  void renderGuide();
});
void renderGuide();
