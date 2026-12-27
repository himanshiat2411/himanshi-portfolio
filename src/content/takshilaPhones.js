// The phone screens of Takshila, by flow and in the order someone meets them. Each flow is a folder in
// src/assets/takshila/phone, and its names follow the files in it: 01.webp is the first name, and so on.
// start: the number of the first file, when it isn't 1. files: the file names, when they aren't numbers.

export const FLOWS = [
  {
    id: 'pages',
    name: 'Home and shop',
    files: ['home', 'christmas', 'shop'],
    screens: ['Home page', 'Christmas home page', 'Shop, with every piece to customise']
  },
  {
    id: 'studio',
    name: 'Design Studio',
    start: 4,
    screens: [
      'Describe a piece',
      'A rough idea, typed in',
      'Three quick questions',
      'Answered with a tap',
      'Drawing the directions',
      'Three directions',
      'Refining, version one',
      'Refining, version two',
      'Materials, in gold',
      'Materials, gold plated',
      'Materials, in platinum',
      'Without a centre stone',
      'Gem atelier, the centre stone',
      'Gem atelier, a sapphire',
      'Side stones',
      'The price, line by line',
      'Saved designs',
      'A designer’s own start',
      'Their sketch, read by the AI',
      'The materials a designer allows',
      'Ready to publish',
      'Published',
      'The live listing',
      'A designer’s saved designs',
      'Remixing someone’s design',
      'Sign in to keep a design'
    ]
  },
  { id: 'browse', name: 'Sort and filter', screens: ['Shop', 'Sort', 'Filter', 'Choices made', 'The results'] },
  { id: 'product', name: 'Product page', screens: ['A ring', 'A necklace', 'A pair of earrings', 'Add to bag, always in reach'] },
  {
    id: 'size-rings',
    name: 'Size guide',
    screens: [
      'Rings, three ways to measure',
      'I know my size',
      'Measure a ring I own',
      'A sizer on the screen',
      'Measure my finger',
      'My size, worked out',
      'It’s a gift',
      'Every ring size'
    ],
    also: [
      {
        id: 'size-necklaces',
        screens: ['Necklaces, choose a way', 'Where each length sits', 'Measure a chain I own', 'A necklace as a gift', 'Necklace size chart', 'Where a pendant sits']
      },
      {
        id: 'size-bracelets',
        screens: ['Bracelets, choose a way', 'Measure my wrist', 'Measure a bracelet I own', 'A bracelet as a gift', 'Bracelet size chart', 'Anklets, choose a way', 'Measure my ankle']
      },
      { id: 'size-earrings', screens: ['Earrings, choose a way', 'Each size on an ear', 'Comfort and backs'] },
      {
        id: 'size-popups',
        screens: ['Size help on a ring’s page', 'A finger, measured there', 'Necklace lengths, on its page', 'Earring sizes, on their page']
      }
    ]
  },
  {
    id: 'bag',
    name: 'Bag',
    screens: [
      'It asks for a ring size first',
      'And for a chain length',
      'The first piece, added',
      'Added to a full bag',
      'Several pieces',
      'One more of the same',
      'At the limit',
      'Removed, with an undo',
      'Saved for later',
      'An empty bag',
      'Emptied, with an undo'
    ]
  },
  {
    id: 'checkout',
    name: 'Checkout',
    screens: [
      'Guest checkout',
      'What still needs fixing',
      'Sending it as a gift',
      'A code and express pay',
      'Opening the payment',
      'Order confirmed',
      'The order summary, open',
      'Checkout with an empty bag'
    ]
  },
  {
    id: 'account',
    name: 'Orders and account',
    screens: [
      'My Orders',
      'A ring’s journey',
      'Every detail of the piece',
      'A pendant, being certified',
      'The 3D model needs an answer',
      'Asking for a change',
      'The change, sent',
      'The model, approved',
      'Delivered',
      'Rating a piece',
      'A designer’s earnings',
      'Payouts so far',
      'A withdrawal, requested',
      'Inviting a friend',
      'How it works',
      'Wishlist',
      'Only the rings',
      'Moved to the bag',
      'Removed',
      'An empty wishlist',
      'Inbox',
      'Talking about an order',
      'Sent, and someone is typing',
      'The reply',
      'Sending a photo',
      'The Studio concierge',
      'A payment that failed',
      'Trying again',
      'Payment received',
      'Two versions of the model',
      'Version one next to version two'
    ]
  },
  {
    id: 'book',
    name: 'Our Story, a book',
    screens: [
      'The cover',
      'The title page',
      'Contents',
      'A blank page',
      'The first plate',
      'Start from nothing',
      'Three people',
      'Two more plates',
      'Why it costs less',
      'The price',
      'Every dollar',
      'The receipt',
      'Made with you',
      'The last plate',
      'You’re invited',
      'The last page'
    ]
  },
  {
    id: 'signin',
    name: 'Sign in',
    screens: [
      'Sign in',
      'What went wrong',
      'Signing in',
      'With Google',
      'Forgot password',
      'A link on its way',
      'Signed in',
      'Create an account',
      'With an invite code',
      'What still needs fixing',
      'A good password',
      'Account created'
    ]
  },
  { id: 'contact', name: 'Contact and questions', screens: ['Contact us', 'What still needs fixing', 'Filled in', 'Sent', 'All 15 questions'] },
  { id: 'messages', name: 'Messages', screens: ['Notifications', 'Chat'] }
];

// Every screen in one row: { shot, name, flow, at, of }, where shot is its file.
const files = ({ id, files: names, start = 1, screens }) =>
  screens.map((name, i) => ({ name, shot: `${id}/${names ? names[i] : String(start + i).padStart(2, '0')}` }));

export const SCREENS = FLOWS.flatMap((flow, f) => {
  const all = [flow, ...(flow.also || [])].flatMap(files);
  return all.map((s, i) => ({ ...s, flow: f, at: i, of: all.length }));
});

export const PHONES = {
  id: 'phones',
  label: 'On the phone',
  heading: `The same product on a phone, in ${SCREENS.length} screens`,
  reel: {
    name: 'Every screen',
    heading: 'Pick one to see it up close',
    label: 'Phone screens',
    flows: 'Parts of the product',
    long: 'Scroll inside'
  },
  ring: {
    label: 'Sixteen of the phone screens, standing in a ring. Turn it with the arrow keys',
    hint: 'Drag to turn',
    link: `See all ${SCREENS.length} phone screens`
  }
};
