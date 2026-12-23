import { expect, it, vi } from 'vitest';
import { $fetch } from 'ofetch';
import { getTranslationText } from '../src/text';

vi.mock('ofetch', () => ({ $fetch: vi.fn() }));

it('passes raw text and joins translated segments in order', async () => {
  const query = 'A+B & #? / café 🌍';
  vi.mocked($fetch).mockResolvedValueOnce([[['Good '], [null], ['morning']]]);
  expect(await getTranslationText('zh', 'zh_HANT', query)).toBe('Good morning');
  expect($fetch).toHaveBeenCalledWith(
    'https://translate.googleapis.com/translate_a/single',
    expect.objectContaining({
      query: {
        client: 'gtx',
        sl: 'zh-CN',
        tl: 'zh-TW',
        dt: 't',
        q: query,
      },
      retry: 0,
      timeout: 10000,
    })
  );
});

it('rejects empty or malformed translations', async () => {
  for (const response of [null, {}, [], [[[' ']]], [[[42]]]]) {
    vi.mocked($fetch).mockResolvedValueOnce(response);
    expect(await getTranslationText('en', 'es', 'hello')).toBeNull();
  }
});

it('skips blank and oversized queries before fetching', async () => {
  vi.clearAllMocks();
  for (const query of ['  ', 'é'.repeat(1251)]) {
    expect(await getTranslationText('en', 'es', query)).toBeNull();
  }
  expect($fetch).not.toHaveBeenCalled();
});

it('propagates a rate limit without retrying', async () => {
  vi.clearAllMocks();
  const error = new Error('429');
  vi.mocked($fetch).mockRejectedValueOnce(error);
  await expect(getTranslationText('en', 'es', 'Good morning')).rejects.toBe(error);
  expect($fetch).toHaveBeenCalledTimes(1);
});
