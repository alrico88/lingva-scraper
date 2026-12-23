import { it, expect } from 'vitest';
import { getTranslationInfo, type LangCode } from '../src';
import { expectFromEntries, expectTruthyValues, sampleText } from './testUtils';

type Entry = [LangCode<'source'>, LangCode<'target'>, string];

const entries: Entry[] = [
  ['es', 'en', 'hola'],
  ['es', 'en', 'convención'],
  ['auto', 'en', 'prueba'],
  ['auto', 'es', 'win'],
  ['en', 'es', 'poato'],
  ['zh', 'en', '早安'],
  ['ca', 'es', sampleText.large],
];

it.runIf(process.env.LIVE_TESTS)('returns translation info correctly', () =>
  expectFromEntries(entries, getTranslationInfo, (info) => {
    expect(info).not.toBeNull();
    if (info) expectTruthyValues(info);
  })
);

it.runIf(process.env.LIVE_TESTS)('returns null on empty text', () =>
  expect(getTranslationInfo('en', 'es', '')).resolves.toBeNull()
);

it.runIf(process.env.LIVE_TESTS)('returns null on huge text', () =>
  getTranslationInfo('ca', 'es', sampleText.huge).then((info) => expect(info).toBeNull())
);
