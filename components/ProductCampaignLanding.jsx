import Image from 'next/image';
import ProvinceQuote from './ProvinceQuote';
import AnalyticsConsent from './AnalyticsConsent';
import styles from '../app/ofertas-provincia/provincia.module.css';

// Keep campaign pages on the same capture, consent and WhatsApp flow as A16.
// Only the campaign model/storage identity is shown; other specifications, price and stock need confirmation.
export default function ProductCampaignLanding({ product, brand, model, memory }) {
  return <div className={styles.page}>
    <a className={styles.skip} href="#cotizar">Ir a la consulta</a>
    <header className={styles.header}>
      <a href="/" aria-label="Volver a Tienda Móvil"><Image src="/logo-tiendanovamovil.png" alt="" width={44} height={44} unoptimized /> <strong>Tienda Móvil</strong></a>
      <a href="#cotizar">Cotizar este equipo</a>
    </header>
    <main>
      <section className={styles.hero}>
        <span className={styles.kicker}>{brand} · ATENCIÓN PARA PROVINCIAS</span>
        <h1>{model}<br/><em>{memory}</em></h1>
        <p>Consulta por este equipo y coordina el envío a tu ciudad. Antes de comprar, te confirmamos precio final, disponibilidad, versión y condiciones de entrega por WhatsApp.</p>
        <a className={styles.primary} href="#cotizar">Cotizar este equipo</a>
        <div className={styles.benefits}><span>✓ Atención por WhatsApp</span><span>✓ Condiciones antes del pago</span><span>✓ Envío por Shalom a coordinar</span></div>
      </section>
      <section id="cotizar" className={styles.quote}>
        <span className={styles.kicker}>CONSULTA POR EL EQUIPO DEL ANUNCIO</span>
        <h2>Cotiza tu {model}</h2>
        <p>El {product.name} ya está seleccionado. Completa tu nombre, celular y ciudad para guardar la consulta y continuar por WhatsApp.</p>
        <p>Precio y stock por confirmar. El costo y plazo de envío se cotizan según tu destino antes de cualquier pago.</p>
        <ProvinceQuote products={[product]}/>
      </section>
      <section className={styles.section}>
        <h2>Así coordinamos tu compra</h2>
        <div className={styles.steps}>
          <article><b>01</b><h3>Guarda tu consulta</h3><p>Indica tu ciudad y el equipo que buscas. La consulta no reserva stock ni confirma una venta.</p></article>
          <article><b>02</b><h3>Envía el mensaje en WhatsApp</h3><p>Después de guardar, pulsa Enviar en WhatsApp para hablar con el asesor. Abrir el chat no envía el mensaje automáticamente.</p></article>
          <article><b>03</b><h3>Confirma antes de pagar</h3><p>Revisamos precio, disponibilidad, versión, colores, garantía y cobertura, costo y plazo de envío por Shalom.</p></article>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Antes de comprar</h2>
        <details><summary>¿Cuál es el precio final?</summary><p>Consulta el precio vigente y la disponibilidad con el asesor. El envío se cotiza según destino antes del pago.</p></details>
        <details><summary>¿Qué incluye la garantía?</summary><p>Confirma el plazo, cobertura, responsable y procedimiento de garantía del equipo antes de comprar. <a href="/garantia">Ver información de garantía.</a></p></details>
        <details><summary>¿Cómo coordinamos el envío?</summary><p>El asesor confirma cobertura, modalidad, costo y plazo por Shalom para tu destino. <a href="/envios">Ver información de envíos.</a></p></details>
      </section>
    </main>
    <footer className={styles.footer}>
      <strong>{product.name} en Tienda Móvil.</strong>
      <p>WhatsApp: +51 935 748 390</p>
      <nav><a href="/">Tienda</a><a href="/envios">Envíos</a><a href="/garantia">Garantía</a><a href="/privacidad">Privacidad</a><a href="/terminos">Términos</a><a href="/reclamaciones">Reclamaciones y quejas</a></nav>
    </footer>
    <AnalyticsConsent/>
  </div>;
}
