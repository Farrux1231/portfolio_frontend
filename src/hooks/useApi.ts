import { useEffect, useState } from 'react';

export interface AsyncState<T> {
  data: T | null;
  /** Faqat maʼlumot hali yoʻq vaqtda true (keshdagi maʼlumot koʻrsatilayotgan boʻlsa false). */
  loading: boolean;
  error: Error | null;
}

interface Options {
  /** Berilsa, javob localStorage'ga yoziladi va keyingi kirishda darrov koʻrsatiladi (soʻng yangilanadi). */
  key?: string;
  /** false boʻlsa, soʻrov yuborilmaydi (masalan, oldingi bosqich tugashini kutish uchun). */
  enabled?: boolean;
}

const PREFIX = 'cache:v1:';

const readCache = <T>(key?: string): T | null => {
  if (!key) return null;
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

const writeCache = (key: string | undefined, data: unknown) => {
  if (!key || data == null) return;
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(data));
  } catch {
    /* joy yetmadi yoki ruxsat yoʻq: keshsiz ishlayveradi */
  }
};

/**
 * `fn` har safar `deps` (yoki `key`, `enabled`) oʻzgarganda chaqiriladi.
 * Stale-while-revalidate: keshda maʼlumot boʻlsa, u darrov chiqadi va fonda yangilanadi.
 */
export function useApi<T>(fn: () => Promise<T>, deps: unknown[], { key, enabled = true }: Options = {}): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>(() => {
    const cached = readCache<T>(key);
    return { data: cached, loading: cached === null, error: null };
  });

  useEffect(() => {
    const cached = readCache<T>(key);
    setState({ data: cached, loading: cached === null, error: null });
    if (!enabled) return;

    let cancelled = false;
    fn().then(
      (data) => {
        if (cancelled) return;
        writeCache(key, data);
        setState({ data, loading: false, error: null });
      },
      (error: Error) => {
        if (cancelled) return;
        // Keshdagi maʼlumot koʻrinib turgan boʻlsa, xatoni foydalanuvchiga koʻrsatmaymiz
        setState((s) => ({ data: s.data, loading: false, error: s.data ? null : error }));
      },
    );
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, key, enabled]);

  return state;
}
