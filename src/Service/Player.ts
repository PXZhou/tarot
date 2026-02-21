import { Hand } from './Hand';
import { ListTarotCard } from '../Types';

export class Player {
  private hand: Hand;
  private tricksWon: ListTarotCard = [];
  score: number = 0;

  constructor(
    public name: string,
    public readonly ID: number,
    public isAI: boolean,
    hand: ListTarotCard,
  ) {
    this.hand = new Hand(hand);
  }

  receiveTrickCard(card: ListTarotCard) {
    this.tricksWon.push(...card);
  }

  play() {
    throw new Error('Method not implemented.');
  }

  isCalled(): boolean {
    throw new Error('Method not implemented.');
  }

  get currentHand(): ListTarotCard {
    return this.hand.cards;
  }

  get wonTricks(): ListTarotCard {
    return this.tricksWon;
  }

  updateScore(points: number) {
    this.score += points;
  }
}
