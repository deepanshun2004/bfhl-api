function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

module.exports = function(arr) {
  return arr.reduce((a, b) => gcd(a, b));
};
