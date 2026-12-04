'use strict';

// Give the whole page a soft, translucent bubble-inspired finish.
const bubbleDesignStyle = document.createElement('style');
bubbleDesignStyle.textContent = `
  :root {
    color-scheme: light;
    --dark: #36536b;
    --text: #4b6172;
    --muted: #748a9a;
    --primary: #83b9d1;
    --line: rgba(130, 176, 199, .38);
    --glass: rgba(255, 255, 255, .68);
  }
  body {
    background:
      radial-gradient(circle at 12% 12%, rgba(255,255,255,.92) 0 2px, transparent 3px),
      radial-gradient(circle at 86% 22%, rgba(255,255,255,.72) 0 5px, transparent 6px),
      radial-gradient(circle at 72% 78%, rgba(188,226,240,.42) 0 3px, transparent 4px),
      radial-gradient(ellipse at 12% 8%, #fff 0, transparent 36%),
      linear-gradient(135deg, #e8f7fb 0%, #f6efff 48%, #fff0f5 100%) !important;
    background-attachment: fixed !important;
  }
  main > section {
    border: 1px solid rgba(255,255,255,.88) !important;
    border-radius: 28px !important;
    background: linear-gradient(145deg, rgba(255,255,255,.78), rgba(236,248,255,.55)) !important;
    box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 18px 42px rgba(90,145,174,.13) !important;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }
  .favorites-count { border-radius: 999px !important; color: #426d85 !important; background: rgba(225,245,252,.9) !important; }
  .favorites-dialog, .favorite-item, .chat-company-card, .company-card, .career-chat {
    border-color: rgba(255,255,255,.92) !important;
    border-radius: 24px !important;
    background: linear-gradient(145deg, rgba(255,255,255,.84), rgba(235,247,255,.66)) !important;
    box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 12px 30px rgba(83,139,169,.11) !important;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
  input, select {
    border-color: rgba(126,174,197,.42) !important;
    border-radius: 999px !important;
    background: rgba(255,255,255,.82) !important;
    box-shadow: inset 0 2px 6px rgba(100,153,180,.06);
  }
  button, .map-link {
    border-radius: 999px !important;
    background: linear-gradient(135deg, #8fc8df, #a9a1dc) !important;
    box-shadow: 0 7px 18px rgba(100,149,181,.2);
    transition: transform .18s ease, box-shadow .18s ease, filter .18s ease;
  }
  button:hover, .map-link:hover { transform: translateY(-2px); box-shadow: 0 10px 22px rgba(100,149,181,.25); }
  .filter-button, .chat-choices button {
    border: 1px solid rgba(134,177,197,.4) !important;
    color: #42647a !important;
    background: rgba(255,255,255,.78) !important;
    box-shadow: 0 4px 12px rgba(100,149,181,.08) !important;
  }
  .filter-button[aria-pressed="true"] { color: #fff !important; background: linear-gradient(135deg,#82bfd8,#9c94d3) !important; }
  .chat-message { border-color: rgba(130,176,199,.3) !important; border-radius: 22px !important; background: rgba(255,255,255,.82) !important; }
  .chat-message.user { color: #fff !important; background: linear-gradient(135deg,#88c5dc,#a29bd8) !important; }
  .company-map iframe { border-radius: 20px !important; }
  @media (prefers-reduced-motion: reduce) {
    button, .map-link { transition: none !important; }
    button:hover, .map-link:hover { transform: none; }
  }
`;
document.head.appendChild(bubbleDesignStyle);

// Keep favorite controls as glossy bubbles with an accessible pop effect.
const favoriteBubbleStyle = document.createElement('style');
favoriteBubbleStyle.textContent = `
  .favorite-button {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    padding: 0;
    border: 1px solid rgba(255,255,255,.92) !important;
    border-radius: 50% !important;
    color: #527b91;
    background: radial-gradient(circle at 32% 25%, rgba(255,255,255,.98) 0 8%, rgba(255,255,255,.62) 20%, rgba(166,220,239,.46) 58%, rgba(151,153,218,.24) 100%) !important;
    box-shadow: inset -3px -4px 9px rgba(89,153,183,.12), inset 2px 2px 5px rgba(255,255,255,.9), 0 4px 12px rgba(90,145,174,.18) !important;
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
  .favorite-button::before { inset: -5px; border: 2px solid rgba(135,190,215,.68); }
  .favorite-button::after { inset: 3px; background: radial-gradient(circle, rgba(255,255,255,.95) 0 2px, transparent 3px); }
  .favorite-button:hover { transform: translateY(-2px) scale(1.06); box-shadow: inset -3px -4px 9px rgba(89,153,183,.12), inset 2px 2px 5px rgba(255,255,255,.9), 0 7px 16px rgba(90,145,174,.24) !important; }
  .favorite-button:active { transform: scale(.9); }
  .favorite-button.active { color: #b35382; background: radial-gradient(circle at 32% 25%, rgba(255,255,255,.98) 0 8%, rgba(255,235,246,.78) 20%, rgba(238,164,203,.55) 62%, rgba(180,134,208,.3) 100%) !important; }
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
}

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
