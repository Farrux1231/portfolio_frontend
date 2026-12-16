import { useEffect, useState, type ImgHTMLAttributes, type ReactNode } from 'react';

/** Rasm yuklanmasa (buzilgan URL, tarmoq xatosi) `fallback` koʻrsatiladi. */
export function SafeImage({
  src,
  fallback,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { src?: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) return <>{fallback}</>;
  return <img src={src} onError={() => setFailed(true)} {...rest} />;
}
