// A navigation attempt is observable; delivery of a WhatsApp message is not.
export function whatsappHandoff(url, details = {}) {
  const destination = new URL(url);
  if (destination.protocol !== 'https:' || destination.hostname !== 'wa.me' || destination.pathname !== '/51935748390') return false;
  window.dispatchEvent(new CustomEvent('tnm-whatsapp-handoff', {
    detail: { ...details, link_url: destination.origin + destination.pathname, handoff_method: details.handoff_method || 'same_tab' }
  }));
  // A same-tab navigation is not subject to delayed-popup blocking after saving.
  window.location.assign(destination.toString());
  return true;
}
