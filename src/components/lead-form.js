import { whatsappUrl } from '../data/catalog.js';

export function initLeadForm() {
  const form = document.querySelector('#lead-form');
  const success = document.querySelector('#lead-success');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const phone = String(data.get('phone')).trim();
    if (!name || !phone) return;

    const message = `Сәлеметсіз бе! Кеңес алуға өтінім қалдырғым келеді.\nАты: ${name}\nТелефон: ${phone}`;
    const url = whatsappUrl(message);
    success.innerHTML = `<span>✓</span><strong>Рақмет! Өтініміңіз дайын.</strong><small>WhatsApp-қа өтіп, маманымызға хабарлама жіберіңіз.</small><a class="lead-whatsapp-link" href="${url}">WhatsApp-та жалғастыру ↗</a>`;
    success.hidden = false;
    form.classList.add('submitted');
    window.setTimeout(() => window.location.assign(url), 1200);
  });
}
