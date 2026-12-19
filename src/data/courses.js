// Every user-facing text is { en, fr }. Words wrapped in *asterisks* are rendered in italic gold in titles.
// TODO: chefs, wines, prices and options below are PLACEHOLDERS — replace with the restaurant's real data.
// "replaces" = the base item of the dish that the option can remove (-) or swap (*). null = nothing to replace.
// Optional per-option price overrides: add / remove / swap (defaults are in config.js).

const L = (en, fr) => ({ en, fr });

export const courses = [
  {
    id: 'charcoal-chicken',
    title: L('Charcoal chicken, *golden fries*, crisp slaw', 'Poulet au charbon, *frites dorées*, salade de chou croquante'),
    description: L(
      'Half chicken glazed in chili honey and charred over coals, hand-cut fries, creamy cabbage slaw and a fiery red pepper dip.',
      'Demi-poulet laqué au miel pimenté et grillé sur les braises, frites coupées à la main, salade de chou crémeuse et sauce piquante au piment rouge.'
    ),
    price: 380,
    chef: 'Marcus Delaunay',
    wine: { name: 'Chablis 1er Cru Montmains 2020', price: 95 },
    options: [
      { label: L('Fish', 'Poisson'), replaces: L('Chicken', 'Poulet') },
      { label: L('Plantain', 'Plantain'), replaces: L('Fries', 'Frites') },
      { label: L('Green pepper', 'Piment vert'), replaces: L('Red pepper dip', 'Sauce piment rouge') },
      { label: L('Avocado', 'Avocat'), replaces: null },
    ],
  },
  {
    id: 'roasted-chicken',
    title: L('Whole roasted chicken, *herbed rice*, fried plantain', 'Poulet entier rôti, *riz aux herbes*, plantain frit'),
    description: L(
      'Spatchcock chicken blackened over embers, fragrant rice, caramelised plantain, soft-boiled egg and tomato-onion relish.',
      'Poulet en crapaudine noirci sur la braise, riz parfumé, plantain caramélisé, œuf mollet et relish tomate-oignon.'
    ),
    price: 540,
    chef: 'Efua Mensah-Owusu',
    wine: { name: 'Meursault 2019', price: 140 },
    options: [
      { label: L('Fish', 'Poisson'), replaces: L('Chicken', 'Poulet') },
      { label: L('Attiéké', 'Attiéké'), replaces: L('Rice', 'Riz') },
      { label: L('Green chili', 'Piment vert'), replaces: null },
      { label: L('Avocado', 'Avocat'), replaces: L('Egg', 'Œuf') },
    ],
  },
  {
    id: 'spaghetti-ragu',
    title: L('Spaghetti, *slow beef ragu*, basil', 'Spaghetti, *ragù de bœuf mijoté*, basilic'),
    description: L(
      'Hand-pulled spaghetti, six-hour beef ragu, blistered cherry tomatoes, aged Parmesan and torn basil.',
      'Spaghetti tirés à la main, ragù de bœuf mijoté six heures, tomates cerises blistérisées, parmesan affiné et basilic ciselé.'
    ),
    price: 320,
    chef: 'Giulia Ferraro',
    wine: { name: 'Chianti Classico Riserva 2018', price: 85 },
    options: [
      { label: L('Shrimp', 'Crevettes'), replaces: L('Beef ragu', 'Ragù de bœuf') },
      { label: L('Mushrooms', 'Champignons'), replaces: null },
      { label: L('Chili flakes', 'Piment en flocons'), replaces: null },
      { label: L('Gluten-free penne', 'Penne sans gluten'), replaces: L('Spaghetti', 'Spaghetti') },
    ],
  },
  {
    id: 'wok-rice',
    title: L('Wok-fried rice, *glazed pork*, garden peas', 'Riz sauté au wok, *porc laqué*, petits pois'),
    description: L(
      'Smoky wok rice, lacquered pork belly, sweet corn, peas and fresh coriander.',
      'Riz sauté au wok fumé, poitrine de porc laquée, maïs doux, petits pois et coriandre fraîche.'
    ),
    price: 360,
    chef: 'Wei Lin Zhang',
    wine: { name: 'Riesling Kabinett 2021', price: 70 },
    options: [
      { label: L('Shrimp', 'Crevettes'), replaces: L('Pork', 'Porc') },
      { label: L('Fried egg', 'Œuf au plat'), replaces: null },
      { label: L('Green chili', 'Piment vert'), replaces: null },
      { label: L('Cauliflower rice', 'Riz de chou-fleur'), replaces: L('Rice', 'Riz') },
    ],
  },
  {
    id: 'alloco',
    title: L('Alloco, *soft-boiled egg*, pimento sauce', 'Alloco, *œuf mollet*, sauce pimentée'),
    description: L(
      'Golden fried plantain, two soft-boiled eggs and a slow-cooked spicy tomato-pimento sauce.',
      'Plantain frit doré, deux œufs mollets et sauce tomate-piment mijotée longuement.'
    ),
    price: 290,
    chef: 'Aya Kouassi',
    wine: { name: 'Sancerre 2022', price: 75 },
    options: [
      { label: L('Fish', 'Poisson'), replaces: null },
      { label: L('Avocado', 'Avocat'), replaces: null },
      { label: L('Extra egg', 'Œuf supplémentaire'), replaces: L('Egg', 'Œuf') },
      { label: L('Green chili', 'Piment vert'), replaces: L('Pimento sauce', 'Sauce pimentée') },
    ],
  },
  {
    id: 'ablo',
    title: L('Ablo, *grilled drumsticks*, tomato sauce', 'Ablo, *pilons grillés*, sauce tomate'),
    description: L(
      'Steamed rice cakes, herb-rubbed grilled drumsticks and a bright, spicy fresh tomato sauce.',
      'Gâteaux de riz vapeur, pilons grillés frottés aux herbes et sauce tomate fraîche relevée.'
    ),
    price: 410,
    chef: 'Kodjo Amegah',
    wine: { name: 'Pinot Noir Bourgogne 2020', price: 110 },
    options: [
      { label: L('Fish', 'Poisson'), replaces: L('Drumsticks', 'Pilons') },
      { label: L('Shito', 'Shito'), replaces: L('Tomato sauce', 'Sauce tomate') },
      { label: L('Fried egg', 'Œuf au plat'), replaces: null },
      { label: L('Kenkey', 'Kenkey'), replaces: L('Ablo', 'Ablo') },
    ],
  },
];
