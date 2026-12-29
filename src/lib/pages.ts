import { lang, Lang } from '../i18n'

/** Every tree has a page of its own. The value is its address after the language. */
export enum Page {
  Nezdemkovski = '',
  Shipko = 'shipko/',
}

const addressOf = (page: Page, language: Lang) => (language === Lang.En ? 'en/' : '') + page

/** A relative link from one page to another, so that the site works in any folder. */
export function linkTo(page: Page, from: Page, language = lang): string {
  const depth = addressOf(from, lang).split('/').length - 1
  return ('../'.repeat(depth) || './') + addressOf(page, language)
}
