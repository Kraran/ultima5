/**
 * missing.ts (npm run i18n:missing)
 *
 * The English keys (src/i18n/en.ts) French has not got (src/i18n/fr.ts), and any French key English no longer has.
 */

import { en } from '../../src/i18n/en.ts';
import { fr } from '../../src/i18n/fr.ts';

const missing = Object.keys(en).filter((k) => !(k in fr));
const stale = Object.keys(fr).filter((k) => !(k in en));
for (const k of missing) console.log(`missing  ${k}  ${JSON.stringify(en[k as keyof typeof en])}`);
for (const k of stale) console.log(`stale    ${k}`);
console.log(`${Object.keys(en).length} keys, ${missing.length} missing in fr, ${stale.length} stale`);
