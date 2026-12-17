document.getElementById('year').textContent = new Date().getFullYear();

const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project-card')];
const companyGroups = [...document.querySelectorAll('.company-group')];
const status = document.getElementById('explorer-status');
const labels = {
  all: 'all 11 flagship systems',
  ajo: 'the AJO execution systems',
  identity: 'the identity system',
  xdm: 'the XDM contract system',
  consent: 'the consent propagation and suppression proof system',
  'case-studies': 'the 5 dated case-study flagships',
  cja: 'the CJA waterfall systems',
  healthcare: 'the Sagility healthcare case-study flagship'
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
      card.hidden = selected !== 'all' && !(card.dataset.category || '').split(' ').includes(selected);
    }
    for (const group of companyGroups) {
      group.hidden = ![...group.querySelectorAll('.project-card')].some((card) => !card.hidden);
    }
    status.textContent = `Showing ${labels[selected]}.`;
  });
}

// Respect reduced-motion: swap animated demo GIFs for static previews.
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (const img of document.querySelectorAll('img[data-static-preview]')) {
    img.src = img.dataset.staticPreview;
  }
}
