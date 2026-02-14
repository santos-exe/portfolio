// Existing form handler and theme toggle...

// Modal functionality
const modal = document.getElementById('calculator-modal');
const openBtn = document.getElementById('open-calculator');
const closeBtn = document.querySelector('.close');

// Open modal
openBtn.addEventListener('click', () => {
  modal.style.display = 'block';
});

// Close modal
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});

// Calculator logic (from previous response)
const display = document.getElementById('display');
let currentInput = '0';
let operator = null;
let previousInput = null;
let waitingForNewInput = false;

function updateDisplay() {
  display.textContent = currentInput;
}

document.querySelectorAll('.number').forEach(button => {
  button.addEventListener('click', () => {
    if (waitingForNewInput) {
      currentInput = button.id;
      waitingForNewInput = false;
    } else {
      currentInput = currentInput === '0' ? button.id : currentInput + button.id;
    }
    updateDisplay();
  });
});

document.querySelectorAll('.operator').forEach(button => {
  button.addEventListener('click', () => {
    if (operator && !waitingForNewInput) {
      calculate();
    }
    operator = button.id;
    previousInput = currentInput;
    waitingForNewInput = true;
  });
});

document.getElementById('equals').addEventListener('click', () => {
  if (operator) {
    calculate();
    operator = null;
  }
});

document.getElementById('clear').addEventListener('click', () => {
  currentInput = '0';
  operator = null;
  previousInput = null;
  waitingForNewInput = false;
  updateDisplay();
});

document.getElementById('backspace').addEventListener('click', () => {
  currentInput = currentInput.slice(0, -1) || '0';
  updateDisplay();
});

function calculate() {
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  let result;

  switch (operator) {
    case 'add':
      result = prev + current;
      break;
    case 'subtract':
      result = prev - current;
      break;
    case 'multiply':
      result = prev * current;
      break;
    case 'divide':
      result = current !== 0 ? prev / current : 'Error';
      break;
    default:
      return;
  }

  currentInput = result.toString();
  waitingForNewInput = true;
  updateDisplay();
}

updateDisplay(); // Initial display