import { deals } from './deals.js';
import { comparisonCounts, createDealCard } from './cards.js';
import { discountPercent, filterDeals } from './filters.js';

const searchInput = document.querySelector('#search');
const categoryInput = document.querySelector('#category');
const storeInput = document.querySelector('#store');
const minimumInput = document.querySelector('#minimum');
const sortInput = document.querySelector('#sort');
const grid = document.querySelector('#deal-grid');
const countLine = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const resetButton = document.querySelector('#reset');

function fillOptions(input, values) {
  for (const value of values) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    input.append(option);
  }
}

fillOptions(categoryInput, [...new Set(deals.map((deal) => deal.category))].sort());
fillOptions(storeInput, [...new Set(deals.map((deal) => deal.store))].sort());

const query = new URLSearchParams(location.search);
searchInput.value = query.get('q') || '';
categoryInput.value = query.get('category') || '';
storeInput.value = query.get('store') || '';
minimumInput.value = query.get('minimum') || '0';

function render() {
  const filters = {
    query: searchInput.value,
    category: categoryInput.value,
    store: storeInput.value,
    minimum: minimumInput.value,
    sort: sortInput.value
  };
  const visible = filterDeals(deals, filters);
  const counts = comparisonCounts(deals);
  grid.innerHTML = visible.map((deal, index) => createDealCard(deal, index, counts[deal.productKey])).join('');
  countLine.innerHTML = `<strong>${visible.length}</strong> of ${deals.length} price notes <span>·</span> ${visible.length ? `${Math.max(...visible.map(discountPercent))}% largest listed cut` : 'adjust your search'}`;
  emptyState.hidden = visible.length > 0;
}

for (const control of [searchInput, categoryInput, storeInput, minimumInput, sortInput]) control.addEventListener('input', render);
for (const control of [categoryInput, storeInput, minimumInput, sortInput]) control.addEventListener('change', render);
resetButton.addEventListener('click', () => {
  searchInput.value = '';
  categoryInput.value = '';
  storeInput.value = '';
  minimumInput.value = '0';
  sortInput.value = 'signal';
  render();
});

render();
