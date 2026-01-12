function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return Math.abs(a);
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

function calc() {
  const x = Number(a.value),
    y = Number(b.value);
  if (isNaN(x) || isNaN(y)) {
    gcdResult.textContent = "Invalid input";
    gcdResult.classList.add("error");
    return;
  }
  gcdResult.classList.remove("error");
  gcdResult.textContent = `GCD: ${gcd(x, y)}, LCM: ${lcm(x, y)}`;
}

function factorize() {
  let n = Number(factInput.value);
  if (isNaN(n) || n < 2) {
    factResult.textContent = "Invalid number";
    factResult.classList.add("error");
    return;
  }

  const factors = [];
  for (let i = 2; i <= Math.sqrt(n); i++) {
    while (n % i === 0) {
      factors.push(i);
      n /= i;
    }
  }
  if (n > 1) factors.push(n);
  factResult.classList.remove("error");
  factResult.textContent = `Prime factors: ${factors.join("*")}`;
}
