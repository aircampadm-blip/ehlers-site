// Shared WhatsApp component. Temporary Oficina de Clientes number for testing; replace before launch.
const ehlersContact = { whatsapp: '5519995942304', message: 'Olá! Gostaria de um auxílio jurídico.' };
const whatsappMessages = {
  'familia-e-sucessoes': 'Olá! Gostaria de atendimento na área de Família e Sucessões.',
  'direito-a-saude': 'Olá! Gostaria de atendimento na área de Direito à Saúde.',
  'direito-previdenciario': 'Olá! Gostaria de atendimento na área de Direito Previdenciário.',
  'direito-imobiliario': 'Olá! Gostaria de atendimento na área de Direito Imobiliário.',
  'consumidor-e-bancario': 'Olá! Gostaria de atendimento na área de Consumidor e Bancário.',
  'civil-e-contratual': 'Olá! Gostaria de atendimento na área de Direito Civil e Contratual.'
};
const whatsappPage = location.pathname.split('/').filter(Boolean)[0] || '';
const whatsappMessage = whatsappMessages[whatsappPage] || ehlersContact.message;
const whatsappReady = /^55[1-9]\d{9,10}$/.test(ehlersContact.whatsapp);
const whatsappUrl = whatsappReady ? `https://wa.me/${ehlersContact.whatsapp}?text=${encodeURIComponent(whatsappMessage)}` : '';
const whatsappPending = () => show('WhatsApp', 'O número oficial de WhatsApp da Ehlers Advocacia será confirmado antes da publicação definitiva.');
const formatWhatsApp = n => n.length === 13 ? `(${n.slice(2,4)}) ${n.slice(4,9)}-${n.slice(9)}` : `(${n.slice(2,4)}) ${n.slice(4,8)}-${n.slice(8)}`;
document.querySelectorAll('[data-whatsapp-number]').forEach(el => el.textContent = formatWhatsApp(ehlersContact.whatsapp));
document.querySelectorAll('a[data-whatsapp], a.button[href="#contato"]').forEach(link => {
  if (whatsappReady) { link.href = whatsappUrl; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
  else link.addEventListener('click', event => { event.preventDefault(); whatsappPending(); });
});
const whatsappStyle = document.createElement('style');
whatsappStyle.textContent = '.whatsapp-float{position:fixed;right:max(22px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));z-index:20;display:grid;place-items:center;width:62px;height:62px;border:0;border-radius:50%;background:#25D366;color:#fff;box-shadow:0 4px 16px #0004;cursor:pointer;transition:transform .2s,box-shadow .2s}.whatsapp-float:hover{transform:translateY(-2px);box-shadow:0 7px 20px #0005}.whatsapp-float svg{width:37px;height:37px;fill:currentColor}.whatsapp-float:focus-visible{outline:3px solid #C5A46D;outline-offset:4px}@media(max-width:640px){.whatsapp-float{width:56px;height:56px;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom))}.whatsapp-float svg{width:33px;height:33px}}@media(prefers-reduced-motion:reduce){.whatsapp-float{transition:none}}';
document.head.appendChild(whatsappStyle);
const whatsappButton = document.createElement(whatsappReady ? 'a' : 'button');
whatsappButton.className = 'whatsapp-float';
whatsappButton.setAttribute('aria-label', 'Fale conosco pelo WhatsApp');
whatsappButton.title = 'WhatsApp';
whatsappButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.55 14.9L2 22l5.22-1.37A9.98 9.98 0 1 0 12.04 2Zm0 18.26a8.25 8.25 0 0 1-4.2-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.29 8.29 0 1 1 6.97 3.85Zm4.55-6.2c-.25-.13-1.47-.73-1.7-.81-.23-.09-.39-.13-.56.12-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.1-.5.12-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.13.16 1.75 2.67 4.25 3.75.59.25 1.05.4 1.41.52.59.19 1.14.16 1.56.1.48-.08 1.47-.6 1.67-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.16-.48-.29Z"/></svg>';
if (whatsappReady) {
  whatsappButton.href = whatsappUrl;
  whatsappButton.target = '_blank'; whatsappButton.rel = 'noopener noreferrer';
} else {
  whatsappButton.type = 'button';
  whatsappButton.addEventListener('click', whatsappPending);
}
document.body.appendChild(whatsappButton);
