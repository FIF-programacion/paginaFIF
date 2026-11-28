import { useId } from "react";
import { assistanceWhatsAppUrl, ORG } from "../data/org";
import "./PaymentInfo.css";

const PAYMENT_IMAGE = "/images/datos-de-pago.jpeg";

/**
 * Datos para pagar por transferencia o depósito y botón para coordinar por WhatsApp.
 * Por ahora es la única forma de pago del sitio (donaciones, paquetes y camisetas).
 * Sin `message` no se muestra el botón (p. ej. en el checkout, que tiene su propio botón).
 * `compact` es la versión para modales: una columna, imagen más pequeña.
 */
export function PaymentInfo({ title = "Cómo pagar", message, buttonLabel = "Coordinar por WhatsApp", steps, compact = false }) {
  const titleId = useId();
  const Heading = compact ? "h4" : "h2";
  const list = steps || [
    "Transfiere o deposita a la cuenta de la imagen.",
    "Envía el comprobante por WhatsApp para confirmar tu aporte.",
  ];

  return (
    <section className={compact ? "pay-info pay-info--compact" : "pay-info"} aria-labelledby={titleId}>
      <a href={PAYMENT_IMAGE} target="_blank" rel="noreferrer" className="pay-info-image" title="Abrir imagen en tamaño completo">
        <img
          src={PAYMENT_IMAGE}
          width="1024"
          height="1280"
          loading="lazy"
          alt="Datos para pagos de la Fundación Integral de Familias: Banco Pichincha, cuenta de ahorros 2214139797, titular Diego Rodríguez, cédula 1717425977, correo fundacionintegralfif@gmail.com."
        />
      </a>
      <div className="pay-info-body">
        <Heading id={titleId}>{title}</Heading>
        <p>Por ahora los pagos se hacen por transferencia o depósito bancario y se coordinan por WhatsApp con el equipo de FIF.</p>
        <ol>
          {list.map((step) => <li key={step}>{step}</li>)}
        </ol>
        {message && (
          <a className="pay-info-whatsapp" href={assistanceWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">
              <path
                fill="currentColor"
                d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"
              />
            </svg>
            {buttonLabel}
          </a>
        )}
        {!compact && <p className="pay-info-contact">WhatsApp {ORG.phone} · {ORG.email}</p>}
      </div>
    </section>
  );
}
