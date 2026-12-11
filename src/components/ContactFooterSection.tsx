import { Award, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, WHATSAPP_MAIN_URL } from '../data/brandData';

interface ContactFooterSectionProps {
  onOpenCertificate: () => void;
}

export function ContactFooterSection({ onOpenCertificate }: ContactFooterSectionProps) {
  return (
    <>
      {/* Conversion Band Mirroring Reference Layout */}
      <section
        id="contato"
        className="bg-[#F7F7F5] pt-4 pb-16 sm:pb-20 scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B0B0B] text-[#F5F5F5] rounded-2xl border border-white/10 p-6 sm:p-10 lg:p-12 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-14 h-14 rounded-xl bg-[#FFD323] text-[#0B0B0B] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#FFD323] mb-1">
                    Atendimento direto com {BRAND.founder}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-balance">
                    Pronto para destacar a sua marca nas redes sociais?
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8B8B8] mt-1.5 max-w-xl">
                    Chame no WhatsApp para alinhar objetivos, tirar dúvidas e receber uma proposta
                    personalizada para o seu negócio no Rio de Janeiro.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={WHATSAPP_MAIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[52px] inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#FFD323] hover:bg-[#FFE05C] text-[#0B0B0B] font-bold text-sm sm:text-base px-7 py-3.5 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Chamar no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured 4-Column Dark Footer */}
      <footer className="bg-[#0B0B0B] text-[#F5F5F5] border-t border-white/10 pt-14 pb-20 sm:pb-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            {/* Column 1: Brand Lockup & Socials */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <img
                  src={BRAND.logo3dSrc}
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-8 rounded object-cover bg-black shrink-0"
                />
                <span className="font-display font-extrabold text-xl tracking-tight">
                  {BRAND.name}
                </span>
              </div>
              <p className="text-sm text-[#B8B8B8] leading-relaxed">
                Criação para redes sociais, produção audiovisual e fotografia profissional em todo o
                estado do Rio de Janeiro.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da MKTcriativehouse"
                  className="w-10 h-10 rounded-lg border border-white/15 hover:border-[#FFD323] text-[#D4D4D4] hover:text-[#FFD323] inline-flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BRAND.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn de Roberto Silva Junior"
                  className="w-10 h-10 rounded-lg border border-white/15 hover:border-[#FFD323] text-[#D4D4D4] hover:text-[#FFD323] inline-flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP_MAIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da MKTcriativehouse"
                  className="w-10 h-10 rounded-lg border border-white/15 hover:border-[#FFD323] text-[#D4D4D4] hover:text-[#FFD323] inline-flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#F5F5F5] mb-4">
                Navegação
              </h3>
              <ul className="space-y-2.5 text-sm text-[#B8B8B8]">
                <li>
                  <a href="#topo" className="hover:text-[#FFD323] transition-colors">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#apresentacao" className="hover:text-[#FFD323] transition-colors">
                    Apresentação
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="hover:text-[#FFD323] transition-colors">
                    Serviços
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#FFD323] transition-colors">
                    Portfólio & Antes/Depois
                  </a>
                </li>
                <li>
                  <a href="#provas-sociais" className="hover:text-[#FFD323] transition-colors">
                    Provas Sociais
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#F5F5F5] mb-4">
                Serviços & Credenciais
              </h3>
              <ul className="space-y-2.5 text-sm text-[#B8B8B8]">
                <li>
                  <a href="#servicos" className="hover:text-[#FFD323] transition-colors">
                    Mídias Sociais
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="hover:text-[#FFD323] transition-colors">
                    Produção Audiovisual
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="hover:text-[#FFD323] transition-colors">
                    Fotografia Comercial
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCertificate}
                    className="inline-flex items-center gap-1.5 text-left hover:text-[#FFD323] transition-colors"
                  >
                    <Award className="w-3.5 h-3.5 text-[#FFD323]" aria-hidden="true" />
                    <span>Certificado Sebrae</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Direct Contact */}
            <div>
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#F5F5F5] mb-4">
                Contato Direto
              </h3>
              <ul className="space-y-3 text-sm text-[#B8B8B8]">
                <li>
                  <a
                    href={WHATSAPP_MAIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#FFD323] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#FFD323] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{BRAND.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.emailUrl}
                    className="inline-flex items-center gap-2.5 hover:text-[#FFD323] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#FFD323] shrink-0" aria-hidden="true" />
                    <span>{BRAND.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FFD323] shrink-0" aria-hidden="true" />
                  <span>{BRAND.region}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E8E93]">
            <p>
              © {new Date().getFullYear()} {BRAND.name} · {BRAND.founder}. Todos os direitos
              reservados.
            </p>
            <p>Instagram {BRAND.instagramHandle}</p>
          </div>
        </div>
      </footer>

      {/* Compact, High-Visibility Floating WhatsApp Button */}
      <a
        href={WHATSAPP_MAIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar Roberto no WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 h-12 px-4 sm:px-5 rounded-full bg-[#FFD323] hover:bg-[#FFE05C] text-[#0B0B0B] font-bold text-sm inline-flex items-center gap-2 shadow-xl shadow-black/40 border border-black/15 transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD323]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Chamar no WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>
    </>
  );
}
