import { ListTarotCard } from '../Types';

export class Hand {
  cards: ListTarotCard = [];

  constructor(cards: ListTarotCard) {
    this.cards = cards;
  }

  get score(): number {
    let score = 0;
    score += this.calculateScoreHandOudler();
    score += this.calculateScoreHandNoOudler();
    score += this.calculateScoreMajorSuitCards();
    score += this.calculateScoreMinorSuitCards();
    if (score >= 71) {
      score += this.calculateOnlyForGardeWithoutOrAgainst();
    }
    return score;
  }

  private calculateScoreHandOudler(): number {
    throw new Error('Method not implemented.');
  }

  private calculateScoreHandNoOudler(): number {
    throw new Error('Method not implemented.');
  }

  private calculateScoreMajorSuitCards(): number {
    throw new Error('Method not implemented.');
  }

  private calculateScoreMinorSuitCards(): number {
    throw new Error('Method not implemented.');
  }

  private calculateOnlyForGardeWithoutOrAgainst(): number {
    throw new Error('Method not implemented.');
  }
}
