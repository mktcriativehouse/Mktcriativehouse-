import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CERTIFICATE } from '../data/brandData';

export interface LightboxEntry {
  id: string;
  title: string;
  client: string;
  category: string;
  contextNote: string;
  src: string;
  alt: string;
}

interface PortfolioLightboxProps {
  items: LightboxEntry[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function PortfolioLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: PortfolioLightboxProps) {
  const activeItem = activeIndex !== null ? items[activeIndex] : undefined;

  useEffect(() => {
    if (activeIndex === null || !activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, activeItem, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !activeItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[920px] max-h-[92vh] bg-[#141414] border border-white/15 rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs text-[#B8B8B8] truncate">
              <span className="text-[#FFD323] font-medium">{activeItem.client}</span>
              <span aria-hidden="true" className="mx-1.5 text-white/30">
                ·
              </span>
              <span>{activeItem.category}</span>
              <span aria-hidden="true" className="mx-1.5 text-white/30">
                ·
              </span>
              <span className="tabular-nums">
                {activeIndex + 1} / {items.length}
              </span>
            </p>
            <h3
              id="lightbox-title"
              className="font-display font-bold text-lg sm:text-xl text-[#F5F5F5] truncate"
            >
              {activeItem.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="w-10 h-10 shrink-0 rounded-lg border border-white/15 bg-[#0B0B0B] text-[#F5F5F5] hover:border-[#FFD323] hover:text-[#FFD323] inline-flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 min-h-0 bg-[#080808] flex items-center justify-center p-4 overflow-hidden">
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            referrerPolicy="no-referrer"
            className="max-h-[62vh] w-auto max-w-full object-contain block"
          />
        </div>

        <div className="px-5 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#141414]">
          <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
            {activeItem.contextNote}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              className="min-h-[40px] px-3.5 py-2 rounded-lg border border-white/15 bg-[#0B0B0B] text-xs font-semibold text-[#F5F5F5] hover:border-[#FFD323] hover:text-[#FFD323] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              className="min-h-[40px] px-3.5 py-2 rounded-lg border border-white/15 bg-[#0B0B0B] text-xs font-semibold text-[#F5F5F5] hover:border-[#FFD323] hover:text-[#FFD323] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
            >
              <span>Próxima</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
}

export function CertificateModal({ open, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[92vh] bg-[#141414] border border-white/15 rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
          <div>
            <p className="text-xs text-[#FFD323] font-medium">
              {CERTIFICATE.issuer} · {CERTIFICATE.recipient} · {CERTIFICATE.period} (
              {CERTIFICATE.duration})
            </p>
            <h3
              id="certificate-modal-title"
              className="font-display font-bold text-lg sm:text-xl text-[#F5F5F5]"
            >
              {CERTIFICATE.title} — {CERTIFICATE.course}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar certificado"
            className="w-10 h-10 shrink-0 rounded-lg border border-white/15 bg-[#0B0B0B] text-[#F5F5F5] hover:border-[#FFD323] hover:text-[#FFD323] inline-flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 sm:p-6 bg-[#080808] overflow-y-auto space-y-5">
          <img
            src={CERTIFICATE.src}
            alt={CERTIFICATE.alt}
            referrerPolicy="no-referrer"
            className="max-h-[58vh] w-auto max-w-full mx-auto object-contain block rounded"
          />

          <div className="bg-[#141414] border border-white/10 rounded-xl p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FFD323] mb-3">
              Conteúdo programático concluído
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-[#D4D4D4]">
              {CERTIFICATE.syllabus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
