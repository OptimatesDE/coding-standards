import { spellCheckDocument } from 'cspell-lib';
import { runAsWorker } from 'synckit';

runAsWorker(async (text, words) => {
    const result = await spellCheckDocument({ uri: 'file:///stylesheet.css', text, languageId: 'css' }, { generateSuggestions: false, noConfigSearch: true }, { language: 'en,en-GB', words });

    return result.issues.map(({ text: word, offset }) => ({ word, offset }));
});
