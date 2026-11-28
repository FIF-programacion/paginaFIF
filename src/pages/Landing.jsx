import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SiteFooter } from "../components/SiteFooter";
import { KineticText } from "../components/KineticText";
import { VelocityText } from "../components/VelocityText";
import { ScrollSplitEvents } from "../components/ScrollSplitEvents";
import { Testimonials } from "../components/Testimonials";
import { RequestFormModal } from "../components/RequestFormModal";
import { ORG, assistanceWhatsAppUrl } from "../data/org";
import { useSlowPageScroll } from "../hooks/useSlowPageScroll";
import "./Landing.css";

const SECTIONS = [
  { id: "inicio", title: "Inicio" },
  { id: "nosotros", title: "Nosotros" },
  { id: "proyectos", title: "Proyectos" },
  { id: "eventos", title: "Eventos" },
  { id: "testimonios", title: "Testimonios" },
  { id: "dona", title: "Dona ahora" },
  { id: "colaboradores", title: "Colaboradores" },
  { id: "multimedia", title: "Multimedia" },
  { id: "contacto", title: "Contacto" },
];

const ABOUT_BANDS = [
  {
    title: "Nosotros",
    text: "Somos una fundación comprometida con brindar oportunidades de aprendizaje, creatividad y desarrollo personal a niños y jóvenes. Creemos en el poder de la educación y el arte como herramientas para transformar vidas y construir comunidades más solidarias y conscientes.",
    image: "/images/nosotros-aula-nino.jpg",
    side: "left",
  },
  {
    title: "Misión",
    text: "Ser un espacio educativo innovador que nutre el potencial y el desarrollo integral de los niños, fomentando el amor por el aprendizaje, el pensamiento crítico y un carácter fuerte.",
    image: "/images/nosotros-ninas-clase.jpg",
    side: "right",
  },
  {
    title: "Enfoque",
    text: "Nuestro trabajo se enfoca en crear espacios donde cada participante pueda descubrir su potencial, fortalecer su confianza y compartir con otros sus talentos. Desde nuestros inicios, hemos buscado ser un punto de encuentro entre la enseñanza, la expresión y la colaboración. Cada actividad que realizamos nace del deseo de inspirar curiosidad, empatía y sentido de pertenencia. En nuestra fundación, aprender también significa disfrutar, explorar y crecer juntos.",
    image: "/images/nosotros-escritura.jpg",
    side: "left",
  },
  {
    title: "Visión",
    text: "Ser reconocida en Ecuador como la fundación líder en el desarrollo integral de la niñez, transformando la educación en una aventura de vida. Aspiramos a que cada niño de FIF se convierta en un agente de cambio, capaz de destacar en cualquier ámbito, con una capacidad crítica mejorada y una visión equilibrada y creativa del mundo.",
    image: "/images/nosotros-aprendizaje-digital.jpg",
    side: "right",
  },
];

const TEAM = [
  {
    name: "Gabi y Diego",
    image: "/images/Diego_Gaby.avif",
    // La pareja está a la derecha de la foto: se desplaza el recorte para que quede centrada en la tarjeta.
    photoPosition: "74% center",
  },
  {
    name: "Anabelle Chacón",
    image: "/images/Anabelle_Chacon.avif",
    photoPosition: "center 22%",
  },
  {
    name: "Alex Pico",
    image: "/images/Alex_Pico.avif",
    photoPosition: "center 12%",
  },
];

/** Fotos reales: nuevas + las que antes estaban en Nosotros y en campo. Sin ilustraciones ni piezas de IA. */
const PROJECT_IMAGES = [
  "/images/nosotros-aula-nino.jpg",
  "/images/nosotros-ninas-clase.jpg",
  "/images/nosotros-escritura.jpg",
  "/images/nosotros-aprendizaje-digital.jpg",
  "/images/proyecto-grupo-olimpiada.jpg",
  "/images/eventos-equipo-ninos.jpg",
  "/images/Image1.jpg",
  "/images/Image2.jpg",
  "/images/Image3.jpg",
  "/images/Image4.jpg",
  "/images/proyectos-profes.jpg",
];

