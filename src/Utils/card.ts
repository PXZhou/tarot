import { TrumpCard, SuitCard } from '../Interfaces/card';
import { Suit, Rank } from '../constants';

const isOudler = (value: number): boolean => {
  return [1, 21, 22].includes(value);
};

const isFool = (value: number): boolean => {
  return value === 22;
};

export class CardFactory {
  static createTrump(point: number, value: number): TrumpCard {
    return new TrumpCard({
      point,
      value,
      isOudler: isOudler(value),
      isFool: isFool(value),
    });
  }

  static createSuitCard(point: number, suit: Suit, rank: Rank): SuitCard {
    return new SuitCard({
      point,
      suit,
      rank,
    });
  }
}
