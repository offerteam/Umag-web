import './styles.css';
import umagLogo from './assets/umag-logo.ico';
import umagPosHero from './assets/umag-pos-hero.jpg';
import { renderCatalog } from './components/catalog.js';
import { initCalculator } from './components/calculator.js';
import { initAssistant } from './components/assistant.js';
import { initLeadForm } from './components/lead-form.js';

renderCatalog(document.querySelector('#package-grid'));
initCalculator();
initAssistant();
initLeadForm();

document.querySelectorAll('.brand-logo').forEach((logo) => {
  logo.src = umagLogo;
});
document.querySelector('.hero-photo').src = umagPosHero;
document.querySelector('#site-favicon').href = umagLogo;

const header = document.querySelector('.site-header');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
