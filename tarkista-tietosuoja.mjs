// Tietosuojaselosteen pakolliset kohdat jokaisella kielellä (Family Weekin tarkastus 3.12.2026, kohta 2.3).
// Aja: node tarkista-tietosuoja.mjs  (palauttaa virhekoodin, jos jotain puuttuu)
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('./privacy.html', import.meta.url), 'utf8');
const fiEnd = html.indexOf('id="en"');
const jaStart = html.indexOf('<div lang="ja">');
const sections = {
  fi: html.slice(0, fiEnd),
  en: html.slice(fiEnd, jaStart),
  ja: html.slice(jaStart),
};

// Jokaisesta kielestä: valitusoikeus valvontaviranomaiselle (GDPR 13(2)(d)), oikeusperuste (13(1)(c)),
// allergiatiedot terveystietona (art. 9) ja maininta, että sovellus on vanhemmille ja lapsen laite liitetään vanhemman kautta.
const required = {
  complaint: { fi: 'tietosuojavaltuutettu', en: 'Data Protection Ombudsman', ja: 'データ保護オンブズマン' },
  complaintLink: { fi: 'tietosuoja.fi', en: 'tietosuoja.fi', ja: 'tietosuoja.fi' },
  legalBasis: { fi: 'oikeusperuste', en: 'Legal basis', ja: '法的根拠' },
  health: { fi: 'Allergiat', en: 'Allergies', ja: 'アレルギー' },
  parents: { fi: 'vanhemmille', en: 'for parents', ja: '保護者' },
  childDevice: { fi: 'Lapsen laite liitetään', en: 'child’s device is linked', ja: '子どもの端末は' },
  recipeImport: { fi: 'Reseptin tuonti verkkosivulta', en: 'Importing a recipe from a web page', ja: 'レシピの取り込み' },
};

let missing = 0;
for (const [what, perLang] of Object.entries(required)) {
  for (const [lang, needle] of Object.entries(perLang)) {
    if (!sections[lang].includes(needle)) {
      console.error(`puuttuu (${lang}): ${what} — "${needle}"`);
      missing++;
    }
  }
}
if (missing) process.exit(1);
console.log('Tietosuojaseloste: kaikki pakolliset kohdat kaikilla kielillä.');
