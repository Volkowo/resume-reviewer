import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'review-card',
  styleUrl: './review-card.css',
  templateUrl: './review-card.html',
})

export class ReviewCard {
  title = input.required<string>();
  content = input.required<string>();
  evidence = input<{evidenceID: string, sourceID: string, sourceType: string, sourceText: string}[]>([]);
  matchType = input<string>();

  // add more switch case once we have more match types.
  formatSourceType(sourceType: string) {
    switch (sourceType) {
      case 'resume':
        return 'Resume';
      default:
        return sourceType;
    }
  }
}
