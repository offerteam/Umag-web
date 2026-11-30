import { catalog, whatsappUrl } from '../data/catalog.js';

const icons = {
  BASE: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="4" width="22" height="17" rx="3"/><path d="M12 27h8m-4-6v6M9 10h14m-14 4h8"/><circle cx="23" cy="17" r="1" fill="currentColor"/></svg>',
  STANDART: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="5" width="24" height="16" rx="3"/><path d="M11 27h10m-5-6v6M9 10h14m-14 4h9"/><path d="M24 24h4v4h-4z"/></svg>',
  PRO: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="4" width="24" height="18" rx="3"/><path d="M11 27h10m-5-5v5M9 10h14m-14 4h9"/><path d="m22 18 2 2 4-5"/></svg>',
  ULTRA: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="4" width="22" height="17" rx="3"/><path d="M12 27h8m-4-6v6M9 10h14"/><circle cx="22" cy="25" r="3"/><path d="m24 27 3 3"/></svg>',
};

export function renderCatalog(root) {
  root.innerHTML = catalog.map((item, index) => `
    <article class="package-card ${item.featured ? 'featured' : ''}" style="--card-index:${index}">
      <div class="package-topline"><div class="package-icon">${icons[item.name]}</div>${item.featured ? '<span class="popular-badge"><i>✳</i> Тиімді таңдау</span>' : `<span class="package-number">0${index + 1}</span>`}</div>
      <div class="package-title-row"><h3>${item.name}</h3><span class="package-price"><strong>${item.price}</strong><small>₸</small></span></div>
      <p class="package-direction">${item.direction}</p>
      <div class="equipment-list">${item.equipment.map((piece) => `<span>${piece}</span>`).join('')}</div>
      <div class="package-includes"><p>ЖИЫНТЫҚҚА КІРЕДІ</p><ul>${item.includes.map((feature) => `<li><span>✓</span>${feature}</li>`).join('')}</ul></div>
      <a class="package-cta ${item.featured ? 'package-cta-featured' : ''}" href="${whatsappUrl(`Сәлеметсіз бе! ${item.name} жиынтығы бойынша кеңес алғым келеді.`)}" target="_blank" rel="noreferrer">${item.name} жиынтығына кеңес алу <span>↗</span></a>
    </article>
  `).join('');
}
