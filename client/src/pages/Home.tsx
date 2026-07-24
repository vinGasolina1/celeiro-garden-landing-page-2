/*
 * Celeiro Garden — Landing Page
 * Senior audit: acessibilidade, semântica, performance, SEO, tratamento de bordas.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  ChevronRight,
  Heart,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";

/* ── Active image paths ── */
const HERO_IMAGE = "/manus-storage/celeiro-real-casal_b79d14d8.jpg";
const WEDDING_IMAGE = "/manus-storage/celeiro-real-1_933719f3.jpg";
const TABLE_IMAGE = "/manus-storage/celeiro-real-buffet_fe15b793.jpg";
const ARCH_IMAGE = "/manus-storage/celeiro-real-fachada_441e1b76.jpg";
const LOGO_IMAGE = "/manus-storage/celeiro-logo-official_ac094afc.png";
const WORDMARK_IMAGE = "/manus-storage/celeiro-wordmark_36a702c6.png";

/* ── Contact & links ── */
const WHATSAPP_NUMBER = "5548998039885";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20eventos%20do%20Celeiro%20Garden.`;
const INSTAGRAM_URL = "https://www.instagram.com/celeirogarden/";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Celeiro+Garden+Morro+da+Fuma%C3%A7a";

const navItems = [
  { label: "O Celeiro", href: "#o-celeiro" },
  { label: "Celebrações", href: "#celebracoes" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Localização", href: "#localizacao" },
];

const eventTypes = [
  {
    number: "01",
    title: "Casamentos",
    text: "Um cenário acolhedor para celebrar o amor com personalidade, natureza e beleza em cada detalhe.",
    icon: Heart,
  },
  {
    number: "02",
    title: "Aniversários",
    text: "Encontros que ficam na memória, do brinde intimista às grandes datas compartilhadas em família.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Corporativos",
    text: "Uma pausa na rotina para aproximar pessoas, criar conexões e viver experiências fora do óbvio.",
    icon: Building2,
  },
  {
    number: "04",
    title: "Encontros especiais",
    text: "Almoços, confraternizações e celebrações pensadas para reunir quem realmente importa.",
    icon: CalendarDays,
  },
];

/* ── Scroll-reveal helper ── */
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} role="none">
      {children}
    </div>
  );
}

function SectionLabel({ index, children, light = false }: { index: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={`section-label ${light ? "section-label--light" : ""}`}>
      <span>{index}</span>
      <i aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 48);
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  // Close menu on overlay click
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === overlayRef.current) setMenuOpen(false);
    },
    []
  );

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <div className="site-shell">
      {/* ── HEADER ── */}
      <header
        className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
        role="banner"
      >
        <a href="#inicio" className="brand" aria-label="Celeiro Garden — início">
          <img
            src={WORDMARK_IMAGE}
            alt="Celeiro Garden"
            className="brand__wordmark"
            width={160}
            height={42}
            decoding="async"
          />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="header-cta header-cta--terracotta"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Planejar seu evento pelo WhatsApp"
        >
          Planeje seu evento
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-panel"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </header>

      {/* ── MOBILE MENU ── */}
      <div
        id="mobile-menu-panel"
        ref={overlayRef}
        className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        onClick={handleOverlayClick}
      >
        <div className="mobile-menu__inner">
          <img
            src={WORDMARK_IMAGE}
            alt="Celeiro Garden"
            className="mobile-menu__wordmark"
            width={140}
            height={38}
            decoding="async"
          />
          <p>CELEIRO GARDEN · MORRO DA FUMAÇA</p>
          <nav aria-label="Navegação móvel">
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                <span>{`0${index + 1}`}</span>
                {item.label}
                <ChevronRight size={22} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <a
            className="button button--terracotta"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Solicitar orçamento
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a
            className="button button--outline-light"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            <Instagram size={18} aria-hidden="true" /> @celeirogarden
          </a>
        </div>
      </div>

      {/* ── FLOATING WHATSAPP ── */}
      <a
        className="floating-cta"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp — (48) 99803-9885"
        title="Falar pelo WhatsApp"
      >
        <MessageCircle size={26} aria-hidden="true" />
      </a>

      <main id="main-content" role="main">
        {/* ═══ HERO ═══ */}
        <section id="inicio" className="hero" aria-label="Celeiro Garden — apresentação">
          <img
            className="hero__image"
            src={HERO_IMAGE}
            alt="Celeiro Garden — evento de casamento ao ar livre em Morro da Fumaça"
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero__veil" aria-hidden="true" />
          <div className="hero__grain" aria-hidden="true" />
          <div className="hero__content">
            <div className="hero__left">
              <div className="hero__eyebrow">
                <span aria-hidden="true" /> Casa de eventos · Morro da Fumaça
              </div>
              <h1>
                O cenário onde
                <br />
                <em>histórias</em> viram
                <br />
                memórias.
              </h1>
              <p>
                Entre o verde e a luz do campo, um espaço charmoso para celebrar encontros que
                merecem ser lembrados.
              </p>
            </div>
            <div className="hero__right">
              <aside className="hero__card" aria-label="Informações sobre o Celeiro Garden">
                <span>DA CIDADE PARA O CAMPO</span>
                <p>
                  Eventos & gastronomia com atmosfera intimista no Sul de Santa Catarina.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Agendar uma visita ao Celeiro Garden"
                >
                  Agende uma visita <MessageCircle size={16} aria-hidden="true" />
                </a>
              </aside>
            </div>
          </div>
          <a
            className="hero__scroll"
            href="#o-celeiro"
            aria-label="Rolar para conhecer o Celeiro"
          >
            <ArrowDownRight size={22} aria-hidden="true" />
          </a>
        </section>

        {/* ═══ O CELEIRO ═══ */}
        <section id="o-celeiro" className="intro section-ivory" aria-label="Sobre o Celeiro Garden">
          <div className="botanical-line botanical-line--intro" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
          <div className="container intro__grid">
            <Reveal className="intro__copy">
              <SectionLabel index="01">O Celeiro</SectionLabel>
              <h2>
                Mais que um espaço.
                <br />
                <em>Um lugar para sentir.</em>
              </h2>
              <p className="lead">
                O Celeiro Garden é um espaço de eventos e gastronomia em Morro da Fumaça, SC.
                Aqui, a madeira, o jardim e a luz natural criam uma atmosfera autêntica para
                celebrar casamentos, aniversários, eventos corporativos e encontros especiais.
              </p>
              <p>
                Cada detalhe é pensado para que sua celebração tenha um ritmo próprio — leve,
                próximo e cheio de intenção.
              </p>
              <a className="text-link" href="#celebracoes">
                Conheça as possibilidades <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            </Reveal>
            <Reveal className="intro__visuals">
              <div className="arch-image arch-image--large">
                <img
                  src={ARCH_IMAGE}
                  alt="Fachada do Celeiro Garden com jardim e iluminação ao entardecer"
                  width={520}
                  height={680}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="intro__stamp" aria-hidden="true">
                <img
                  src={LOGO_IMAGE}
                  alt=""
                  width={52}
                  height={52}
                  decoding="async"
                />
                <span>CELEBRAR · ACOLHER · LEMBRAR</span>
              </div>
              <div className="intro__note">
                <strong>SC</strong>
                <span>Morro da Fumaça · Santa Catarina</span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ═══ CELEBRAÇÕES ═══ */}
        <section id="celebracoes" className="events section-pine" aria-label="Tipos de celebrações">
          <div className="container">
            <Reveal className="events__heading">
              <SectionLabel index="02" light>Celebrações</SectionLabel>
              <div>
                <h2>
                  Cada ocasião,
                  <br />
                  <em>uma nova história.</em>
                </h2>
                <p>Um mesmo espaço, muitas formas de viver momentos especiais.</p>
              </div>
            </Reveal>
            <div className="events__list" role="list">
              {eventTypes.map((event) => {
                const Icon = event.icon;
                return (
                  <Reveal key={event.title} className="event-row">
                    <span className="event-row__number">{event.number}</span>
                    <Icon className="event-row__icon" strokeWidth={1.5} aria-hidden="true" />
                    <h3>{event.title}</h3>
                    <p>{event.text}</p>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Conversar sobre ${event.title}`}
                    >
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═══ EXPERIÊNCIA ═══ */}
        <section id="experiencia" className="gallery section-ivory" aria-label="Experiência no Celeiro Garden">
          <div className="botanical-line botanical-line--gallery" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
          <div className="container">
            <Reveal className="gallery__heading">
              <SectionLabel index="03">A experiência</SectionLabel>
              <h2>
                Beleza que se revela
                <br />
                <em>nos detalhes.</em>
              </h2>
              <p>
                Da chegada ao último brinde, cada ambiente convida a desacelerar e viver o
                momento por inteiro.
              </p>
            </Reveal>
            <div className="gallery__composition">
              <Reveal className="gallery-card gallery-card--wedding">
                <img
                  src={WEDDING_IMAGE}
                  alt="Cerimônia de casamento ao ar livre no Celeiro Garden"
                  width={600}
                  height={680}
                  loading="lazy"
                  decoding="async"
                />
                <span>01 · CERIMÔNIAS AO AR LIVRE</span>
              </Reveal>
              <Reveal className="gallery-card gallery-card--table">
                <img
                  src={ARCH_IMAGE}
                  alt="Fachada do Celeiro Garden com jardim e iluminação"
                  width={580}
                  height={420}
                  loading="lazy"
                  decoding="async"
                />
                <span>02 · RECEBER COM CUIDADO</span>
              </Reveal>
              <Reveal className="gallery-detail">
                <img
                  src={TABLE_IMAGE}
                  alt="Buffet de gastronomia com detalhes botânicos no Celeiro Garden"
                  width={420}
                  height={320}
                  loading="lazy"
                  decoding="async"
                />
                <span>03 · MESAS QUE CONTA HISTÓRIAS</span>
              </Reveal>
              <div className="gallery__quote">
                <img
                  src={LOGO_IMAGE}
                  alt=""
                  width={58}
                  height={58}
                  aria-hidden="true"
                  decoding="async"
                />
                <blockquote>
                  "Seu evento começa muito antes do grande dia."
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ GASTRONOMIA ═══ */}
        <section className="gastronomy" aria-label="Gastronomia do Celeiro Garden">
          <div className="gastronomy__image">
            <img
              src={TABLE_IMAGE}
              alt="Buffet de gastronomia com detalhes botânicos no Celeiro Garden"
              width={800}
              height={680}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="gastronomy__content">
            <SectionLabel index="04" light>
              Eventos & gastronomia
            </SectionLabel>
            <UtensilsCrossed size={34} strokeWidth={1.25} aria-hidden="true" />
            <h2>
              Sabores que também
              <br />
              <em>contam histórias.</em>
            </h2>
            <p>
              A mesa faz parte da memória. Por isso, a experiência do Celeiro Garden valoriza o
              encontro, o cuidado e o prazer de compartilhar.
            </p>
            <a
              className="button button--ivory"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale sobre o seu evento
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* ═══ LOCALIZAÇÃO ═══ */}
        <section
          id="localizacao"
          className="visit section-ivory"
          aria-label="Localização do Celeiro Garden"
        >
          <div className="container visit__grid">
            <Reveal className="visit__heading">
              <SectionLabel index="05">Venha conhecer</SectionLabel>
              <h2>
                Alguns lugares precisam
                <br />
                <em>ser sentidos de perto.</em>
              </h2>
            </Reveal>
            <Reveal className="visit__location">
              <div className="visit__pin" aria-hidden="true">
                <MapPin size={26} />
              </div>
              <div>
                <span>LOCALIZAÇÃO</span>
                <h3>Morro da Fumaça</h3>
                <p>Santa Catarina · Brasil</p>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir localização do Celeiro Garden no Google Maps"
              >
                <ArrowUpRight size={22} aria-hidden="true" />
              </a>
            </Reveal>
            <Reveal className="visit__cta">
              <p>
                Conte um pouco sobre a celebração que você está imaginando.
              </p>
              <a
                className="button button--terracotta"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar uma conversa
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="footer" role="contentinfo">
        <div className="container footer__top">
          <div className="footer__brand">
            <img
              src={LOGO_IMAGE}
              alt=""
              width={58}
              height={58}
              aria-hidden="true"
              decoding="async"
            />
            <div>
              <strong>
                Celeiro <em>Garden</em>
              </strong>
              <span>Eventos & gastronomia</span>
            </div>
          </div>
          <p>Onde histórias bonitas encontram um cenário à altura.</p>
          <div className="footer__links">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social"
            >
              <Instagram size={19} aria-hidden="true" /> @celeirogarden{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__whatsapp"
            >
              <MessageCircle size={19} aria-hidden="true" /> (48) 99803-9885{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="container footer__bottom">
          <span>© {new Date().getFullYear()} Celeiro Garden</span>
          <span>Morro da Fumaça · SC</span>
          <a href="#inicio" aria-label="Voltar ao topo">
            Voltar ao topo ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
