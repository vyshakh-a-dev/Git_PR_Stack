const countDisplay = document.getElementById("count");
const incrementButton = document.getElementById("inc");
const decrementButton = document.getElementById("dec");
let count = 0;

incrementButton.addEventListener("click", () => {
  count += 1;
  countDisplay.textContent = String(count);
});

decrementButton.addEventListener("click", () => {
  count -= 1;
  countDisplay.textContent = String(count);
});
