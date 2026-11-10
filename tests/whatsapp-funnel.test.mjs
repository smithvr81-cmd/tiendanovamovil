import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
function tracker({ consent = 'accepted', label = '' } = {}) {
  const calls = [], events = {}, attrs = {};
  const window = { location: { search: '', href: 'https://store.test/a16?private=secret', origin: 'https://store.test', pathname: '/a16' }, gtag: (...args) => calls.push(args), addEventListener: (n, f) => events[n] = f, removeEventListener() {} };
  const context = { window, document: { referrer: '', getElementById: () => null, querySelector: () => ({ setAttribute: (k,v) => attrs[k]=v }) }, localStorage: { getItem: key => key === 'tnm_analytics_consent' ? consent : null, setItem() {} }, URLSearchParams, process: { env: { NEXT_PUBLIC_GOOGLE_ADS_HANDOFF_LABEL: label } }, useEffect: fn => fn() };
  vm.createContext(context);vm.runInContext(read('components/MarketingTracker.jsx').replace(/import .*?;\n/g,'').replace('export default function MarketingTracker','function MarketingTracker') + '\nMarketingTracker();', context);
  return { calls, window, events, send: (type, detail) => events[type]({detail}) };
}
test('initial CTA never counts as a lead or WhatsApp handoff', () => {
  const t = tracker();t.window.gtag('event', 'whatsapp_cta_click', {event_label:'A16'});
  assert.equal(t.calls.filter(c=>['conversion','generate_lead','whatsapp_handoff','contact'].includes(c[1])).length, 0);
});
test('saved form and WhatsApp navigation stay distinct; fallback click does not double count', () => {
  const t = tracker();t.send('tnm-lead-saved',{lead_id:'one'});
  t.send('tnm-whatsapp-handoff',{lead_id:'one',link_url:'https://wa.me/51935748390?text=Secret',handoff_method:'same_tab'});
  t.send('tnm-whatsapp-handoff',{lead_id:'one',handoff_method:'manual_link'});
  assert.equal(t.calls.filter(c=>c[1]==='conversion').length,1);
  assert.equal(t.calls.filter(c=>c[1]==='generate_lead').length,1);
  const handoffs=t.calls.filter(c=>c[1]==='whatsapp_handoff');assert.equal(handoffs.length,1);
  assert.equal(handoffs[0][2].lead_id,'one');assert.equal(handoffs[0][2].page_location,'https://store.test/a16');assert.ok(!JSON.stringify(handoffs).includes('Secret'));
});
test('optional secondary Ads label is distinct and uses its own transaction ID', () => {
  const t=tracker({label:'verified-secondary'});t.send('tnm-whatsapp-handoff',{lead_id:'one'});
  const c=t.calls.find(c=>c[1]==='conversion');assert.equal(c[2].send_to,'AW-18345503163/verified-secondary');assert.equal(c[2].transaction_id,'wa-one');assert.equal(c[2].value,0);
  const same=tracker({label:'KUGKCN7NrN4cELvT6KtE'});same.send('tnm-whatsapp-handoff',{lead_id:'one'});assert.equal(same.calls.filter(c=>c[1]==='conversion').length,0);
});
test('denied consent, synthetic test and missing lead never emit handoff measurement', () => {
  for(const [config, detail] of [[{consent:'rejected'},{lead_id:'one'}],[{}, {lead_id:'one',test_mode:true}],[{},{}]]) {
    const t=tracker(config);t.send('tnm-whatsapp-handoff',detail);assert.equal(t.calls.filter(c=>c[1]==='whatsapp_handoff'||c[1]==='conversion').length,0);
  }
});
test('handoff navigates only to the exact store destination and emits no message text', () => {
  const events=[], navigations=[];
  const context={URL,CustomEvent:class{constructor(type,init){this.type=type;this.detail=init.detail;}},window:{dispatchEvent:e=>events.push(e),location:{assign:url=>navigations.push(url)}}};
  vm.createContext(context);vm.runInContext(read('lib/whatsappHandoff.mjs').replaceAll('export ','')+'\nglobalThis.handoff=whatsappHandoff;',context);
  for(const url of ['https://wa.me.evil.test/51935748390','https://wa.me/51999999999','http://wa.me/51935748390']) assert.equal(context.handoff(url,{lead_id:'one'}),false);
  assert.equal(events.length,0);assert.equal(navigations.length,0);
  assert.equal(context.handoff('https://wa.me/51935748390?text=Secret',{lead_id:'one'}),true);
  assert.equal(navigations.length,1);assert.ok(!JSON.stringify(events).includes('Secret'));assert.equal(events[0].detail.handoff_method,'same_tab');
});
test('three core fields stay visible with product and budget in optional details', () => {
  const source=read('components/WhatsAppLeadGate.jsx');const visible=source.slice(source.indexOf('<form'),source.indexOf('<details>'));
  for(const name of ['name','phone','city']) assert.match(visible,new RegExp('name="'+name+'"'));
  assert.ok(!visible.includes('name="budget"'));assert.match(source,/defaultValue=\{suggestedInterest.*Quiero una recomendación/);
});
