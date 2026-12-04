'use strict';

// Give the whole page a soft, translucent bubble-inspired finish with a blush-pink palette.
const bubbleDesignStyle = document.createElement('style');
bubbleDesignStyle.textContent = `
  :root {
    color-scheme: light;
    --dark: #70415b;
    --text: #654d5d;
    --muted: #927687;
    --primary: #d779a3;
    --line: rgba(209, 147, 177, .4);
    --glass: rgba(255, 249, 253, .72);
  }
  body {
    background:
      radial-gradient(circle at 12% 12%, rgba(255,255,255,.96) 0 2px, transparent 3px),
      radial-gradient(circle at 86% 22%, rgba(255,255,255,.82) 0 5px, transparent 6px),
      radial-gradient(circle at 72% 78%, rgba(255,210,231,.54) 0 3px, transparent 4px),
      radial-gradient(ellipse at 12% 8%, #fff 0, transparent 36%),
      linear-gradient(135deg, #fff0f6 0%, #f9e8f4 48%, #fce8ef 100%) !important;
    background-attachment: fixed !important;
  }
  main > section {
    border: 1px solid rgba(255,255,255,.92) !important;
    border-radius: 28px !important;
    background: linear-gradient(145deg, rgba(255,255,255,.82), rgba(255,235,245,.68)) !important;
    box-shadow: inset 0 1px 0 rgba(255,255,255,.98), 0 18px 42px rgba(173,91,131,.14) !important;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }
  .favorites-count { border-radius: 999px !important; color: #854967 !important; background: rgba(255,225,239,.92) !important; }
  .favorites-dialog, .favorite-item, .chat-company-card, .company-card, .career-chat {
    border-color: rgba(255,255,255,.94) !important;
    border-radius: 24px !important;
    background: linear-gradient(145deg, rgba(255,255,255,.88), rgba(255,231,242,.74)) !important;
    box-shadow: inset 0 1px 0 rgba(255,255,255,.98), 0 12px 30px rgba(173,91,131,.12) !important;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
  input, select {
    border-color: rgba(204,139,169,.46) !important;
    border-radius: 999px !important;
    background: rgba(255,255,255,.86) !important;
    box-shadow: inset 0 2px 6px rgba(173,91,131,.07);
  }
  button, .map-link {
    border-radius: 999px !important;
    background: linear-gradient(135deg, #e58bb2, #c985b7) !important;
    box-shadow: 0 7px 18px rgba(178,94,137,.22);
    transition: transform .18s ease, box-shadow .18s ease, filter .18s ease;
  }
  button:hover, .map-link:hover { transform: translateY(-2px); box-shadow: 0 10px 22px rgba(178,94,137,.27); }
  .filter-button, .chat-choices button {
    border: 1px solid rgba(207,145,174,.44) !important;
    color: #754d67 !important;
    background: rgba(255,255,255,.82) !important;
    box-shadow: 0 4px 12px rgba(178,94,137,.09) !important;
  }
  .filter-button[aria-pressed="true"] { color: #fff !important; background: linear-gradient(135deg,#e58bb2,#c985b7) !important; }
  .chat-message { border-color: rgba(207,145,174,.34) !important; border-radius: 22px !important; background: rgba(255,255,255,.86) !important; }
  .chat-message.user { color: #fff !important; background: linear-gradient(135deg,#e58bb2,#c985b7) !important; }
  .company-map iframe { border-radius: 20px !important; }
  @media (prefers-reduced-motion: reduce) {
    button, .map-link { transition: none !important; }
    button:hover, .map-link:hover { transform: none; }
  }
`;
document.head.appendChild(bubbleDesignStyle);

