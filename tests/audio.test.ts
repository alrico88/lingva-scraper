import { it, expect } from 'vitest';
import { getAudio, type LangCode } from '../src';
import { expectFromEntries, sampleText } from './testUtils';

type Entry = [LangCode<'target'>, string];

const entries: Entry[] = [
  ['es', 'hola'],
  ['ca', 'gerd'],
  ['en', 'impression'],
  ['zh', '早安'],
  ['zh_HANT', '早安'],
  ['en', 'poato'],
  ['ca', sampleText.large],
  ['ca', sampleText.huge],
];

it.runIf(process.env.LIVE_TESTS)('returns audio buffer correctly', () =>
  expectFromEntries(entries, getAudio, (audio) => {
    expect(audio).not.toBeNull();
    audio?.forEach((int) => expect(int).toEqual(expect.any(Number)));
  })
);

it.runIf(process.env.LIVE_TESTS)('returns null on empty text', () =>
  expect(getAudio('en', '')).resolves.toBeNull()
);
