import {load} from "cheerio";
import { mapGoogleCode, LangCode } from "./utils/language";
import { $fetch } from "ofetch";
import UserAgent from "user-agents";

/**
 * Retrieves the translation given a pair of languages and a query
 * @param source - The code of the language to translate from
 * @param target - The code of the language to translate to
 * @param query - The text to be translated
 * @returns A single {@link string} with the translated text
 */
export const getTranslationText = async (
    source: LangCode<"source">,
    target: LangCode<"target">,
    query: string,
): Promise<string | null> => {
    const parsedSource = mapGoogleCode(source);
    const parsedTarget = mapGoogleCode(target);

    const encodedQuery = encodeURIComponent(query);

    if (encodedQuery.length > 7500) return null;

    const html = await $fetch(
        `https://translate.google.com/m?sl=${parsedSource}&tl=${parsedTarget}&q=${encodedQuery}`,
        {
            headers: {
                "User-Agent": new UserAgent().toString(),
            },
            responseType: 'text'
        },
    );

    const translation = load(html)(".result-container").text()?.trim();

    return translation && !translation.includes("#af-error-page")
        ? translation
        : null;
};
