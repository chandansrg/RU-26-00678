const firstInput = document.getElementById('first-number');
const secondInput = document.getElementById('second-number');
const resultBox = document.getElementById('result');
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { if (b === 0) return 'Cannot divide by zero.'; return a / b; }
function calculate(operation) {
  if (firstInput.value === '' || secondInput.value === '') { resultBox.textContent = 'Please enter both numbers first.'; return; }
  const first = Number(firstInput.value);
  const second = Number(secondInput.value);
  let answer;
  if (operation === 'add') answer = add(first, second);
  else if (operation === 'subtract') answer = subtract(first, second);
  else if (operation === 'multiply') answer = multiply(first, second);
  else if (operation === 'divide') answer = divide(first, second);
  resultBox.textContent = `Result: ${answer}`;
}
document.querySelectorAll('[data-operation]').forEach((button) => {
  button.addEventListener('click', () => calculate(button.dataset.operation));
});
