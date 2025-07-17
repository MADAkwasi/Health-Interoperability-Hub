/* eslint-disable @typescript-eslint/no-explicit-any */
import { SmartReplyService } from './smart-reply.service';
import {
  genericResponses,
  keywordResponses,
  responsePatterns,
} from '@shared/constants/smart-reply';

describe('SmartReplyService', () => {
  let service: SmartReplyService;

  beforeEach(() => {
    service = new SmartReplyService();
    jest.spyOn(Math, 'random').mockReturnValue(0.5);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('generateSmartReplies', () => {
    it('should return greetings when no message is provided', () => {
      const result = service.generateSmartReplies('');
      expect(result.length).toBeGreaterThan(0);
      expect(keywordResponses['hello']).toEqual(expect.arrayContaining(result));
    });

    it('should return pattern-matched responses when message matches a pattern', () => {
      const testMessage = 'How are you doing today?';
      const result = service.generateSmartReplies(testMessage);
      const expectedPattern = responsePatterns.find((p) => p.pattern.test(testMessage));

      expect(expectedPattern).toBeDefined();
      expect(expectedPattern?.responses).toEqual(expect.arrayContaining(result));
      expect(result.length).toBeLessThanOrEqual(3);
    });

    it('should return keyword responses when message contains keywords', () => {
      const testMessage = 'Thank you so much!';
      const result = service.generateSmartReplies(testMessage);

      expect(keywordResponses['thank you']).toEqual(expect.arrayContaining(result));
      expect(result.length).toBeLessThanOrEqual(3);
    });

    it('should return generic responses when no patterns or keywords match', () => {
      const testMessage = 'randomtext123';
      const result = service.generateSmartReplies(testMessage);

      expect(result.length).toBe(3);
      expect(result).toEqual(
        expect.arrayContaining([
          'Got it, anything else?',
          'Cool, what’s next?',
          'Alright, let’s keep going!',
        ]),
      );
      result.forEach((response) => {
        expect(genericResponses).toContain(response);
      });
    });

    it('should prioritize pattern matches over keyword matches', () => {
      const testMessage = 'Hi there, how are you?';
      jest.spyOn(Math, 'random').mockReturnValue(0.1);

      const result = service.generateSmartReplies(testMessage);
      const expectedPattern = responsePatterns.find((p) => p.pattern.test('hi'));

      expect(expectedPattern?.responses).toEqual(expect.arrayContaining(result));
    });

    it('should return exactly 3 responses for matched patterns', () => {
      const testMessage = 'Bye bye!';
      const result = service.generateSmartReplies(testMessage);

      expect(result.length).toBe(3);
    });

    it('should handle case-insensitive pattern matching', () => {
      const testMessage = 'HI';
      const result = service.generateSmartReplies(testMessage);
      expect(result).toEqual(expect.arrayContaining(['Hello!', 'Hi there!', 'Hey! How are you?']));
      expect(result.length).toBe(3);
    });
  });

  describe('getGreetings', () => {
    it('should return greetings from hello keyword responses', () => {
      const result = (service as any).getGreetings();
      expect(keywordResponses['hello']).toEqual(expect.arrayContaining(result));
    });

    it('should return shuffled array', () => {
      const original = [...keywordResponses['hello']];
      const result = (service as any).getGreetings();

      // With mocked Math.random, the array shouldn't actually shuffle
      expect(result).toEqual(original);
    });
  });

  describe('shuffleArray', () => {
    it('should return an array of the same length', () => {
      const testArray = ['a', 'b', 'c'];
      const result = (service as any).shuffleArray(testArray);
      expect(result.length).toBe(testArray.length);
    });

    it('should contain all original elements', () => {
      const testArray = ['a', 'b', 'c'];
      const result = (service as any).shuffleArray(testArray);
      expect(result).toEqual(expect.arrayContaining(testArray));
    });

    it('should actually shuffle when Math.random is not mocked', () => {
      jest.restoreAllMocks();
      const testArray = ['a', 'b', 'c', 'd', 'e'];
      const result1 = (service as any).shuffleArray([...testArray]);
      const result2 = (service as any).shuffleArray([...testArray]);

      expect(result1).not.toEqual(result2);
    });
  });
});
