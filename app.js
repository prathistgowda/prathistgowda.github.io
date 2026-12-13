document.getElementById('year').textContent = new Date().getFullYear();

const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project-card')];
const status = document.getElementById('explorer-status');
const labels = {
  all: 'all 3 flagship systems',
  ajo: 'the AJO execution system',
  identity: 'the identity system',
  xdm: 'the XDM contract system'
};

for (const button of filters) {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    for (const item of filters) {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    }
    for (const card of cards) {
      card.hidden = selected !== 'all' && card.dataset.category !== selected;
    }
    status.textContent = `Showing ${labels[selected]}.`;
  });
}
