import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";

// Por debajo de este ancho no hay animación de volteo: foto arriba y tarjetas debajo.
const STATIC_QUERY = "(max-width: 1100px)";

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

function EventCopy({ card }) {
  const external = String(card.registerHref || "").startsWith("http");
  return (
    <div className="lp-flip-copy">
      <h3>{card.title}</h3>
      <p className="lp-event-meta">
        {card.date}
        {card.place ? <> <span>|</span> {card.place}</> : null}
      </p>
      <a className="lp-event-more" href={card.moreHref || "#contacto"}>
        Más info
      </a>
      <a
        className="lp-event-register"
        href={card.registerHref || "#contacto"}
        style={{
          ...(card.buttonBg ? { "--event-btn-bg": card.buttonBg } : {}),
          ...(card.buttonText ? { "--event-btn-text": card.buttonText } : {}),
        }}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {card.ctaLabel || "Revisar"}
      </a>
    </div>
  );
}

export function ScrollSplitEvents({ imageSrc, cards }) {
  const ref = useRef(null);
  const isStatic = useMediaQuery(STATIC_QUERY);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.12, 0.42, 0.55], [0, 0, -48, -48]);
  const rightX = useTransform(scrollYProgress, [0, 0.12, 0.42, 0.55], [0, 0, 48, 48]);
  const scale = useTransform(scrollYProgress, [0, 0.12, 0.42], [1, 1, 0.92]);
  const rotateY = useTransform(scrollYProgress, [0.55, 0.86], [0, 180]);
  const rotateZLeft = useTransform(scrollYProgress, [0.55, 0.86], [0, 5]);
  const rotateZRight = useTransform(scrollYProgress, [0.55, 0.86], [0, -5]);

  const radius = useTransform(scrollYProgress, [0.12, 0.42], ["0px", "24px"]);
  const shadowOpacity = useTransform(scrollYProgress, [0.12, 0.42], [0, 0.28]);
  const boxShadow = useMotionTemplate`0 18px 40px rgba(0, 0, 0, ${shadowOpacity})`;

  const lead = cards.slice(0, 3);

  if (isStatic) {
    return (
      <section className="lp-events lp-events--static" id="eventos" ref={ref}>
        <h2 className="lp-events-title">Eventos</h2>
        <img src={imageSrc} alt="Equipo de FIF con niños en un evento" className="lp-events-photo" loading="lazy" decoding="async" />
        <div className="lp-events-list">
          {lead.map((card) => (
            <article key={card.title} className="lp-event-card" style={{ backgroundColor: card.bgColor, color: card.textColor }}>
              <EventCopy card={card} />
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="lp-events" id="eventos" ref={ref}>
      <div className="lp-events-pin">
        <h2 className="lp-events-title">Eventos</h2>
        <motion.div className="lp-split" style={{ scale, transformStyle: "preserve-3d" }}>
          {lead.map((card, index) => (
            <motion.article
              key={card.title}
              className="lp-flip"
              style={{
                x: index === 0 ? leftX : index === 2 ? rightX : 0,
                rotateY,
                rotateZ: index === 0 ? rotateZLeft : index === 2 ? rotateZRight : 0,
                zIndex: index,
                transformStyle: "preserve-3d",
              }}
            >
              <motion.div
                className="lp-flip-face lp-flip-front"
                style={{
                  borderRadius: radius,
                  boxShadow,
                }}
              >
                <img src={imageSrc} alt="" className="lp-split-slice" loading="lazy" decoding="async" />
              </motion.div>
              <motion.div
                className="lp-flip-face lp-flip-back"
                style={{
                  backgroundColor: card.bgColor,
                  color: card.textColor,
                  borderRadius: radius,
                  boxShadow,
                }}
              >
                <EventCopy card={card} />
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
