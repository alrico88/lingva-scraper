import { EOL } from 'node:os';
import { expect } from 'vitest';
import tirant from './tirant.json';

export const expectFromEntries = <E extends unknown[], R>(
  entries: E[],
  runCb: (...params: E) => Promise<R>,
  expectCb: (result: R) => void
): Promise<void> =>
  Promise.all(entries.map((entry) => runCb(...entry))).then((results) => results.forEach(expectCb));

export const expectTruthyValues = (obj: object): void => {
  const list = Array.isArray(obj) ? obj : Object.values(obj);
  list.forEach((value) =>
    typeof value === 'object' ? expectTruthyValues(value) : expect(value).toBeTruthy()
  );
};

export const sampleText = {
  large: tirant.prologue,
  huge: tirant.chapters.join(EOL),
};
