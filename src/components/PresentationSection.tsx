import { Award, ExternalLink, MessageCircle } from 'lucide-react';
import { ABOUT_CONTENT, BRAND, WHATSAPP_MAIN_URL } from '../data/brandData';

interface PresentationSectionProps {
  onOpenCertificate: () => void;
}

export function PresentationSection({ onOpenCertificate }: PresentationSectionProps) {
  return (
    <section
      id="apresentacao"
      className="bg-[#F7F7F5] text-[#111111] light-grid-bg pt-32 sm:pt-36 pb-16 sm:pb-24 border-b border-black/8 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: 3D Brand Emblem Card + Differentials */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#0B0B0B] rounded-2xl border border-black/15 overflow-hidden shadow-sm">
              <div className="aspect-[16/10] w-full bg-[#050505] flex items-center justify-center p-6 sm:p-10 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,211,35,0.12)_0%,transparent_65%)]"
                />
                <img
                  src={BRAND.logo3dSrc}
                  alt={BRAND.logo3dAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="relative z-10 max-h-[220px] w-auto object-contain block"
                />
              </div>
              <div className="px-5 py-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#D4D4D4]">
                <span className="font-medium text-[#F5F5F5]">
                  Identidade MKTcriativehouse
                </span>
                <span>{BRAND.experience} · {BRAND.region}</span>
              </div>
            </div>

            {/* Clean Editorial Differentials List */}
            <div className="bg-white border border-black/10 rounded-2xl p-6 sm:p-7">
              <h3 className="font-display font-bold text-lg text-[#111111] mb-4">
                Por que empresas escolhem nosso estúdio
              </h3>
              <ol className="divide-y divide-black/8">
                {ABOUT_CONTENT.differentials.map((item) => (
                  <li key={item.number} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-display font-bold text-base text-[#9A6700] tabular-nums shrink-0">
                        {item.number}.
                      </span>
                      <div>
                        <p className="font-semibold text-sm sm:text-base text-[#111111]">
                          {item.title}
                        </p>
                        <p className="text-sm text-[#525252] leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Editorial Presentation Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#9A6700] mb-3">
              {ABOUT_CONTENT.kicker}
            </p>

            <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] tracking-tight text-[#111111] text-balance mb-6">
              {ABOUT_CONTENT.titleLead}{' '}
              <span className="text-[#9A6700] underline decoration-[#FFD323] decoration-4 underline-offset-4">
                {ABOUT_CONTENT.titleHighlight}
              </span>
            </h2>

            <div className="space-y-4 text-base text-[#3F3F46] leading-relaxed mb-8">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="w-full pt-6 border-t border-black/10 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-xl text-[#111111]">
                  {BRAND.founder}
                </p>
                <p className="text-sm text-[#525252]">
                  Fundador & Diretor Criativo · {BRAND.name}
                </p>
              </div>
              <a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#9A6700] underline underline-offset-4 decoration-black/25 hover:decoration-[#9A6700] transition-colors whitespace-nowrap"
              >
                <span>LinkedIn de {BRAND.founder}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href={WHATSAPP_MAIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#FFD323] hover:bg-[#FFE05C] text-[#0B0B0B] font-semibold text-sm sm:text-base px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onOpenCertificate}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 border border-black/15 bg-white hover:border-[#111111] text-[#111111] font-semibold text-sm sm:text-base px-5 py-3 rounded-lg transition-colors whitespace-nowrap"
              >
                <Award className="w-4 h-4 text-[#9A6700] shrink-0" aria-hidden="true" />
                <span>Ver Certificado Sebrae</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
