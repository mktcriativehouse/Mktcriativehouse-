import { ArrowDownRight, Camera, Film, MapPin, MessageCircle, Target } from 'lucide-react';
import { BRAND, HERO_PILLARS, WHATSAPP_MAIN_URL } from '../data/brandData';

function PillarIcon({ type }: { type: 'target' | 'film' | 'camera' | 'mapPin' }) {
  const cls = 'w-6 h-6 text-[#FFD323]';
  switch (type) {
    case 'target':
      return <Target className={cls} aria-hidden="true" />;
    case 'film':
      return <Film className={cls} aria-hidden="true" />;
    case 'camera':
      return <Camera className={cls} aria-hidden="true" />;
    case 'mapPin':
      return <MapPin className={cls} aria-hidden="true" />;
  }
}

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative bg-[#0B0B0B] text-[#F5F5F5] studio-grid-bg pt-12 sm:pt-16 lg:pt-20 pb-8"
    >
      {/* Subtle studio ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-[-10%] w-[560px] h-[560px] rounded-full bg-[#FFD323]/10 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center items-start py-2 lg:py-6">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#D4D4D4] mb-5">
              <span className="text-[#FFD323] font-semibold">{BRAND.name}</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>{BRAND.region}</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span>{BRAND.experience}</span>
            </div>

            <h1 className="font-display font-extrabold text-[clamp(2.35rem,4.8vw,3.95rem)] leading-[1.02] tracking-tight text-balance mb-6">
              Conteúdo estratégico para sua marca{' '}
              <span className="text-[#FFD323]">ser vista e lembrada.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#C4C4C4] leading-relaxed max-w-xl mb-8">
              Planejamento para redes sociais, produção audiovisual e fotografia profissional para
              empresas que querem transmitir autoridade, atrair clientes e se destacar em todo o
              estado do Rio de Janeiro.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href={WHATSAPP_MAIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[50px] inline-flex items-center justify-center gap-2.5 bg-[#FFD323] hover:bg-[#FFE05C] text-[#0B0B0B] font-semibold text-sm sm:text-base px-6 py-3 rounded-lg transition-colors whitespace-nowrap shadow-lg shadow-[#FFD323]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD323]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Pedir orçamento no WhatsApp</span>
              </a>

              <a
                href="#portfolio"
                className="min-h-[50px] inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#FFD323] text-[#F5F5F5] hover:text-[#FFD323] font-medium text-sm sm:text-base px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Ver portfólio</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Roberto Silva Junior Studio Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="h-full bg-[#141414] border border-white/12 rounded-2xl overflow-hidden flex flex-col">
              <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] bg-[#3A0812] overflow-hidden">
                <img
                  src={BRAND.founderPortraitSrc}
                  alt={BRAND.founderPortraitAlt}
                  width={1254}
                  height={1254}
                  loading="eager"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent"
                />
              </div>
              <figcaption className="px-5 py-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs sm:text-sm bg-[#141414]">
                <span className="font-semibold text-[#F5F5F5]">{BRAND.founder}</span>
                <span className="text-[#B8B8B8]">Direção criativa e audiovisual</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Floating 4-Column Capability Strip Bridging Dark Hero to Light Presentation */}
        <div className="relative z-20 mt-10 lg:mt-14 -mb-20 sm:-mb-24 bg-[#121212] border border-white/12 rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {HERO_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="p-6 sm:p-7 flex flex-col items-start text-left gap-3 hover:bg-white/[0.02] transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFD323]/10 border border-[#FFD323]/25 flex items-center justify-center">
                  <PillarIcon type={pillar.icon} />
                </div>
                <h2 className="font-display font-bold text-lg text-[#F5F5F5] tracking-tight">
                  {pillar.title}
                </h2>
                <p className="text-sm text-[#B8B8B8] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
