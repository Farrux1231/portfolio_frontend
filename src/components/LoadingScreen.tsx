import { useEffect, useRef, useState } from 'react';
import { mark } from '../lib/perf';

const BRAND = 'sanakulov-tech.uz';
const MIN_VISIBLE_MS = 400; // sahifa ochilgandan keyin kamida shuncha turadi (miltillab ketmasligi uchun)
const EXIT_MS = 600;

type Phase = 'show' | 'leave' | 'gone';

/**
 * Birinchi yuklanish ekrani: `public/loading_animation.mp4` (GIF'dan aylantirilgan, 76 KB) bir marta ijro etiladi.
 * Backend shu vaqtgacha javob bermasa, video oxirgi kadrda qotib turadi (`loop` yoʻq).
 * Maʼlumot kelgach animatsiya kichrayib soʻnadi, ekran esa ikki yonga ochilib saytni koʻrsatadi.
 */
export function LoadingScreen({ visible }: { visible: boolean }) {
  // Profil keshdan darrov kelsa, yuklanish ekrani umuman koʻrsatilmaydi
  const [phase, setPhase] = useState<Phase>(visible ? 'show' : 'gone');
  const [minPassed, setMinPassed] = useState(false);
  const [imgReady, setImgReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Safari/iOS autoplay uchun `muted` xossasi aniq qoʻyilishi kerak; "harakatni kamaytirish"da faqat birinchi kadr turadi
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.play().catch(() => {});
  }, []);

  // Animatsiya yuklanishini kutmaymiz: maʼlumot kelishi bilan ekran yopiladi
  useEffect(() => {
    const id = setTimeout(() => setMinPassed(true), MIN_VISIBLE_MS);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (visible || !minPassed) return;
    mark('yuklanish ekrani yopilmoqda (birinchi maʼlumot keldi)');
    setPhase('leave');
    const id = setTimeout(() => setPhase('gone'), EXIT_MS);
    return () => clearTimeout(id);
  }, [visible, minPassed]);

  useEffect(() => {
    if (phase === 'gone') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  if (phase === 'gone') return null;
  const leaving = phase === 'leave';
  const ease = 'transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className={`fixed inset-0 z-[100] overflow-hidden ${leaving ? 'pointer-events-none' : ''}`}
    >
      {/* Ikki yarim fon (GIF fonining rangida): chiqishda chap va oʻngga ochiladi */}
      <div className={`absolute inset-y-0 left-0 w-1/2 loader-bg-left ${ease} ${leaving ? '-translate-x-full' : ''}`} />
      <div className={`absolute inset-y-0 right-0 w-1/2 loader-bg-right ${ease} ${leaving ? 'translate-x-full' : ''}`} />

      {/* Animatsiya butun ekranga yoyilgan: backend javob berguncha aylanadi, chiqishda kichrayib soʻnadi */}
      <div
        className={`absolute inset-0 transition-all duration-[500ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none ${
          leaving ? 'scale-[0.15] opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            src="/loading_animation.mp4"
            poster="/loading_poster.jpg"
            autoPlay
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
            onLoadedData={() => {
              mark('animatsiya videosi yuklandi');
              setImgReady(true);
            }}
            onError={() => setImgReady(true)}
            className={`absolute inset-0 w-full h-full loader-gif select-none pointer-events-none transition-opacity duration-500 ${
              imgReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>

      <div
        className={`absolute bottom-10 inset-x-0 flex flex-col items-center gap-4 transition-opacity duration-300 ${
          leaving ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="font-mono-tabular text-sm tracking-wide text-zinc-300">
          {BRAND}
          <span className="loader-caret text-[#F2B705]">_</span>
        </p>
        <div className="w-48 h-px bg-white/15 overflow-hidden" aria-hidden="true">
          <div className="h-full w-1/3 bg-[#F2B705] loader-bar" />
        </div>
      </div>
    </div>
  );
}
