import { ArrowRight, Camera, Check, MessageCircle, Share2, Video } from 'lucide-react';
import { SERVICES, ServiceItem, WHATSAPP_MAIN_URL } from '../data/brandData';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const cls = 'w-5 h-5 text-[#0B0B0B]';
  switch (icon) {
    case 'share':
      return <Share2 className={cls} aria-hidden="true" />;
    case 'video':
      return <Video className={cls} aria-hidden="true" />;
    case 'camera':
      return <Camera className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="servicos"
      className="bg-white text-[#111111] py-16 sm:py-24 border-b border-black/8 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header Mirroring Reference Layout */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#9A6700] mb-2">
            Nossos Serviços
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.15rem)] leading-[1.06] tracking-tight text-[#111111] text-balance mb-4">
            Soluções criativas para cada etapa da sua comunicação
          </h2>
          <p className="text-base text-[#525252] leading-relaxed">
            Do planejamento visual à captação em vídeo e fotografia. Valores sob consulta direta
            pelo WhatsApp conforme o escopo da sua marca.
          </p>
        </div>

        {/* 3-Column Service Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-[#F9F9F8] border border-black/10 hover:border-[#111111]/30 rounded-2xl overflow-hidden flex flex-col transition-colors duration-200"
            >
              {/* Top Media Preview Frame */}
              <div className="relative h-52 bg-[#141414] overflow-hidden">
                <img
                  src={service.previewImage}
                  alt={service.previewAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                />
                <span className="absolute top-3.5 left-4 text-xs font-semibold text-white/90 tabular-nums">
                  {service.number} · {service.subtitle}
                </span>
              </div>

              {/* Overlapping Gold Icon Medallion */}
              <div className="relative px-6 pt-9 pb-6 flex-1 flex flex-col justify-between">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#FFD323] border-4 border-[#F9F9F8] flex items-center justify-center shadow-sm">
                  <ServiceIcon icon={service.icon} />
                </div>

                <div>
                  <h3 className="font-display font-bold text-2xl text-[#111111] text-center tracking-tight mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#525252] leading-relaxed text-center mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 pt-4 border-t border-black/8 mb-6">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#27272A]"
                      >
                        <Check
                          className="w-4 h-4 text-[#9A6700] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-black/8 flex flex-col gap-2.5">
                  <a
                    href={service.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B0B0B] hover:bg-[#FFD323] text-[#F5F5F5] hover:text-[#0B0B0B] font-semibold text-sm px-4 py-2.5 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Consultar valores</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Direct WhatsApp Consultation Strip */}
        <div className="mt-10 bg-[#0B0B0B] text-[#F5F5F5] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#FFD323] mb-1">
              Orçamento personalizado
            </p>
            <p className="font-display font-bold text-xl sm:text-2xl tracking-tight">
              Precisa combinar mídias sociais, vídeo e fotografia em um pacote mensal?
            </p>
          </div>
          <a
            href={WHATSAPP_MAIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#FFD323] hover:bg-[#FFE05C] text-[#0B0B0B] font-semibold text-sm sm:text-base px-6 py-3 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Falar com Roberto no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
