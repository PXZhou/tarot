import { describe, it, expect } from 'vitest';
import { Deck } from './Deck';

describe('Deck', () => {
  it('should create a complete tarot deck with 78 cards', () => {
    const deck = new Deck();
    expect(deck.getDeck()).toHaveLength(78);
    console.log('Deck created with', deck.deal(3), 'cards.');
  });
  it.todo('should shuffle the deck correctly');
  describe('deal method', () => {
    describe('when dealing to 3 players', () => {
      it('should deal 24 cards to each player and 6 to the dog', () => {
        const deck = new Deck();
        const [hands, dog] = deck.deal(3);
        expect(hands).toHaveLength(3);
        expect(hands[0]).toHaveLength(24);
        expect(hands[1]).toHaveLength(24);
        expect(hands[2]).toHaveLength(24);
        expect(dog).toHaveLength(6);
      });
    });
    describe('when dealing to 4 players', () => {
      it('should deal 18 cards to each player and 6 to the dog', () => {
        const deck = new Deck();
        const [hands, dog] = deck.deal(4);
        expect(hands).toHaveLength(4);
        expect(hands[0]).toHaveLength(18);
        expect(hands[1]).toHaveLength(18);
        expect(hands[2]).toHaveLength(18);
        expect(hands[3]).toHaveLength(18);
        expect(dog).toHaveLength(6);
      });
    });

    describe('when dealing to 5 players', () => {
      it('should deal 15 cards to each player and 3 to the dog', () => {
        const deck = new Deck();
        const [hands, dog] = deck.deal(5);
        expect(hands).toHaveLength(5);
        expect(hands[0]).toHaveLength(15);
        expect(hands[1]).toHaveLength(15);
        expect(hands[2]).toHaveLength(15);
        expect(hands[3]).toHaveLength(15);
        expect(hands[4]).toHaveLength(15);
        expect(dog).toHaveLength(3);
      });
    });
  });
});
