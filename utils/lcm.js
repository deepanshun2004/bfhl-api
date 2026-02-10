function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

module.exports = function(arr) {
  return arr.reduce((a, b) => lcm(a, b));
};
