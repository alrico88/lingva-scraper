# lingva-scraper

This fork of [Lingva Scraper](https://github.com/thedaviddelta/lingva-scraper)
provides the server-side translator for [Lengva](https://github.com/alrico88/lengva).
It sends your text to Google Translate. The endpoints are unofficial and can
change or return HTTP 429.

## Install from GitHub

```sh
bun add github:alrico88/lingva-scraper
```

Commit your lockfile to keep the same revision across installations.
The repository includes the compiled ES module, CommonJS module and their
TypeScript declarations. Use Node.js 22 or later, or Bun.

## Translate text

```ts
import { getTranslationText, isValidCode } from 'lingva-scraper';

const target = 'es';
if (isValidCode(target, 'target')) {
  const text = await getTranslationText('en', target, 'Good morning');
  console.log(text);
}
```

Pass plain text, including spaces, accents and punctuation. The client handles
URL encoding. Use `auto` to detect the source language. For Chinese, `zh` selects
simplified characters and `zh_HANT` selects traditional characters.

The result is a string or `null` if the input is blank, the URL-encoded query
exceeds 7,500 characters, or Google returns no usable translation. Network and
HTTP errors reject the promise. Text requests time out after ten seconds and
are never retried automatically.

## Other exports

- `languageList.source` and `languageList.target` map the available codes to English names.
- `getTranslationInfo('auto', 'es', 'morning')` looks up details such as detected language, pronunciation and examples. Fields depend on what Google returns.
- `getAudio('es', 'Buenos días', true)` requests slow speech. It returns an array of bytes or `null`. Omit the last argument for normal speed. Only the first 200 characters are considered, cutting at a word boundary when possible.

## Development

```sh
bun install --frozen-lockfile
bun run check
bun run coverage
bun run build
bun run check:package
```

Run `bun run test:live` separately to exercise all three Google endpoints.
The regular suite runs offline. Rebuild and commit `dist` with source changes
so GitHub installs work even when lifecycle scripts are disabled.

## License

GPL-3.0. Based on the work of [David](https://github.com/thedaviddelta)
and the [original contributors](https://github.com/thedaviddelta/lingva-scraper/graphs/contributors).
