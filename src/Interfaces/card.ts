import { Suit, Rank } from '../constants';

interface Card {
  point: number;
  toDisplayString: () => string;
}

interface Trump extends Card {
  value: number;
  isOudler: boolean;
  isFool: boolean;
}

export interface ISuitCard extends Card {
  suit: Suit;
  rank: Rank;
}

export class TrumpCard implements Trump {
  point: number;
  value: number;
  isOudler: boolean;
  isFool: boolean;

  constructor({
    point,
    value,
    isOudler,
    isFool,
  }: {
    point: number;
    value: number;
    isOudler: boolean;
    isFool: boolean;
  }) {
    this.point = point;
    this.value = value;
    this.isOudler = isOudler;
    this.isFool = isFool;
  }

  toDisplayString(): string {
    if (this.isFool) {
      return `Trump Fool (Point: ${this.point})`;
    }
    return `Trump ${this.value} (Point: ${this.point})`;
  }
}

export class SuitCard implements ISuitCard {
  point: number;
  suit: Suit;
  rank: Rank;

  constructor({
    point,
    suit,
    rank,
  }: {
    point: number;
    suit: Suit;
    rank: Rank;
  }) {
    this.point = point;
    this.suit = suit;
    this.rank = rank;
  }

  toDisplayString(): string {
    return `${this.rank} of ${this.suit} (Point: ${this.point})`;
  }
}

export type TarotCard = TrumpCard | SuitCard;
export type ListTarotCard = TarotCard[];
