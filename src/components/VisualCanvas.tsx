export type ArtVariant = 'workstation' | 'hardware' | 'topology' | 'waveform';

export const ART_VARIANTS: ArtVariant[] = ['hardware', 'workstation', 'topology', 'waveform'];

/** Rasm yoʻq boʻlganda koʻrsatiladigan SVG illyustratsiyalar (front_design.txt dan). */
export function VisualCanvas({ variant, className = '' }: { variant: ArtVariant; className?: string }) {
  if (variant === 'workstation') {
    return (
      <div className={`w-full h-full bg-[#0A0A0C] flex items-center justify-center p-6 sm:p-10 ${className}`}>
        <svg viewBox="0 0 480 280" className="w-full h-full max-h-72" aria-hidden="true">
          <rect x="20" y="18" width="440" height="244" rx="12" fill="#111114" stroke="#27272A" strokeWidth="1.5" />
          <line x1="20" y1="52" x2="460" y2="52" stroke="#27272A" strokeWidth="1" />
          <rect x="40" y="30" width="68" height="10" rx="3" fill="#27272A" />
          <rect x="120" y="30" width="52" height="10" rx="3" fill="#F2B705" />
          <rect x="40" y="72" width="108" height="168" rx="6" fill="#09090B" stroke="#1F1F23" strokeWidth="1" />
          <rect x="54" y="88" width="76" height="8" rx="2" fill="#3F3F46" />
          <rect x="54" y="108" width="60" height="8" rx="2" fill="#F2B705" />
          <rect x="54" y="128" width="80" height="8" rx="2" fill="#27272A" />
          <rect x="54" y="148" width="54" height="8" rx="2" fill="#27272A" />
          <rect x="166" y="72" width="274" height="168" rx="6" fill="#09090B" stroke="#1F1F23" strokeWidth="1" />
          <rect x="184" y="92" width="124" height="10" rx="2" fill="#F2B705" />
          <rect x="184" y="114" width="210" height="8" rx="2" fill="#E4E4E7" />
          <rect x="202" y="134" width="168" height="8" rx="2" fill="#52525B" />
          <rect x="202" y="154" width="194" height="8" rx="2" fill="#52525B" />
          <rect x="184" y="176" width="142" height="8" rx="2" fill="#F2B705" />
          <rect x="184" y="198" width="180" height="8" rx="2" fill="#3F3F46" />
        </svg>
      </div>
    );
  }

  if (variant === 'hardware') {
    return (
      <div className={`w-full h-full bg-[#0A0A0C] flex items-center justify-center p-8 ${className}`}>
        <svg viewBox="0 0 420 280" className="w-full h-full max-h-72" aria-hidden="true">
          {[32, 86, 140, 194].map((y, idx) => (
            <g key={y}>
              <rect x="28" y={y} width="364" height="42" rx="6" fill="#121215" stroke={idx === 1 ? '#F2B705' : '#27272A'} strokeWidth="1.5" />
              <rect x="46" y={y + 15} width="12" height="12" rx="2" fill={idx <= 1 ? '#F2B705' : '#3F3F46'} />
              <rect x="74" y={y + 16} width="110" height="10" rx="2" fill="#27272A" />
              <rect x="290" y={y + 16} width="84" height="10" rx="2" fill={idx === 0 ? '#3F3F46' : '#1F1F23'} />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'topology') {
    return (
      <div className={`w-full h-full bg-[#0C0C0E] flex items-center justify-center p-8 ${className}`}>
        <svg viewBox="0 0 360 300" className="w-full h-full max-h-64" aria-hidden="true">
          <circle cx="180" cy="150" r="108" fill="none" stroke="#27272A" strokeWidth="1.5" />
          <circle cx="180" cy="150" r="72" fill="none" stroke="#3F3F46" strokeWidth="1.5" />
          <line x1="180" y1="42" x2="180" y2="258" stroke="#27272A" strokeWidth="1" />
          <line x1="72" y1="150" x2="288" y2="150" stroke="#27272A" strokeWidth="1" />
          <circle cx="180" cy="150" r="22" fill="#18181B" stroke="#F2B705" strokeWidth="2" />
          <circle cx="180" cy="78" r="10" fill="#F2B705" />
          <circle cx="252" cy="150" r="10" fill="#3F3F46" stroke="#F2B705" strokeWidth="1.5" />
          <circle cx="180" cy="222" r="10" fill="#3F3F46" stroke="#F2B705" strokeWidth="1.5" />
          <circle cx="108" cy="150" r="10" fill="#3F3F46" stroke="#F2B705" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  const heights = [42, 78, 118, 64, 150, 176, 98, 134, 184, 86, 124, 68, 142, 82, 52];
  return (
    <div className={`w-full h-full bg-[#0E0E10] flex items-center justify-center p-8 ${className}`}>
      <svg viewBox="0 0 400 240" className="w-full h-full max-h-56" aria-hidden="true">
        {heights.map((h, idx) => (
          <rect
            key={idx}
            x={28 + idx * 24}
            y={(240 - h) / 2}
            width="10"
            height={h}
            rx="2"
            fill={idx === 5 || idx === 8 || idx === 12 ? '#F2B705' : '#27272A'}
          />
        ))}
      </svg>
    </div>
  );
}
