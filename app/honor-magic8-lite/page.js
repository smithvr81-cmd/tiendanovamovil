import Link from 'next/link';
import ProvinceQuote from '../../components/ProvinceQuote';
import AnalyticsConsent from '../../components/AnalyticsConsent';
import styles from '../ofertas-provincia/provincia.module.css';

export const metadata = {
  title: 'HONOR Magic8 Lite 512 GB | Cotiza en Tienda Nova Móvil',
  description: 'Cotiza el HONOR Magic8 Lite de 512 GB. Consulta precio, stock y entrega en Lima o provincias.',
  alternates: { canonical: '/honor-magic8-lite' }
};

const products = [{
  id: 'honor-magic8-lite-512',
  name: 'HONOR Magic8 Lite 512 GB',
  priceVerified: false
}];

export default function HonorMagic8LitePage() {
  return <div className={styles.page}>
    <a className={styles.skip} href="#cotizar">Ir a la cotización</a>
    <header className={styles.header}>
      <Link href="/">Tienda Nova Móvil</Link>
      <a href="#cotizar">Cotizar</a>
    </header>
    <main>
      <section className={styles.hero} style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'24px',paddingBottom:'24px'}}>
        <div style={{flex:'1 1 350px',minWidth:0}}>
          <span className={styles.kicker}>HONOR · 512 GB</span>
          <h1 style={{fontSize:'clamp(36px,7vw,64px)',margin:'12px 0'}}>HONOR Magic8 Lite</h1>
          <p style={{margin:'0 0 20px'}}>512 GB de almacenamiento, pantalla AMOLED de 6.79″ y batería de 8300 mAh (capacidad típica).</p>
          <a className={styles.primary} href="#cotizar">Cotizar este HONOR por WhatsApp</a>
          <div className={styles.benefits} style={{marginTop:'16px'}}>
            <span>Consulta precio y stock</span><span>Entrega en Lima y provincias</span>
          </div>
        </div>
        <figure style={{margin:0,flex:'0 1 320px',width:'100%',maxWidth:'100%'}}>
          <img src="https://i.ytimg.com/vi/lsrppVZ3p6A/hqdefault.jpg" alt="Vista previa del video del HONOR Magic8 Lite de Tienda Nova Móvil" width="480" height="360" style={{display:'block',width:'100%',height:'auto',borderRadius:'16px'}} decoding="async" />
        </figure>
      </section>
      <section id="cotizar" className={styles.quote} aria-labelledby="quote-title">
        <h2 id="quote-title">Cotiza el HONOR Magic8 Lite de 512 GB</h2>
        <p>Indícanos tu distrito si estás en Lima, o tu ciudad si estás en provincia. Confirmamos precio, stock, garantía y costo y plazo de envío antes del pago.</p>
        <ProvinceQuote products={products} />
      </section>
    </main>
    <footer className={styles.footer}>
      <nav><Link href="/">Tienda</Link><Link href="/envios">Envíos</Link><Link href="/garantia">Garantía</Link><Link href="/privacidad">Privacidad</Link></nav>
    </footer>
    <AnalyticsConsent />
  </div>;
}
