// TODO: replace every PLACEHOLDER author, quote, source and press link with real, permissioned content.
// Reviews and press quotes are not published until the restaurant has written permission to use them.

const L = (en, fr) => ({ en, fr });

export const reviews = [
  {
    author: 'PLACEHOLDER — Amelia D.',
    text: L('An unforgettable evening — every course felt like a story.', 'Une soirée inoubliable — chaque plat racontait une histoire.'),
    rating: 5,
    source: 'PLACEHOLDER — Google',
    placeholder: true,
  },
  {
    author: 'PLACEHOLDER — Kwame A.',
    text: L('Fire, spice and generosity. The best table in town.', 'Le feu, les épices et la générosité. La meilleure table de la ville.'),
    rating: 5,
    source: 'PLACEHOLDER — Tripadvisor',
    placeholder: true,
  },
  {
    author: 'PLACEHOLDER — Sophie M.',
    text: L('Warm service and a tasting menu that never felt heavy.', 'Un service chaleureux et un menu dégustation jamais trop lourd.'),
    rating: 5,
    source: 'PLACEHOLDER — Instagram',
    placeholder: true,
  },
  {
    author: 'PLACEHOLDER — Jean-Luc B.',
    text: L('The wine pairings were as thoughtful as the food.', 'Les accords mets-vins étaient aussi soignés que la cuisine.'),
    rating: 5,
    source: 'PLACEHOLDER — Facebook',
    placeholder: true,
  },
];

export const press = [
  {
    name: 'PLACEHOLDER — The Daily Table',
    quote: L('A bold new voice in the city’s dining scene.', 'Une voie audacieuse dans la scène gastronomique de la ville.'),
    url: 'https://example.com/placeholder-daily-table',
    placeholder: true,
  },
  {
    name: 'PLACEHOLDER — Gourmet Review',
    quote: L('Fire and finesse in perfect balance.', 'Le feu et la finesse en parfait équilibre.'),
    url: 'https://example.com/placeholder-gourmet-review',
    placeholder: true,
  },
  {
    name: 'PLACEHOLDER — Lomé Live',
    quote: L('The tasting menu worth crossing town for.', 'Le menu dégustation qui vaut le détour.'),
    url: 'https://example.com/placeholder-lome-live',
    placeholder: true,
  },
];

export default reviews;