const EVENTS = [
  {
    title: "Clases y atención",
    date: "Sábados 7:30 am – 1:00 pm",
    place: "Fundación Integral de Familias",
    date: "Martes y jueves 3:00 pm – 5:00 pm",
    place: "Sábados 8:30 am – 12:30 pm",
    bgColor: "#5b9cf5",
    textColor: "#ffffff",
    buttonBg: "#F08300",
    buttonText: "#ffffff",
    moreHref: "#contacto",
    registerHref: "#contacto",
    ctaLabel: "Ver horarios",
  },
  {
    title: "Conversa con los Profes",
    date: "Encuentros, invitados y podcasts",
    bgColor: "#9ee0c8",
    textColor: "#16362d",
    buttonBg: "#1e5bb8",
    buttonText: "#ffffff",
    moreHref: "#multimedia",
    registerHref: "#multimedia",
    ctaLabel: "Escuchar",
  },
  {
    title: "Concursos matemáticos",
    date: "Olimpiadas y competencias escolares",
    place: "Preparación y acompañamiento FIF",
    bgColor: "#F08300",
    textColor: "#ffffff",
    buttonBg: "#10233a",
    buttonText: "#ffffff",
    moreHref: "#contacto",
    registerHref: "/inscripciones",
    ctaLabel: "Inscribirme",
  },
];

const ALLIES = [
  { name: "USFQ PASEC", src: "/images/allies/pasec.png" },
  { name: "Manualidades Mil Travesuras", src: "/images/allies/mil-travesuras.png" },
  { name: "K-School", src: "/images/allies/k-school.png" },
  { name: "McGraw Hill ALEKS", src: "/images/allies/aleks.jpg" },
];

const HOURS = [
  { day: "Sábado", time: "7:30 am – 1:00 pm" },
  { day: "Martes", time: "3:00 pm – 5:00 pm" },
  { day: "Jueves", time: "3:00 pm – 5:00 pm" },
  { day: "Sábado", time: "8:30 am – 12:30 pm" },
];

function clamp(value) {
  return Math.min(1, Math.max(0, value));
}

function usePinnedProgress(ref) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const travel = Math.max(1, el.offsetHeight - window.innerHeight);
      setProgress(clamp(-rect.top / travel));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);

  return progress;
}

function IconSocial({ name }) {
  const icons = {
    facebook: <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v8h4v-8h3.2L17 12h-4V9c0-.6.4-1 1-1Z" />,
    instagram: <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8 2H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3Zm-4 3.2A4.8 4.8 0 1 1 7.2 13 4.8 4.8 0 0 1 12 8.2Zm0 2A2.8 2.8 0 1 0 14.8 13 2.8 2.8 0 0 0 12 10.2ZM17.4 6.3a1.1 1.1 0 1 1-1.1 1.1 1.1 1.1 0 0 1 1.1-1.1Z" />,
    tiktok: <path d="M14.2 3h3.1c.3 2.4 1.6 4.2 4.2 4.5v3.1c-1.4 0-2.7-.4-4.1-1.2v6.8A6.7 6.7 0 1 1 9.2 9.6v3.3a3.5 3.5 0 1 0 2.5 3.3V3Z" />,
    youtube: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />,
    linkedin: <path d="M6.5 9H3.6v12h2.9V9ZM5 3.4A1.7 1.7 0 1 0 5 6.8 1.7 1.7 0 0 0 5 3.4ZM20.4 9c-2.3 0-3.7 1.2-4.3 2.4V9h-2.9v12h2.9v-6.4c0-1.7.9-2.8 2.4-2.8s2.2.9 2.2 2.8V21H21V14c0-3-1.5-5-4.6-5Z" />,
    youtube: <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12Z" />,
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="lp-social-icon">
      {icons[name]}
    </svg>
  );
}

