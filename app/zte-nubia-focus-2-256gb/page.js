import ProductCampaignLanding from '../../components/ProductCampaignLanding';

export const metadata = {
  title: 'ZTE Nubia Focus 2 256GB | Cotizar',
  description: 'Cotiza el ZTE Nubia Focus 2 de 256GB en Tienda Móvil. Confirma precio, disponibilidad y envío por Shalom a tu ciudad.',
  alternates: { canonical: '/zte-nubia-focus-2-256gb' }
};

// Campaign identity only: these models are not in the verified-price catalog.
// Confirm the available variant, RAM, price and stock with the advisor.
const product = {
  id: 'zte-nubia-focus-2-256gb',
  name: 'ZTE Nubia Focus 2 256GB',
  priceVerified: false
};

export default function ZteNubiaFocus2Offer() {
  return <ProductCampaignLanding product={product} brand="ZTE" model="ZTE Nubia Focus 2" memory="256GB"/>;
}
