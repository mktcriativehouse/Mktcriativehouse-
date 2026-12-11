import { useState } from 'react';
import { Expand, SlidersHorizontal } from 'lucide-react';
import {
  BEFORE_AFTER_CASE,
  PORTFOLIO_ITEMS,
  PortfolioItem,
} from '../data/brandData';

interface PortfolioSectionProps {
  onOpenLightbox: (itemId: string) => void;
}

type FilterOption = 'todos' | 'redes' | 'gastronomia';

export function PortfolioSection({ onOpenLightbox }: PortfolioSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('todos');
  const [compareMode, setCompareMode] = useState<'lado-a-lado' | 'slider'>('lado-a-lado');
  const [sliderPos, setSliderPos] = useState(55);

  const visibleItems: PortfolioItem[] =
    filter === 'todos'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.filterKey === filter);

  return (
    <section
      id="portfolio"
      className="bg-[#0B0B0B] text-[#F5F5F5] py-16 sm:py-24 border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#FFD323] mb-2">
              Portfólio Selecionado
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.15rem)] leading-[1.06] tracking-tight text-balance">
              Peças reais produzidas para clientes
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar projetos por segmento"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#141414] border border-white/12 rounded-xl self-start md:self-auto"
          >
            {[
              { id: 'todos' as const, label: 'Todos (5)' },
              { id: 'redes' as const, label: 'Varejo & Bebidas' },
              { id: 'gastronomia' as const, label: 'Gastronomia & Alimentos' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-[#FFD323] text-[#0B0B0B]'
                    : 'text-[#B8B8B8] hover:text-[#F5F5F5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 sm:mb-20">
          {visibleItems.map((item, idx) => (
            <article
              key={item.id}
              className={`group bg-[#141414] border border-white/10 hover:border-[#FFD323]/60 rounded-2xl overflow-hidden flex flex-col transition-colors duration-200 ${
                idx === 0 && filter === 'todos' ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(item.id)}
                className="relative aspect-[4/5] w-full bg-[#090909] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFD323]"
                aria-label={`Ampliar projeto ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain block group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-black/80 border border-white/15 px-3 py-1.5 text-xs font-medium text-white opacity-90 group-hover:opacity-100 group-hover:border-[#FFD323]/60 transition-colors">
                  <Expand className="w-3.5 h-3.5 text-[#FFD323]" aria-hidden="true" />
                  <span>Ampliar</span>
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3 border-t border-white/8">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#B8B8B8] mb-1.5">
                    <span className="text-[#FFD323] font-medium">{item.client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#F5F5F5] tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B8B8B8] leading-relaxed">{item.contextNote}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Before / After Showcase: Dia dos Namorados */}
        <div className="bg-[#141414] border border-white/12 rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#B8B8B8] mb-2">
                <span className="text-[#FFD323] font-semibold">Estudo de Caso</span>
                <span aria-hidden="true">·</span>
                <span>{BEFORE_AFTER_CASE.client}</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F5F5] tracking-tight mb-3">
                {BEFORE_AFTER_CASE.title}
              </h3>
              <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
                {BEFORE_AFTER_CASE.description}
              </p>
            </div>

            {/* Interactive View Switcher */}
            <div
              role="group"
              aria-label="Modo de visualização Antes e Depois"
              className="inline-flex items-center gap-1 p-1 bg-[#0B0B0B] border border-white/12 rounded-xl self-start shrink-0"
            >
              <button
                type="button"
                onClick={() => setCompareMode('lado-a-lado')}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  compareMode === 'lado-a-lado'
                    ? 'bg-[#FFD323] text-[#0B0B0B]'
                    : 'text-[#B8B8B8] hover:text-[#F5F5F5]'
                }`}
              >
                Lado a lado
              </button>
              <button
                type="button"
                onClick={() => setCompareMode('slider')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  compareMode === 'slider'
                    ? 'bg-[#FFD323] text-[#0B0B0B]'
                    : 'text-[#B8B8B8] hover:text-[#F5F5F5]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Comparador interativo</span>
              </button>
            </div>
          </div>

          {compareMode === 'lado-a-lado' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[BEFORE_AFTER_CASE.before, BEFORE_AFTER_CASE.after].map((version, index) => (
                <article
                  key={version.id}
                  className="bg-[#0B0B0B] border border-white/10 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-2">
                    <span
                      className={`font-display font-bold text-base uppercase tracking-wide ${
                        index === 1 ? 'text-[#FFD323]' : 'text-[#B8B8B8]'
                      }`}
                    >
                      {version.label}
                    </span>
                    <span className="text-xs text-[#B8B8B8]">
                      {index === 0 ? 'Primeira versão' : 'Entrega revisada'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLightbox(version.id)}
                    className="relative aspect-[9/16] max-h-[500px] w-full bg-[#070707] overflow-hidden cursor-pointer group"
                    aria-label={`Ampliar ${version.title}`}
                  >
                    <img
                      src={version.src}
                      alt={version.alt}
                      width={version.width}
                      height={version.height}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain block group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </button>

                  <div className="p-5 border-t border-white/10 flex items-center justify-between gap-4">
                    <p className="text-sm text-[#B8B8B8] leading-relaxed">
                      {version.contextNote}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(version.id)}
                      className="shrink-0 min-h-[40px] px-3.5 py-2 rounded-lg border border-white/15 hover:border-[#FFD323] text-xs font-semibold text-[#F5F5F5] hover:text-[#FFD323] transition-colors whitespace-nowrap"
                    >
                      Ampliar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="max-w-md mx-auto">
              <div className="relative aspect-[9/16] w-full bg-[#070707] rounded-xl overflow-hidden border border-white/15 select-none">
                {/* After (Full Base) */}
                <img
                  src={BEFORE_AFTER_CASE.after.src}
                  alt={BEFORE_AFTER_CASE.after.alt}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                />

                {/* Before (Clipped Layer) */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={BEFORE_AFTER_CASE.before.src}
                    alt={BEFORE_AFTER_CASE.before.alt}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Vertical Divider Handle */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-0.5 bg-[#FFD323] pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FFD323] text-[#0B0B0B] font-bold text-xs flex items-center justify-center shadow-lg">
                    ↔
                  </div>
                </div>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/80 text-xs font-semibold text-[#F5F5F5] pointer-events-none">
                  Antes
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#FFD323] text-xs font-semibold text-[#0B0B0B] pointer-events-none">
                  Depois
                </span>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Deslizar comparação entre versão Antes e Depois"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>
              <p className="text-center text-xs text-[#B8B8B8] mt-3">
                Arraste horizontalmente sobre a arte para comparar a versão inicial e a versão final.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
