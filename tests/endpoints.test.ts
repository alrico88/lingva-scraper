import { expect, it, vi } from 'vitest';
import { $fetch } from 'ofetch';
import { getAudio, getTranslationInfo } from '../src';

vi.mock('ofetch', () => ({ $fetch: vi.fn() }));

it('cuts speech at a word boundary and returns the original bytes', async () => {
  vi.mocked($fetch).mockResolvedValueOnce(new Uint8Array([0, 128, 255]).buffer);
  expect(await getAudio('zh_HANT', '早安 ' + 'x'.repeat(200), true)).toEqual([0, 128, 255]);
  const url = new URL(String(vi.mocked($fetch).mock.lastCall?.[0]));
  expect(Object.fromEntries(url.searchParams)).toMatchObject({
    q: '早安',
    tl: 'zh-TW',
    speed: '0.1',
    textlen: '2',
  });
});

it('treats only HTTP 400 as invalid speech input', async () => {
  vi.mocked($fetch)
    .mockRejectedValueOnce({ statusCode: 400 })
    .mockRejectedValueOnce({ statusCode: 429 });
  await expect(getAudio('en', '')).resolves.toBeNull();
  await expect(getAudio('en', 'hello')).rejects.toMatchObject({ statusCode: 429 });
});

it('reads the detected language and pronunciation from the batch response', async () => {
  const data = [['hola', null, 'es'], [[['hello', 'həˈləʊ']]]];
  vi.mocked($fetch).mockResolvedValueOnce(
    '\n\n\n' + JSON.stringify([[null, 'MkEWBc', JSON.stringify(data)]])
  );
  expect(await getTranslationInfo('auto', 'en', 'hola')).toMatchObject({
    detectedSource: 'es',
    pronunciation: { query: 'hola', translation: 'həˈləʊ' },
  });
});
