export const POINTS = {
  TRUMP_OUDLER: 4.5,
  TRUMP_NORMAL: 0.5,
  SUIT_KING: 4.5,
  SUIT_QUEEN: 3.5,
  SUIT_KNIGHT: 2.5,
  SUIT_JACK: 1.5,
  SUIT_NUMBERED: 0.5,
};

export enum Suit {
  Hearts = 'Hearts',
  Diamonds = 'Diamonds',
  Clubs = 'Clubs',
  Spades = 'Spades',
}

export enum Rank {
  Ace = 'Ace',
  Two = '2',
  Three = '3',
  Four = '4',
  Five = '5',
  Six = '6',
  Seven = '7',
  Eight = '8',
  Nine = '9',
  Ten = '10',
  Jack = 'Jack',
  Knight = 'Knight',
  Queen = 'Queen',
  King = 'King',
}

export const OUDLER_VALUES = [1, 21, 22];
export const TRUMP_FOOL_VALUE = 22;
export const TRUMP_COUNT = 21;

export const RANK_VALUES: { [key in Rank]: number } = {
  [Rank.King]: POINTS.SUIT_KING,
  [Rank.Queen]: POINTS.SUIT_QUEEN,
  [Rank.Knight]: POINTS.SUIT_KNIGHT,
  [Rank.Jack]: POINTS.SUIT_JACK,
  [Rank.Ten]: POINTS.SUIT_NUMBERED,
  [Rank.Nine]: POINTS.SUIT_NUMBERED,
  [Rank.Eight]: POINTS.SUIT_NUMBERED,
  [Rank.Seven]: POINTS.SUIT_NUMBERED,
  [Rank.Six]: POINTS.SUIT_NUMBERED,
  [Rank.Five]: POINTS.SUIT_NUMBERED,
  [Rank.Four]: POINTS.SUIT_NUMBERED,
  [Rank.Three]: POINTS.SUIT_NUMBERED,
  [Rank.Two]: POINTS.SUIT_NUMBERED,
  [Rank.Ace]: POINTS.SUIT_NUMBERED,
};
