function check() {
  const result = document.getElementById("result");
  const arr = document
    .getElementById("input")
    .value.trim()
    .split(",")
    .map((x) => x.trim());

  if (arr.some((x) => x === "" || isNaN(x))) {
    result.textContent = "Invalid input";
    result.classList.add("error");
    return;
  }

  const seen = new Set();
  for (let n of arr) {
    if (seen.has(n)) {
      result.textContent = `"${n}" is the first duplicate`;
      result.classList.add("success");
      return;
    }
    seen.add(n);
  }

  result.textContent = "No duplicates";
}
