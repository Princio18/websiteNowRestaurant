// TODO: replace all PLACEHOLDER contact details, coordinates, hours and social links with the restaurant's real data.

export const restaurant = {
  name: 'cioThe_Chef',
  address: {
    street: 'PLACEHOLDER — 12 Kitchen Street',
    city: 'Lomé',
    country: 'Togo',
  },
  phone: '+228 00 00 00 00', // PLACEHOLDER
  email: 'hello@example.com', // PLACEHOLDER
  telephone: '+228 00 00 00 00', // schema.org alias, PLACEHOLDER
  servesCuisine: 'PLACEHOLDER — contemporary tasting menu',
  priceRange: '$$$', // PLACEHOLDER
  image: '/og-image.jpg', // PLACEHOLDER — add the real social-sharing image to public/
  mapQuery: 'PLACEHOLDER, Lomé, Togo',
  lat: 6.1319, // PLACEHOLDER
  lon: 1.2228, // PLACEHOLDER
  timezone: 'Africa/Lome',
  // Mon..Sun. Each day is a list of { open, close } ranges; [] means closed.
  hours: [
    [{ open: '12:00', close: '14:00' }, { open: '18:00', close: '23:00' }], // Monday
    [{ open: '12:00', close: '14:00' }, { open: '18:00', close: '23:00' }], // Tuesday
    [{ open: '12:00', close: '14:00' }, { open: '18:00', close: '23:00' }], // Wednesday
    [{ open: '12:00', close: '14:00' }, { open: '18:00', close: '01:00' }], // Thursday — closes after midnight
    [{ open: '12:00', close: '14:00' }, { open: '18:00', close: '23:00' }], // Friday
    [{ open: '18:00', close: '23:00' }], // Saturday
    [], // Sunday — closed
  ],
  socials: {
    instagram: 'https://instagram.com/PLACEHOLDER',
    facebook: 'https://facebook.com/PLACEHOLDER',
    tiktok: 'https://tiktok.com/@PLACEHOLDER',
  },
  welcomeOffer: {
    code: 'WELCOME10',
    text: {
      en: '10% off your first tasting menu',
      fr: '10 % de réduction sur votre premier menu dégustation',
    },
  },
};

export default restaurant;
