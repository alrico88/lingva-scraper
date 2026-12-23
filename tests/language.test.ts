import { expect, it } from 'vitest';
import { isValidCode } from '../src/utils/language';

it('allows auto only as a source and excludes inherited keys', () => {
  expect(isValidCode('auto', 'source')).toBe(true);
  expect(isValidCode('auto', 'target')).toBe(false);
  expect(isValidCode('zh_HANT', 'target')).toBe(true);
  expect(isValidCode('constructor')).toBe(false);
  expect(isValidCode('__proto__', 'target')).toBe(false);
});
