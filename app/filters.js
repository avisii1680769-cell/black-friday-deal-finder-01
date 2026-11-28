export function discountPercent(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function filterDeals(deals, filters) {
  const query = filters.query.trim().toLocaleLowerCase();
  return deals.filter((deal) => {
    const matchesText = !query || `${deal.name} ${deal.variant} ${deal.store} ${deal.category}`.toLocaleLowerCase().includes(query);
    const matchesCategory = !filters.category || deal.category === filters.category;
    const matchesStore = !filters.store || deal.store === filters.store;
    const matchesDiscount = discountPercent(deal) >= Number(filters.minimum || 0);
    return matchesText && matchesCategory && matchesStore && matchesDiscount;
  }).sort((left, right) => {
    if (filters.sort === 'discount') return discountPercent(right) - discountPercent(left);
    if (filters.sort === 'saving') return savedAmount(right) - savedAmount(left);
    return signalWeight(right) - signalWeight(left) || discountPercent(right) - discountPercent(left);
  });
}

function signalWeight(deal) {
  if (deal.signal === 'new-low') return 3;
  if (deal.signal === 'listed-cut') return 2;
  if (deal.signal === 'routine') return 1;
  return 0;
}
