/** Every test in English, whatever is set: the tests read the English words (src/i18n). */
import { setAsciiOnly, setLanguage } from '../src/i18n/index.ts';

setLanguage('en');
setAsciiOnly(false);
