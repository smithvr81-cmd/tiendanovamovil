import ProductCampaignLanding from '../../components/ProductCampaignLanding';

export const metadata = {
  title: 'Samsung Galaxy A17 4G 256GB | Cotizar',
  description: 'Cotiza el Samsung Galaxy A17 4G de 256GB en Tienda Móvil. Confirma precio, disponibilidad y envío por Shalom a tu ciudad.',
  alternates: { canonical: '/samsung-a17-4g-256gb' }
};

// Campaign identity only: these models are not in the verified-price catalog.
// Confirm the available variant, RAM, price and stock with the advisor.
const product = {
  id: 'samsung-a17-4g-256gb',
  name: 'Samsung Galaxy A17 4G 256GB',
  priceVerified: false
};

export default function SamsungA17Offer() {
  return <ProductCampaignLanding product={product} brand="SAMSUNG" model="Samsung Galaxy A17 4G" memory="256GB"/>;
}
