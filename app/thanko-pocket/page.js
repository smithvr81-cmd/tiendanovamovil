import Link from 'next/link';
import ProvinceQuote from '../../components/ProvinceQuote';
import AnalyticsConsent from '../../components/AnalyticsConsent';
import styles from '../ofertas-provincia/provincia.module.css';

export const metadata = {
  title: 'THANKO Neck Cooler Pocket 2025 | Tienda Nova Móvil',
  description: 'Cotiza el THANKO Neck Cooler Pocket 2025. Consulta disponibilidad y envío a tu ciudad por WhatsApp.',
  alternates: { canonical: '/thanko-pocket' }
};

const products = [{
  id: 'thanko-pocket',
  name: 'THANKO Neck Cooler Pocket 2025',
  priceVerified: false
}];

export default function ThankoPocketPage() {
  return <div className={styles.page}>
    <header className={styles.header}>
      <Link href="/">Tienda Nova Móvil</Link>
      <a href="#cotizar">Cotizar</a>
    </header>
    <main>
      <section className={styles.hero}>
        <h1>THANKO Neck Cooler Pocket 2025</h1>
        <p>Su placa de enfriamiento refresca el cuello por contacto. Consulta disponibilidad, precio y envío a tu ciudad.</p>
        <a className={styles.primary} href="#cotizar">Consultar por WhatsApp</a>
      </section>
      <section id="cotizar" className={styles.quote}>
        <h2>Cotiza el THANKO Pocket</h2>
        <ProvinceQuote products={products} accessory />
      </section>
    </main>
    <footer className={styles.footer}>
      <nav><Link href="/">Tienda</Link><Link href="/envios">Envíos</Link><Link href="/privacidad">Privacidad</Link></nav>
    </footer>
    <AnalyticsConsent/>
  </div>;
}
