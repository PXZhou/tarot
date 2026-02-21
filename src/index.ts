import { Deck } from './Service/Deck';

const deck = new Deck();

const numberOfPlayers = 4;
console.log(
  'Tarot deck created with',
  deck.deal(numberOfPlayers).flat().length,
  'cards.',
);
