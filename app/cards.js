import { discountPercent, savedAmount } from './filters.js';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
const dollars = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

function signalLabel(deal) {
  if (deal.signal === 'new-low') return ['NEW LOW', 'signal-low'];
  if (deal.signal === 'listed-cut') return ['LISTED CUT', 'signal-cut'];
  if (deal.signal === 'routine') return ['ROUTINE PROMO', 'signal-routine'];
  return ['REFERENCE CAUTION', 'signal-caution'];
}

function productMonogram(deal) {
  const words = deal.name.replace(/[^a-z0-9 ]/gi, ' ').trim().split(/\s+/).filter(Boolean);
  return `${words[0]?.[0] ?? 'G'}${words[1]?.[0] ?? 'F'}`.toUpperCase();
}

export function createDealCard(deal, position, comparisonCount) {
  const percent = discountPercent(deal);
  const savings = dollars(savedAmount(deal));
  const [label, signalClass] = signalLabel(deal);
  const checked = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Shanghai'
  }).format(new Date(deal.checked));
  const compared = comparisonCount > 1
    ? `<span class="compare-note">${comparisonCount} listings</span>`
    : '';

  return `<article class="deal-card" style="--card-index:${position}">
    <div class="card-topline"><span class="category-label"><span class="category-mark">${escapeHtml(productMonogram(deal))}</span>${escapeHtml(deal.category)}</span><span class="signal ${signalClass}">${label}</span></div>
    <h3>${escapeHtml(deal.name)}</h3>
    <p class="variant">${escapeHtml(deal.variant)} ${compared}</p>
    <div class="price-line"><strong>${dollars(deal.price)}</strong><span class="was-label">was <s>${dollars(deal.was)}</s></span><span class="discount-pill">−${percent}%</span></div>
    <p class="saving-line">${savings} below the listed reference</p>
    <p class="signal-evidence">${escapeHtml(deal.evidence)}</p>
    <div class="card-footer"><div class="source-note"><span class="store-name">${escapeHtml(deal.store)}</span><span>Checked ${checked} CST</span><a href="${escapeHtml(deal.sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(deal.source)}</a></div><a class="shop-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} <span aria-hidden="true">↗</span></a></div>
  </article>`;
}

export function comparisonCounts(deals) {
  return deals.reduce((counts, deal) => {
    counts[deal.productKey] = (counts[deal.productKey] || 0) + 1;
    return counts;
  }, {});
}
