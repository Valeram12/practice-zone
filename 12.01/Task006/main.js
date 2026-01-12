function getMaxElmHavingNegBrother(arrOfInt) {
  const set = new Set(arrOfInt);
  let max = null;

  for (let n of arrOfInt) {
    if (n > 0 && set.has(-n)) {
      if (max === null || n > max) {
        max = n;
      }
    }
  }
  return max;
}

function run() {
  const result = document.getElementById("result");
  const input = document.getElementById("input").value.trim();

  if (!input) {
    result.textContent = "Input is empty";
    result.className = "error";
    return;
  }

  const arr = input.split(",").map((x) => x.trim());

  if (arr.some((x) => x === "" || isNaN(x))) {
    result.textContent = "Invalid input";
    result.className = "error";
    return;
  }

  const numbers = arr.map(Number);
  const max = getMaxElmHavingNegBrother(numbers);

  result.className = "";
  result.textContent =
    max === null ? "No element has a negative brother" : "Result: " + max;
}
