import Link from 'next/link';
import ProvinceQuote from '../../components/ProvinceQuote';
import AnalyticsConsent from '../../components/AnalyticsConsent';
import styles from '../ofertas-provincia/provincia.module.css';

const offer = {
  id: 'honor-magic8-lite-256-negro',
  name: 'HONOR Magic8 Lite 5G Dual SIM, 256 GB negro',
  price: 1400,
  priceVerified: true,
  shippingIncludedVia: 'Shalom'
};
const products = [offer];
const total = 'S/' + new Intl.NumberFormat('en-US').format(offer.price);

export const metadata = {
  title: 'HONOR Magic8 Lite 256 GB negro | Tienda Nova Móvil',
  description: `HONOR Magic8 Lite 5G Dual SIM, 256 GB negro por ${total}, con envío incluido solo por Shalom a Lima y provincias.`,
  alternates: { canonical: '/honor-magic8-lite' }
};

export default function HonorMagic8LitePage() {
  return <div className={styles.page}>
    <a className={styles.skip} href="#cotizar">Ir a la cotización</a>
    <header className={styles.header}>
      <Link href="/">Tienda Nova Móvil</Link>
      <a href="#cotizar">Cotizar</a>
    </header>
    <main>
      <section className={styles.hero} style={{paddingBottom:'24px'}}>
        <span className={styles.kicker}>Oferta por esta ocasión · 5G · Dual SIM</span>
        <h1 style={{fontSize:'clamp(32px,7vw,60px)',margin:'12px 0'}}>HONOR Magic8 Lite 256 GB negro</h1>
        <p style={{fontSize:'1.4rem',margin:'0 0 20px'}}><strong>{total}</strong> con envío incluido <strong>solo por Shalom</strong> a Lima y provincias.</p>
        <a className={styles.primary} href="#cotizar">Consultar stock por WhatsApp</a>
      </section>
      <section id="cotizar" className={styles.quote} aria-labelledby="quote-title">
        <h2 id="quote-title">Cotiza el HONOR Magic8 Lite de 256 GB</h2>
        <p>Indica tu distrito o ciudad. Antes de pagar, confirma con nosotros el stock, la agencia Shalom y el plazo de entrega.</p>
        <ProvinceQuote products={products} />
      </section>
    </main>
    <footer className={styles.footer}>
      <nav><Link href="/">Tienda</Link><Link href="/envios">Envíos</Link><Link href="/garantia">Garantía</Link><Link href="/privacidad">Privacidad</Link></nav>
    </footer>
    <AnalyticsConsent />
  </div>;
}
