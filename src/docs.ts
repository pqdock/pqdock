import { getLang, mountLangSwitcher, onLangChange } from './lib/i18n';
import { DOC_TRANSLATIONS, type DocPage } from './lib/docs-i18n';

const main = document.querySelector<HTMLElement>('main[data-doc]');
const docKey = (main?.dataset.doc || '') as DocPage;
const defaultTitle = document.title;
const defaultHtml = main?.innerHTML || '';

function renderDoc(): void {
  if (!main || !(docKey in DOC_TRANSLATIONS)) return;
  const lang = getLang();
  const entry = DOC_TRANSLATIONS[docKey][lang];
  if (entry) {
    document.title = entry.title;
    main.innerHTML = entry.html;
  } else {
    document.title = defaultTitle;
    main.innerHTML = defaultHtml;
  }
}

mountLangSwitcher();
onLangChange(renderDoc);
renderDoc();
