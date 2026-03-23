const { reverse, capitalize, isPalindrome } = require('../src/stringUtils');

describe('StringUtils', () => {
  describe('reverse', () => {
    test('should reverse a string', () => {
      expect(reverse('hello')).toBe('olleh');
    });

    test('should handle empty string', () => {
      expect(reverse('')).toBe('');
    });
  });

  describe('capitalize', () => {
    test('should capitalize first letter', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    test('should lowercase rest of string', () => {
      expect(capitalize('HELLO')).toBe('Hello');
    });

    test('should handle empty string', () => {
      expect(capitalize('')).toBe('');
    });
  });

  describe('isPalindrome', () => {
    test('should return true for palindrome', () => {
      expect(isPalindrome('racecar')).toBe(true);
    });

    test('should return false for non-palindrome', () => {
      expect(isPalindrome('hello')).toBe(false);
    });

    test('should ignore case and non-alphanumeric', () => {
      expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
    });
  });
});