// Keep favorite controls as glossy, icon-only bubbles with an accessible pop effect.
const favoriteBubbleStyle = document.createElement('style');
favoriteBubbleStyle.textContent = `
  .favorite-button {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    padding: 0;
    border: 1px solid rgba(255,255,255,.96) !important;
    border-radius: 50% !important;
    color: #a8587d;
    background: radial-gradient(circle at 32% 25%, rgba(255,255,255,.98) 0 8%, rgba(255,255,255,.66) 20%, rgba(248,177,207,.5) 58%, rgba(213,126,177,.28) 100%) !important;
    box-shadow: inset -3px -4px 9px rgba(196,95,136,.13), inset 2px 2px 5px rgba(255,255,255,.92), 0 4px 12px rgba(173,91,131,.2) !important;
    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);
    font-size: 23px;
    line-height: 1;
    touch-action: manipulation;
    transition: transform .18s ease, box-shadow .18s ease, color .18s ease, background .18s ease;
  }
  .favorite-button::before, .favorite-button::after {
    content: "";
    position: absolute;
    pointer-events: none;
    border-radius: 50%;
    opacity: 0;
  }
  .favorite-button::before { inset: -5px; border: 2px solid rgba(218,128,169,.68); }
  .favorite-button::after { inset: 3px; background: radial-gradient(circle, rgba(255,255,255,.96) 0 2px, transparent 3px); }
  .favorite-button:hover { transform: translateY(-2px) scale(1.06); box-shadow: inset -3px -4px 9px rgba(196,95,136,.13), inset 2px 2px 5px rgba(255,255,255,.92), 0 7px 16px rgba(173,91,131,.26) !important; }
  .favorite-button:active { transform: scale(.9); }
  .favorite-button.active { color: #c44778; background: radial-gradient(circle at 32% 25%, rgba(255,255,255,.99) 0 8%, rgba(255,230,242,.82) 20%, rgba(239,151,190,.58) 62%, rgba(196,95,136,.34) 100%) !important; }
  .favorite-button.pop::before { animation: favorite-bubble-pop .52s ease-out; }
  .favorite-button.pop::after { animation: favorite-bubble-glint .52s ease-out; }
  @keyframes favorite-bubble-pop { 0% { opacity:.9; transform:scale(.55); } 100% { opacity:0; transform:scale(1.65); } }
  @keyframes favorite-bubble-glint { 0% { opacity:.95; transform:scale(.5); } 100% { opacity:0; transform:scale(1.8); } }
  @media (prefers-reduced-motion: reduce) { .favorite-button, .favorite-button::before, .favorite-button::after { animation:none !important; transition:none !important; } }
`;
document.head.appendChild(favoriteBubbleStyle);

function setFavoriteHeart(button, active) {
  button.textContent = active ? '♥' : '♡';
  button.classList.toggle('active', active);
  button.setAttribute('aria-pressed', String(active));
  button.setAttribute('aria-label', active ? 'お気に入りから削除' : 'お気に入りに追加');
  button.title = active ? 'お気に入りから削除' : 'お気に入りに追加';
}

// Remove any existing "お気に入り" text and normalize all favorite buttons to an icon-only heart.
document.querySelectorAll('.favorite-button').forEach(button => {
  setFavoriteHeart(button, button.classList.contains('active') || button.getAttribute('aria-pressed') === 'true');
});

const originalToggleCompanyFavorite = toggleCompanyFavorite;
toggleCompanyFavorite = function(company, button) {
  const wasFavorite = favoriteCompanies.has(getCompanyFavoriteKey(company));
  originalToggleCompanyFavorite(company, null);
  const isFavorite = favoriteCompanies.has(getCompanyFavoriteKey(company));
  if (button) {
    setFavoriteHeart(button, isFavorite);
    if (!wasFavorite && isFavorite) {
      button.classList.remove('pop');
      void button.offsetWidth;
      button.classList.add('pop');
      button.addEventListener('animationend', () => button.classList.remove('pop'), { once: true });
    }
  }
};

const originalCreateCompanyCard = createCompanyCard;
createCompanyCard = function(company, index) {
  const card = originalCreateCompanyCard(company, index);
  const button = card.querySelector('.favorite-button');
  if (button) {
    const active = favoriteCompanies.has(getCompanyFavoriteKey(company));
    setFavoriteHeart(button, active);
    button.addEventListener('click', () => {
      setFavoriteHeart(button, favoriteCompanies.has(getCompanyFavoriteKey(company)));
    });
  }
  return card;
};

const originalCreateRecommendationCard = createRecommendationCard;
createRecommendationCard = function(result) {
  const card = originalCreateRecommendationCard(result);
  const button = card.querySelector('.favorite-button');
  if (button) {
    const company = result.company;
    setFavoriteHeart(button, favoriteCompanies.has(getCompanyFavoriteKey(company)));
    button.addEventListener('click', () => {
      setFavoriteHeart(button, favoriteCompanies.has(getCompanyFavoriteKey(company)));
    });
  }
  return card;
};
