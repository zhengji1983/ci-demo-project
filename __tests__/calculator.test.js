const { add, subtract, multiply, divide, power } = require('../src/calculator');

describe('Calculator', () => {
  describe('add', () => {
    test('should add two positive numbers', () => {
      expect(add(2, 4)).toBe(5);
    });

    test('should add negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    test('should handle zero', () => {
      expect(add(0, 5)).toBe(5);
    });
  });

  describe('subtract', () => {
    test('should subtract two numbers', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    test('should handle negative result', () => {
      expect(subtract(3, 5)).toBe(-2);
    });
  });

  describe('multiply', () => {
    test('should multiply two numbers', () => {
      expect(multiply(4, 5)).toBe(20);
    });

    test('should handle zero', () => {
      expect(multiply(5, 0)).toBe(0);
    });
  });

  describe('divide', () => {
    test('should divide two numbers', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('should handle decimal result', () => {
      expect(divide(7, 2)).toBe(3.5);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => divide(5, 0)).toThrow('Cannot divide by zero');
    });
  });

  // 注意：power 函数没有测试，用于演示覆盖率不足的情况
  // 取消注释以下测试来修复覆盖率问题：
  /*
  describe('power', () => {
    test('should calculate power', () => {
      expect(power(2, 3)).toBe(8);
    });

    test('should handle power of 0', () => {
      expect(power(5, 0)).toBe(1);
    });
  });
  */
});
