import { useI18n } from '../lib/i18n';

export function ErrorBox({ error, onRetry }: { error: Error; onRetry?: () => void }) {
  const { t } = useI18n();
  return (
    <div role="alert" className="rounded-xl border border-[#27272A] bg-[#111111] p-6 text-sm text-[#A1A1AA]">
      <p className="text-white font-medium">{t.loadError}</p>
      <p className="mt-1 font-mono-tabular text-xs">{error.message === 'NETWORK' ? t.errNetwork : error.message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 px-4 py-2 rounded-lg border border-[#27272A] text-zinc-200 hover:border-[#F2B705] hover:text-[#F2B705] transition-colors cursor-pointer"
        >
          {t.retry}
        </button>
      )}
    </div>
  );
}

export function Empty() {
  const { t } = useI18n();
  return <p className="text-sm text-[#A1A1AA] py-8">{t.empty}</p>;
}
