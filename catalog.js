const slides = [...document.querySelectorAll('.hero-visual figure')];
const controls = document.querySelector('.controls');
let current = 0;

function showProduct(step) {
  slides[current].hidden = true;
  current = (current + step + slides.length) % slides.length;
  slides[current].hidden = false;
}
controls.firstElementChild.addEventListener('click', () => showProduct(-1));
controls.lastElementChild.addEventListener('click', () => showProduct(1));
controls.hidden = false;

const search = document.querySelector('.search input');
const results = document.querySelector('.results');
const products = [...document.querySelectorAll('.product')];
const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '');
const catalog = products.map(product => ({
  product,
  // Keep each brand separate so adjacent names cannot form a false match.
  keywords: [
    ...Array.from(product.querySelectorAll('h3, span, .description'), node => node.textContent),
    product.dataset.terms || '',
    ...Array.from(product.querySelectorAll('.photo img'), image => image.alt)
  ].map(normalize).join(' ')
}));

const wirePhoto = document.querySelector('.photo.wire');
const wireBrands = document.getElementById('wire-brands');
const rheinDetail = document.getElementById('rhein-detail');

function filterProducts() {
  const words = search.value.split(/\s+/).map(normalize).filter(Boolean);
  // Show the selected wire brand at full size, and both packs when browsing.
  const wireBrand = words.find(word => word === 'rhein' || word === 'polycab');
  wirePhoto.dataset.brand = wireBrand || '';
  rheinDetail.hidden = wireBrand !== 'rhein';
  wireBrands.hidden = !rheinDetail.hidden;
  let matches = 0;
  for (const { product, keywords } of catalog) {
    product.hidden = !words.every(word => keywords.includes(word));
    if (!product.hidden) matches++;
  }
  results.textContent = words.length === 0 ? '' : matches === 0
    ? 'No matching categories. Try another brand or call us to ask about a product.'
    : matches === 1 ? '1 matching category' : matches + ' matching categories';
}
search.addEventListener('input', filterProducts);
search.parentElement.hidden = false;
document.querySelectorAll('.logos-row a').forEach(link => {
  link.addEventListener('click', () => {
    search.value = link.querySelector('img').alt;
    filterProducts();
  });
});
document.querySelectorAll('nav a[href="#products"], .actions a[href="#products"]').forEach(link => {
  link.addEventListener('click', () => {
    search.value = '';
    filterProducts();
  });
});
