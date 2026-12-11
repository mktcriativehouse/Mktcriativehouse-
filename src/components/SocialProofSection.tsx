import { Award, CheckCircle2, MessageCircle } from 'lucide-react';
import {
  PROOF_METRICS,
  SOCIAL_PROOF_CASES,
  WHATSAPP_MAIN_URL,
} from '../data/brandData';

interface SocialProofSectionProps {
  onOpenCertificate: () => void;
}

export function SocialProofSection({ onOpenCertificate }: SocialProofSectionProps) {
  return (
    <section
      id="provas-sociais"
      className="bg-[#F7F7F5] text-[#111111] py-16 sm:py-24 border-b border-black/8 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#9A6700] mb-2">
              Provas Sociais & Credenciais
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.15rem)] leading-[1.06] tracking-tight text-[#111111] text-balance">
              Marcas atendidas e resultados reais no Rio de Janeiro
            </h2>
          </div>

          <a
            href={WHATSAPP_MAIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#9A6700] underline underline-offset-4 decoration-black/25 hover:decoration-[#9A6700] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#9A6700]" aria-hidden="true" />
            <span>Solicitar referências no WhatsApp</span>
          </a>
        </div>

        {/* 4-Column Quantitative Proof Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-black/10 rounded-2xl divide-y lg:divide-y-0 lg:divide-x divide-black/10 mb-10 overflow-hidden">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.value} className="p-6 sm:p-7">
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-[#111111] tabular-nums tracking-tight mb-1">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-[#525252] leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* 3-Column Client Cases & Verification Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOCIAL_PROOF_CASES.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-black/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-semibold text-[#9A6700]">{item.segment}</span>
                  <CheckCircle2 className="w-4 h-4 text-[#9A6700] shrink-0" aria-hidden="true" />
                </div>

                <h3 className="font-display font-bold text-xl text-[#111111] tracking-tight mb-3">
                  {item.resultHeadline}
                </h3>

                <p className="text-sm text-[#525252] leading-relaxed">{item.summary}</p>
              </div>

              <div className="pt-5 border-t border-black/8 flex flex-col gap-3">
                <div>
                  <p className="font-display font-bold text-base text-[#111111]">{item.client}</p>
                  <p className="text-xs text-[#525252] mt-0.5">{item.deliverableNote}</p>
                </div>

                {item.hasCertificateAction && (
                  <button
                    type="button"
                    onClick={onOpenCertificate}
                    className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg border border-black/15 hover:border-[#111111] bg-[#F7F7F5] text-xs sm:text-sm font-semibold text-[#111111] px-4 py-2 transition-colors whitespace-nowrap"
                  >
                    <Award className="w-4 h-4 text-[#9A6700]" aria-hidden="true" />
                    <span>Visualizar Certificado Sebrae</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
