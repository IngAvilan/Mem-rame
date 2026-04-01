import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

interface Card {
  symbol: string;
  flipped: boolean;
  matched: boolean;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class HomePage {

  emojis = ['🐶', '🐱', '🦊', '🐼', '🐵', '🦁', '🐸', '🐷'];

  cards: Card[] = [];

  firstCard: Card | null = null;
  secondCard: Card | null = null;

  lockBoard = false;

  attempts = 0;
  pairs = 0;

  constructor() {
    this.newGame();
  }

  newGame() {
    this.attempts = 0;
    this.pairs = 0;
    this.firstCard = null;
    this.secondCard = null;
    this.lockBoard = false;

    const doubled = [...this.emojis, ...this.emojis];

    // Algoritmo Fisher-Yates
    for (let i = doubled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
    }

    this.cards = doubled.map(symbol => ({
      symbol,
      flipped: false,
      matched: false,
    }));
  }

  flipCard(card: Card) {
    if (this.lockBoard || card.flipped || card.matched) return;

    card.flipped = true;

    if (!this.firstCard) {
      this.firstCard = card;
      return;
    }

    this.secondCard = card;
    this.lockBoard = true;

    this.checkMatch();
  }

  checkMatch() {
    this.attempts++;

    if (this.firstCard!.symbol === this.secondCard!.symbol) {
      this.firstCard!.matched = true;
      this.secondCard!.matched = true;
      this.pairs++;
      this.resetTurn();
    } else {
      setTimeout(() => {
        this.firstCard!.flipped = false;
        this.secondCard!.flipped = false;
        this.resetTurn();
      }, 1000);
    }
  }

  resetTurn() {
    this.firstCard = null;
    this.secondCard = null;
    this.lockBoard = false;
  }
}