import { mapGoogleCode, type LangCode } from './utils/language';
import { $fetch } from 'ofetch';

/**
 * Retrieves the translation given a pair of languages and a query
 * @param source - The code of the language to translate from
 * @param target - The code of the language to translate to
 * @param query - The text to be translated
 * @returns A single {@link string} with the translated text
 */
export const getTranslationText = async (
  source: LangCode,
  target: LangCode<'target'>,
  query: string
): Promise<string | null> => {
  if (!source || !target || !query.trim() || encodeURIComponent(query).length > 7500) return null;

  const result = await $fetch<unknown>('https://translate.googleapis.com/translate_a/single', {
    query: {
      client: 'gtx',
      sl: mapGoogleCode(source),
      tl: mapGoogleCode(target),
      dt: 't',
      q: query,
    },
    retry: 0,
    timeout: 10000,
  });

  const segments = Array.isArray(result) && result[0];
  if (!Array.isArray(segments)) return null;
  const translation = segments
    .map((segment) => (Array.isArray(segment) && typeof segment[0] === 'string' ? segment[0] : ''))
    .join('');
  return translation.trim() ? translation : null;
};
