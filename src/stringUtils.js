/**
 * 字符串工具模块
 */

function reverse(str) {
  return str.split('').reverse().join('');
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === reverse(cleaned);
}

module.exports = {
  reverse,
  capitalize,
  isPalindrome
};
