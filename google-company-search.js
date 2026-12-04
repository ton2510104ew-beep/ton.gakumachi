// Add a Google-search magnifying-glass button to every company card.
const googleSearchStyle = document.createElement('style');
googleSearchStyle.textContent = `
  .company-card, .chat-company-card, .favorite-item {
    position: relative;
  }
  .card-search-button {
    position: absolute;
    z-index: 2;
    top: 12px;
    right: 62px;
    display: grid;
    width: 42px;
    height: 42px;
    padding: 0;
    place-items: center;
    border: 1px solid rgba(255,255,255,.96);
    border-radius: 50%;
    color: #85516b;
    background: radial-gradient(circle at 32% 25%, rgba(255,255,255,.98) 0 8%, rgba(255,255,255,.66) 20%, rgba(248,177,207,.5) 58%, rgba(213,126,177,.28) 100%);
    box-shadow: inset -3px -4px 9px rgba(196,95,136,.13), inset 2px 2px 5px rgba(255,255,255,.92), 0 4px 12px rgba(173,91,131,.18);
    font-size: 20px;
    line-height: 1;
    text-decoration: none;
    transition: transform .18s ease, box-shadow .18s ease;
  }
  .card-search-button:hover {
    transform: translateY(-2px) scale(1.06);
    box-shadow: inset -3px -4px 9px rgba(196,95,136,.13), inset 2px 2px 5px rgba(255,255,255,.92), 0 7px 16px rgba(173,91,131,.24);
  }
  .chat-company-card .card-search-button { top: 10px; right: 62px; }
  @media (prefers-reduced-motion: reduce) {
    .card-search-button { transition: none; }
  }
`;
document.head.appendChild(googleSearchStyle);

function openCompanyGoogleSearch(company) {
  const name = (company?.name || '').trim();
  if (!name) return;
  const query = `${name} 福井県`;
  window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank', 'noopener,noreferrer');
}

function addGoogleSearchButton(card, company) {
  if (!company?.name) return;

  const searchButton = document.createElement('a');
  searchButton.className = 'card-search-button';
  searchButton.href = `https://www.google.com/search?q=${encodeURIComponent(`${company.name} 福井県`)}`;
  searchButton.target = '_blank';
  searchButton.rel = 'noopener noreferrer';
  searchButton.textContent = '⌕';
  searchButton.setAttribute('aria-label', `${company.name}をGoogleで検索`);
  searchButton.title = 'Googleで検索';
  card.appendChild(searchButton);
}

const originalCreateCompanyCardForSearch = createCompanyCard;
createCompanyCard = function(company, index) {
  const card = originalCreateCompanyCardForSearch(company, index);
  addGoogleSearchButton(card, company);
  return card;
};

const originalCreateRecommendationCardForSearch = createRecommendationCard;
createRecommendationCard = function(result) {
  const card = originalCreateRecommendationCardForSearch(result);
  addGoogleSearchButton(card, result.company);
  return card;
};
