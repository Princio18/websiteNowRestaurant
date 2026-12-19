// TODO: PLACEHOLDER starters, desserts, drinks, prices and photos — replace with the restaurant's real menu.
// Every visible string is { en, fr }. Mains are reused from courses.js (asterisks stripped from titles).

import { courses } from './courses';

const L = (en, fr) => ({ en, fr });
const plain = (text) => ({
  en: text.en.replaceAll('*', ''),
  fr: text.fr.replaceAll('*', ''),
});

const mains = courses.map((c) => ({
  id: c.id,
  name: plain(c.title),
  description: c.description,
  price: c.price,
  tags: [],
  image: `/images/dishes/${c.id}.jpg`,
}));

export const categories = ['starters', 'mains', 'desserts', 'drinks'];

export const menu = {
  starters: [
    {
      id: 'charred-cassava-soup',
      name: L('Charred cassava soup', 'Soupe de manioc grillé'),
      description: L('Smoked cassava, peanut broth, crawfish and spring onion.', 'Manioc fumé, bouillon d’arachide, crevettes et oignon nouveau.'),
      price: 18, tags: ['glutenFree', 'spicy'], image: '/images/dishes/charred-cassava-soup.jpg',
    },
    {
      id: 'mango-avocado-salad',
      name: L('Mango and avocado salad', 'Salade mangue-avocat'),
      description: L('Ripe mango, avocado, cucumber, lime and toasted sesame.', 'Mangue mûre, avocat, concombre, citron vert et sésame torréfié.'),
      price: 16, tags: ['vegetarian', 'glutenFree'], image: '/images/dishes/mango-avocado-salad.jpg',
    },
    {
      id: 'spiced-kebabs',
      name: L('Spiced lamb kebabs', 'Brochettes d’agneau épicées'),
      description: L('Grilled lamb, ginger, garlic and a bright shito dip.', 'Agneau grillé, gingembre, ail et sauce shito vive.'),
      price: 22, tags: ['spicy', 'new'], image: '/images/dishes/spiced-kebabs.jpg',
    },
    {
      id: 'coconut-bean-cakes',
      name: L('Coconut bean cakes', 'Gâteaux de haricots au coco'),
      description: L('Crisp black-eyed pea cakes, coconut cream and herbs.', 'Beignets croustillants de niébé, crème de coco et herbes.'),
      price: 15, tags: ['vegetarian', 'chefPick'], image: '/images/dishes/coconut-bean-cakes.jpg',
    },
  ],
  mains,
  desserts: [
    {
      id: 'pineapple-tarte-tatin',
      name: L('Pineapple tarte tatin', 'Tarte tatin à l’ananas'),
      description: L('Caramelised pineapple, buttery pastry and crème fraîche.', 'Ananas caramélisé, pâte au beurre et crème fraîche.'),
      price: 14, tags: ['chefPick'], image: '/images/dishes/pineapple-tarte-tatin.jpg',
    },
    {
      id: 'chocolate-fonio-cream',
      name: L('Chocolate and fonio cream', 'Crème chocolat-fonio'),
      description: L('Dark chocolate cream, toasted fonio and sea salt.', 'Crème au chocolat noir, fonio torréfié et sel marin.'),
      price: 13, tags: ['vegetarian', 'glutenFree'], image: '/images/dishes/chocolate-fonio-cream.jpg',
    },
    {
      id: 'hibiscus-sorbet',
      name: L('Hibiscus sorbet', 'Sorbet bissap'),
      description: L('Sharp hibiscus, mint and a crisp sesame tuile.', 'Bissap acidulé, menthe et tuile de sésame croustillante.'),
      price: 11, tags: ['vegetarian', 'new'], image: '/images/dishes/hibiscus-sorbet.jpg',
    },
  ],
  drinks: [
    {
      id: 'ginger-bissap',
      name: L('Ginger bissap', 'Bissap au gingembre'),
      description: L('Hibiscus, fresh ginger and lime, served chilled.', 'Bissap, gingembre frais et citron vert, servi frais.'),
      price: 8, tags: ['vegetarian', 'glutenFree'], image: '/images/dishes/ginger-bissap.jpg',
    },
    {
      id: 'palm-wine-spritz',
      name: L('Palm wine spritz', 'Spritz de vin de palme'),
      description: L('Palm wine, sparkling water, orange and bitters.', 'Vin de palme, eau pétillante, orange et bitters.'),
      price: 12, tags: ['new'], image: '/images/dishes/palm-wine-spritz.jpg',
    },
    {
      id: 'spicy-margarita',
      name: L('Spicy margarita', 'Margarita épicée'),
      description: L('Tequila, lime, agave and a chilli-salt rim.', 'Tequila, citron vert, agave et bord de sel pimenté.'),
      price: 15, tags: ['spicy'], image: '/images/dishes/spicy-margarita.jpg',
    },
    {
      id: 'cold-brew-coffee',
      name: L('Cold brew coffee', 'Café infusé à froid'),
      description: L('Slow-steeped local beans, served over ice.', 'Café local infusé lentement, servi sur glace.'),
      price: 7, tags: ['vegetarian'], image: '/images/dishes/cold-brew-coffee.jpg',
    },
    {
      id: 'mint-tea',
      name: L('Fresh mint tea', 'Thé à la menthe fraîche'),
      description: L('Green tea, garden mint and a touch of honey.', 'Thé vert, menthe du jardin et une touche de miel.'),
      price: 6, tags: ['vegetarian'], image: '/images/dishes/mint-tea.jpg',
    },
  ],
};

// Dish of the month — hidden automatically after this date.
export const seasonal = { itemId: 'pineapple-tarte-tatin', until: '2027-12-31' };

export const tagKeys = ['vegetarian', 'glutenFree', 'spicy', 'chefPick', 'new'];

export default menu;
