import { Injectable } from '@angular/core';
import {
  genericResponses,
  keywordResponses,
  responsePatterns,
} from '@shared/constants/smart-reply';

@Injectable({ providedIn: 'root' })
export class SmartReplyService {
  private readonly keywordResponses = keywordResponses;
  private readonly responsePatterns = responsePatterns;
  private readonly genericResponses = genericResponses;
  generateSmartReplies(lastMessage: string): string[] {
    if (!lastMessage) return this.getGreetings();

    for (const { pattern, responses } of this.responsePatterns) {
      if (pattern.test(lastMessage)) {
        return this.shuffleArray([...responses]).slice(0, 3);
      }
    }

    return this.shuffleArray([...this.genericResponses]).slice(0, 3);
  }

  private getGreetings(): string[] {
    return this.shuffleArray([...this.keywordResponses['hello']]);
  }

  private shuffleArray(array: string[]): string[] {
    return array.sort(() => Math.random() - 0.5);
  }
}