function PlatformIcon({ id }) {
  const line = { fill: "none", stroke: "#fff", strokeLinecap: "round", strokeLinejoin: "round" };
  const icons = {
    spotify: (
      <>
        <circle cx="12" cy="12" r="11" fill="#1DB954" />
        <path d="M6.5 9.3c3.8-1.1 7.9-.8 11 1.1" {...line} strokeWidth="1.9" />
        <path d="M7 12.6c3.2-.9 6.5-.6 9.2 1" {...line} strokeWidth="1.6" />
        <path d="M7.6 15.7c2.6-.7 5.2-.5 7.4.8" {...line} strokeWidth="1.4" />
      </>
    ),
    apple: (
      <>
        <rect x="1" y="1" width="22" height="22" rx="6" fill="#9933CC" />
        <path d="M7.6 15.4a6 6 0 1 1 8.8 0" {...line} strokeWidth="1.5" />
        <path d="M9.7 13.3a3 3 0 1 1 4.6 0" {...line} strokeWidth="1.5" />
        <circle cx="12" cy="11" r="1.5" fill="#fff" />
        <path d="M12 14v5" {...line} strokeWidth="2.2" />
      </>
    ),
    youtube: (
      <>
        <rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="#FF0000" />
        <path d="M10 8.8v6.4l5.4-3.2Z" fill="#fff" />
      </>
    ),
    amazon: (
      <>
        <rect x="1" y="1" width="22" height="22" rx="6" fill="#00A8E1" />
        <path d="M10 11.2V6.4l5-1.1v4.8" {...line} strokeWidth="1.4" />
        <circle cx="8.9" cy="11.3" r="1.3" fill="#fff" />
        <circle cx="13.9" cy="10.2" r="1.3" fill="#fff" />
        <path d="M5.8 15c3.9 2.6 8.5 2.6 12.4 0" {...line} strokeWidth="1.6" />
        <path d="M16.4 14.4l1.9.5-.4 1.9" {...line} strokeWidth="1.4" />
      </>
    ),
    pocketcasts: (
      <>
        <circle cx="12" cy="12" r="11" fill="#F43E37" />
        <path d="M12 5.6a6.4 6.4 0 1 0 6.4 6.4" {...line} strokeWidth="2" />
        <path d="M12 9a3 3 0 1 0 3 3" {...line} strokeWidth="2" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="lp-platform-icon">
      {icons[id]}
    </svg>
  );
}

function FadeIn({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Landing() {
  const heroRef = useRef(null);
  const [active, setActive] = useState("inicio");
  const [donateOpen, setDonateOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);
  const menuOverlayRef = useRef(null);
  const heroProgress = usePinnedProgress(heroRef);
  const scrollToId = useSlowPageScroll();
  const wa = assistanceWhatsAppUrl("Hola FIF, quiero conocer más sobre la fundación.");

  // El video se encoge durante todo el tramo fijado y luego sube junto con "Nosotros",
  // que entra desde abajo mientras se encoge (ver .lp-about-wrap en Landing.css).
  const shrink = clamp(heroProgress);
  const scale = 1 - shrink * 0.36;
  const copyOpacity = 1 - Math.min(1, heroProgress / 0.18);

  useEffect(() => {
    document.documentElement.classList.add("lp-html");
    const update = () => {
      const marker = window.innerHeight * 0.42;
      let current = SECTIONS[0].id;
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) current = section.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      document.documentElement.classList.remove("lp-html");
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const timer = window.setTimeout(() => {
      scrollToId(id);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [scrollToId]);

  const goTo = (id) => (event) => {
    event.preventDefault();
    scrollToId(id);
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    menuOverlayRef.current?.querySelector('[aria-current="true"]')?.focus();
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="lp-page">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>

      <header className="lp-header">
        <Link to="/" className="lp-brand" aria-label="Fundación Integral de Familias, inicio" onClick={goTo("inicio")}>
          <img src="/images/LOGO_COLOR.png" alt="" />
        </Link>
        <div className="lp-header-actions">
          <Link to="/inscripciones" className="lp-chip">Inscripciones</Link>
          <a href="#dona" className="lp-chip" onClick={goTo("dona")}>Dona hoy</a>
          <button
            type="button"
            ref={menuToggleRef}
            className="lp-menu-toggle"
            aria-label="Abrir menú de secciones"
            aria-expanded={menuOpen}
            aria-controls="lp-menu-overlay"
            onClick={() => setMenuOpen(true)}
          >
            <span className="lp-menu-bars" aria-hidden="true" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="lp-menu-overlay"
          ref={menuOverlayRef}
          className="lp-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Secciones de la página"
          onClick={() => setMenuOpen(false)}
        >
          <button type="button" className="lp-menu-close" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)}>
            <span aria-hidden="true">×</span>
          </button>
          <ul className="lp-menu-list">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={`lp-menu-link ${active === section.id ? "is-active" : ""}`}
                  aria-current={active === section.id ? "true" : undefined}
                  onClick={(event) => {
                    goTo(section.id)(event);
                    setMenuOpen(false);
                  }}
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <nav className={`lp-nav${active === "inicio" ? " is-on-hero" : ""}`} aria-label="Secciones de la página">
        <p className="lp-nav-caption">Menú</p>
        <ul className="lp-nav-list">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`lp-nav-link ${active === section.id ? "is-active" : ""}`}
                aria-current={active === section.id ? "true" : undefined}
                onClick={goTo(section.id)}
              >
                <span className="lp-nav-name">{section.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="contenido">
        <section className="lp-hero" id="inicio" ref={heroRef}>
          <div className="lp-hero-sticky">
            <div
              className="lp-hero-frame"
              style={{
                transform: `translate(-50%, -50%) scale(${scale})`,
              }}
            >
              <video className="lp-hero-video" autoPlay muted loop playsInline poster="/videos/videoInicio-poster.jpg">
                <source src="/videos/videoInicio.mp4" type="video/mp4" />
              </video>
              <div className="lp-hero-copy" style={{ opacity: copyOpacity }}>
                <h1>
                  <span>Fundación</span>
                  <span>Integral</span>
                  <span>de Familias</span>
                </h1>
                <div className="lp-hero-actions">
                  <a href="#dona" className="lp-hero-cta" onClick={goTo("dona")}>Dona hoy</a>
                  <Link to="/inscripciones" className="lp-hero-cta lp-hero-cta-enroll">Inscripciones</Link>
                </div>
                <p className="lp-scroll-hint">Desliza</p>
              </div>
            </div>
          </div>
        </section>

        <div id="nosotros" className="lp-about-wrap">
          <section className="lp-about">
          {ABOUT_BANDS.map((item) => (
            <div className={`lp-about-band is-${item.side}`} key={item.title}>
              <article className="lp-about-block">
                <KineticText
                  text={item.title}
                  splitBy="words"
                  direction={item.side}
                  className="lp-about-title"
                  as="h2"
                />
                <motion.p
                  className="lp-about-copy"
                  initial={{
                    opacity: 0,
                    y: 22,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: false,
                    amount: 0.3,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {item.text}
                </motion.p>
              </article>
              <motion.figure
                className="lp-about-photo"
                initial={{
                  opacity: 0,
                  x: item.side === "left" ? 70 : -70,
                  scale: 0.96,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                viewport={{
                  once: false,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img src={item.image} alt="" loading="lazy" decoding="async" />
              </motion.figure>
            </div>
          ))}
        </section>
          
        <section className="lp-team">
          <FadeIn>
            <div className="lp-team-head">
              <p className="lp-kicker">Las personas detrás de FIF</p>
              <h2>Nuestro equipo</h2>
              <p>
                Nuestro equipo está formado por docentes, voluntarios y coordinadores
                que comparten la misma pasión: enseñar, acompañar y crear espacios
                donde los niños y jóvenes puedan crecer.
              </p>
            </div>
          </FadeIn>

          <div className="lp-team-grid">
            {TEAM.map((member, index) => (
              <motion.article
                className="lp-team-card"
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  style={member.photoPosition ? { objectPosition: member.photoPosition } : undefined}
                />

                <div className="lp-team-name">
                  <h3>{member.name}</h3>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
        <section className="lp-projects" id="proyectos">
          <div className="lp-projects-head">
            <h2>Nuestros proyectos</h2>
          </div>
          <div className="lp-fish">
            {[0, 1, 2].map((row) => (
              <div key={row} className={`lp-fish-row ${row % 2 ? "is-alt" : ""}`}>
                <div className="lp-fish-set">
                  {PROJECT_IMAGES.map((src) => (
                    <div className="lp-fish-cell" key={`${row}-a-${src}`}>
                      <img src={src} alt="" loading="lazy" decoding="async" />
                    </div>
                  ))}
                </div>
                <div className="lp-fish-set">
                  {PROJECT_IMAGES.map((src) => (
                    <div className="lp-fish-cell" key={`${row}-b-${src}`}>
                      <img src={src} alt="" loading="lazy" decoding="async" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <ScrollSplitEvents imageSrc="/images/eventos-equipo-ninos.jpg" cards={EVENTS} />

        <Testimonials />

        <section className="lp-velocity-section">
          <VelocityText text="DONA AHORA" />
        </section>

        <section className="lp-donate" id="dona">
          <FadeIn>
            <p className="lp-kicker">Dona ahora</p>
            <h2>Tu apoyo sostiene talleres, familias y aprendizaje.</h2>
            <div className="lp-donate-grid">
              <article className="lp-donate-card">
                <h3>Donación individual</h3>
                <p>Un aporte único o mensual para seguir formando mentes curiosas.</p>
                <button type="button" className="lp-hero-cta" onClick={() => setDonateOpen(true)}>Donar</button>
              </article>
              <article className="lp-donate-card">
                <h3>Organización</h3>
                <p>Paquetes para empresas y aliados que quieren impulsar un programa.</p>
                <Link to="/dona/paquetes" className="lp-hero-cta">Ver paquetes</Link>
              </article>
              <article className="lp-donate-card">
                <h3>Tienda solidaria</h3>
                <p>Lleva una camiseta FIF y apoya los talleres y becas de la fundación.</p>
                <Link to="/dona/camisetas" className="lp-hero-cta">Camisetas</Link>
              </article>
            </div>
          </FadeIn>
        </section>

        <section className="lp-allies" id="colaboradores">
          <FadeIn>
            <p className="lp-kicker">Colaboradores</p>
            <h2>Nuestros colaboradores</h2>
          </FadeIn>
          <div className="lp-ally-marquee">
            <div className="lp-ally-track">
              {/* Dos mitades idénticas para el bucle; cada una repite los logos 3 veces para cubrir pantallas anchas. */}
              {[0, 1].map((half) => (
                <div className="lp-ally-set" key={half} aria-hidden={half === 1 ? "true" : undefined}>
                  {[0, 1, 2].flatMap((copy) => ALLIES.map((ally) => (
                    <figure key={`${copy}-${ally.name}`} className="lp-ally" aria-hidden={copy > 0 ? "true" : undefined}>
                      <img src={ally.src} alt="" loading="lazy" decoding="async" />
                      <figcaption>{ally.name}</figcaption>
                    </figure>
                  )))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-plain lp-multimedia" id="multimedia">
          <FadeIn>
            <p className="lp-kicker">Multimedia</p>
            <h2>Conversa con los Profes</h2>
            <div className="lp-podcast-card">
              <div className="lp-podcast-player">
                <div className="lp-podcast-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/videoseries?list=${ORG.social.youtubeUploads}`}
                    title="Videos del canal de YouTube de la Fundación Integral de Familias"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <a className="lp-podcast-channel" href={ORG.social.youtube} target="_blank" rel="noreferrer">
                  <PlatformIcon id="youtube" />
                  Ver el canal en YouTube
                </a>
              </div>
              <div className="lp-podcast-platforms">
                <span>Escúchalo en</span>
                <ul>
                  {ORG.social.podcastPlatforms.map((platform) => (
                    <li key={platform.id}>
                      <a href={platform.url} target="_blank" rel="noreferrer">
                        <PlatformIcon id={platform.id} />
                        {platform.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </section>

        <section className="lp-plain" id="contacto">
          <FadeIn>
            <p className="lp-kicker">Contacto</p>
            <h2>Horarios y datos</h2>
            <div className="lp-contact">
              <article className="lp-contact-card">
                <h3>Datos</h3>
                <a href={`tel:${ORG.phone.replace(/\s/g, "")}`}>{ORG.phone}</a>
                <a href={`mailto:${ORG.email}`}>{ORG.email}</a>
                <a href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
                <p>{ORG.legalAddress}</p>
                <p>{ORG.ruc}</p>
              </article>
              <article className="lp-contact-card">
                <h3>Horarios</h3>
                <ul>
                  {HOURS.map((row) => (
                    <li key={row.day}>
                      <span>{row.day}</span>
                      <span>{row.time}</span>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="lp-contact-card">
                <h3>Redes</h3>
                <div className="lp-socials">
                  <a href={ORG.social.facebook} target="_blank" rel="noreferrer"><IconSocial name="facebook" /> Facebook</a>
                  <a href={ORG.social.tiktok} target="_blank" rel="noreferrer"><IconSocial name="tiktok" /> TikTok</a>
                  <a href={ORG.social.linkedin} target="_blank" rel="noreferrer"><IconSocial name="linkedin" /> LinkedIn</a>
                  <a href={ORG.social.instagram} target="_blank" rel="noreferrer"><IconSocial name="instagram" /> Instagram</a>
                  <a href={ORG.social.youtube} target="_blank" rel="noreferrer"><IconSocial name="youtube" /> YouTube</a>
                </div>
              </article>
            </div>
          </FadeIn>
        </section>
      </main>
      <SiteFooter />
      {donateOpen && <RequestFormModal onClose={() => setDonateOpen(false)} />}
    </div>
  );
}
