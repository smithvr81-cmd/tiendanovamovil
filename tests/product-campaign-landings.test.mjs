import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
for (const [slug, name] of [
  ['samsung-a17-4g-256gb', 'Samsung Galaxy A17 4G 256GB'],
  ['zte-nubia-focus-2-256gb', 'ZTE Nubia Focus 2 256GB']
]) {
  test(`${slug} selects the advertised model without inventing price or stock`, () => {
    const page = read(`app/${slug}/page.js`);
    assert.ok(page.includes(`name: '${name}'`));
    assert.ok(page.includes(`canonical: '/${slug}'`));
    assert.match(page, /priceVerified: false/);
    assert.doesNotMatch(page, /8GB|garantía de (?:1|un) año|S\/\s*\d/i);
    assert.doesNotMatch(page, /price:|stock:|[Ss]tock disponible/);
    assert.match(page, /<ProductCampaignLanding product=\{product\}/);
  });
}
test('campaign landing reuses capture and consent, current contact and clear manual send', () => {
  const page = read('components/ProductCampaignLanding.jsx');
  assert.match(page, /<ProvinceQuote products=\{\[product\]\}/);
  assert.match(page, /<AnalyticsConsent\s*\/>/);
  assert.match(page, /935 748 390/);
  assert.doesNotMatch(page, /953.?587.?927/);
  assert.match(page, /Precio y stock por confirmar/);
  assert.match(page, /Abrir el chat no envía el mensaje automáticamente/);
  assert.ok(page.indexOf('id="cotizar"') < page.indexOf('Así coordinamos tu compra'));
  assert.match(page, /href="\/privacidad"/);
  assert.match(page, /href="\/reclamaciones"/);
  assert.doesNotMatch(page, /garantía de (?:1|un) año|S\/\s*\d/i);
  assert.doesNotMatch(page, /https:\/\/wa\.me|fetch\(/);
});
