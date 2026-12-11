import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND, WHATSAPP_MAIN_URL } from '../data/brandData';

const NAV_LINKS = [
  { label: 'Apresentação', href: '#apresentacao' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Provas Sociais', href: '#provas-sociais' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0B]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#topo"
          className="inline-flex items-center gap-2.5 text-[#F5F5F5] hover:text-[#FFD323] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD323]"
        >
          <img
            src={BRAND.logo3dSrc}
            alt=""
            aria-hidden="true"
            className="w-8 h-8 rounded object-cover bg-black shrink-0"
          />
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight">
            {BRAND.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#D4D4D4] hover:text-[#FFD323] underline-offset-8 hover:underline decoration-[#FFD323] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD323]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WHATSAPP_MAIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#FFD323] hover:bg-[#FFE05C] text-[#0B0B0B] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD323]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Chamar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-[#141414] text-[#F5F5F5] hover:border-[#FFD323] hover:text-[#FFD323] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-white/10 bg-[#0B0B0B] px-4 sm:px-6 pt-3 pb-6"
        >
          <nav aria-label="Menu móvel" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[46px] flex items-center text-base font-medium text-[#F5F5F5] hover:text-[#FFD323] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4">
            <a
              href={WHATSAPP_MAIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#FFD323] hover:bg-[#FFE05C] text-[#0B0B0B] font-semibold text-sm px-5 py-3 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chamar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
