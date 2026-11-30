export function initCalculator() {
  const slider = document.querySelector('#receipt-range');
  const output = document.querySelector('#receipt-value');
  const hours = document.querySelector('#saved-hours');
  const income = document.querySelector('#extra-income');
  const formatAmount = (amount) => String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  const update = () => {
    const receipts = Number(slider.value);
    output.value = receipts;
    output.textContent = receipts;
    hours.textContent = Math.round(receipts * 0.3);
    income.textContent = `+${formatAmount(Math.round(receipts * 560))}`;
    const progress = ((receipts - Number(slider.min)) / (Number(slider.max) - Number(slider.min))) * 100;
    slider.style.setProperty('--range-progress', `${progress}%`);
  };

  slider.addEventListener('input', update);
  update();
}
