import { CardFactory } from '@/Utils/card';
import {
  POINTS,
  Suit,
  Rank,
  RANK_VALUES,
  OUDLER_VALUES,
  TRUMP_FOOL_VALUE,
  TRUMP_COUNT,
} from '@/constants';
import { ListTarotCard } from '@/Types';

export class Deck {
  private deck: ListTarotCard = [];
  private readonly OUDLER_VALUES = OUDLER_VALUES;
  private readonly TRUMP_FOOL_VALUE = TRUMP_FOOL_VALUE;
  private readonly TRUMP_COUNT = TRUMP_COUNT;

  constructor() {
    this.initializeDeck();
  }

  private initializeDeck() {
    this.createTrumpCards();
    this.createSuitCards();
  }

  private createTrumpCards() {
    for (let i = 1; i <= this.TRUMP_COUNT; i++) {
      const isOudler = this.OUDLER_VALUES.includes(i);
      const trump = CardFactory.createTrump(
        isOudler ? POINTS.TRUMP_OUDLER : POINTS.TRUMP_NORMAL,
        i,
      );
      this.deck.push(trump);
    }

    const fool = CardFactory.createTrump(
      POINTS.TRUMP_OUDLER,
      this.TRUMP_FOOL_VALUE,
    );

    this.deck.push(fool);
  }

  private createSuitCards() {
    const suits = Object.values(Suit);
    const ranks = Object.values(Rank);

    for (const suit of suits) {
      for (const rank of ranks) {
        const point = RANK_VALUES[rank];

        const suitCard = CardFactory.createSuitCard(point, suit, rank);
        this.deck.push(suitCard);
      }
    }
  }

  private get shuffledDeck(): ListTarotCard {
    const shuffledDeck = [...this.deck];
    for (let i = shuffledDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledDeck[i], shuffledDeck[j]] = [shuffledDeck[j], shuffledDeck[i]];
    }
    return shuffledDeck;
  }

  getDeck(): ListTarotCard {
    return this.deck;
  }

  doSoftShuffledDeck(index: number, deck: ListTarotCard): ListTarotCard {
    this.deck = deck.slice(index).concat(this.deck.slice(0, index));
    return this.deck;
  }

  deal(
    numPlayers: number,
    deck: ListTarotCard = this.shuffledDeck,
  ): [ListTarotCard[], ListTarotCard] {
    const shuffledDeck = deck;
    const dog: ListTarotCard = [];
    const indexesToDog: number[] = [];
    const dogSize = numPlayers === 5 ? 3 : 6;

    while (indexesToDog.length < dogSize) {
      const index = Math.floor(Math.random() * shuffledDeck.length);
      if (!indexesToDog.includes(index)) {
        indexesToDog.push(index);
        dog.push(shuffledDeck[index]);
        shuffledDeck.splice(index, 1);
      }
    }

    indexesToDog.sort((a, b) => b - a);
    const hands: ListTarotCard[] = Array.from({ length: numPlayers }, () => []);

    const cardsDistributedBy = numPlayers === 3 ? 4 : 3;
    let countDistribution = 0;
    while (countDistribution < shuffledDeck.length / cardsDistributedBy) {
      hands.map(hand => {
        hand.push(
          ...shuffledDeck.slice(
            countDistribution * cardsDistributedBy,
            (countDistribution + 1) * cardsDistributedBy,
          ),
        );
        countDistribution++;
      });
    }
    return [hands, dog];
  }
}
