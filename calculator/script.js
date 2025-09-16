// Modern Pink Calculator Functionality

const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let current = '0';
let operator = null;
let operand = null;
let waitingForOperand = false;
let error = false;

// Utility functions
function updateDisplay(value, animate = true) {
  display.textContent = value;
  if (animate) {
    display.classList.remove('animate');
    void display.offsetWidth; // trigger reflow
    display.classList.add('animate');
  }
}

function resetCalculator() {
  current = '0';
  operator = null;
  operand = null;
  waitingForOperand = false;
  error = false;
  updateDisplay(current);
}

function clearEntry() {
  if (error) {
    resetCalculator();
    return;
  }
  current = '0';
  updateDisplay(current);
}

function inputNumber(num) {
  if (error) return;
  if (waitingForOperand) {
    current = num === '.' ? '0.' : num;
    waitingForOperand = false;
  } else {
    if (num === '.' && current.includes('.')) return;
    if (current === '0' && num !== '.') {
      current = num;
    } else {
      current += num;
    }
  }
  updateDisplay(current);
}

function inputOperator(op) {
  if (error) return;
  if (operator && !waitingForOperand) {
    calculate();
  }
  operand = parseFloat(current);
  operator = op;
  waitingForOperand = true;
}

function calculate() {
  if (error || operator === null || waitingForOperand) return;
  let result;
  const prev = operand;
  const next = parseFloat(current);

  switch (operator) {
    case '+':
      result = prev + next;
      break;
    case '-':
      result = prev - next;
      break;
    case '×':
      result = prev * next;
      break;
    case '÷':
      if (next === 0) {
        error = true;
        updateDisplay('Error', true);
        return;
      }
      result = prev / next;
      break;
    default:
      return;
  }
  current = String(Number(result.toPrecision(12)));
  operator = null;
  operand = null;
  waitingForOperand = false;
  updateDisplay(current);
}

function handleButton(e) {
  const btn = e.target;
  if (btn.classList.contains('btn--number')) {
    inputNumber(btn.dataset.number);
  } else if (btn.classList.contains('btn--operator')) {
    inputOperator(btn.dataset.operator);
  } else if (btn.classList.contains('btn--equals')) {
    calculate();
  } else if (btn.id === 'all-clear') {
    resetCalculator();
  } else if (btn.id === 'clear') {
    clearEntry();
  }
  animateButton(btn);
}

function animateButton(btn) {
  btn.classList.add('active');
  setTimeout(() => btn.classList.remove('active'), 120);
}

// Keyboard support
function handleKey(e) {
  if (e.repeat) return;
  const key = e.key;
  if (/\d/.test(key)) {
    inputNumber(key);
    animateBtnByLabel(key);
  } else if (key === '.') {
    inputNumber('.');
    animateBtnByLabel('.');
  } else if (key === '+' || key === '-') {
    inputOperator(key);
    animateBtnByLabel(key);
  } else if (key === '*' || key === 'x' || key === 'X') {
    inputOperator('×');
    animateBtnByLabel('×');
  } else if (key === '/' || key === '÷') {
    inputOperator('÷');
    animateBtnByLabel('÷');
  } else if (key === 'Enter' || key === '=') {
    calculate();
    animateBtnByLabel('=');
  } else if (key === 'Backspace') {
    clearEntry();
    animateBtnByLabel('C');
  } else if (key.toLowerCase() === 'a') {
    resetCalculator();
    animateBtnByLabel('AC');
  }
}

function animateBtnByLabel(label) {
  const btn = Array.from(buttons).find(b => 
    b.textContent.trim().toLowerCase() === label.toLowerCase()
  );
  if (btn) animateButton(btn);
}

// Button event listeners
buttons.forEach(btn => btn.addEventListener('click', handleButton));
window.addEventListener('keydown', handleKey);

// Display animation
display.addEventListener('animationend', () => {
  display.classList.remove('animate');
});

// Initial state
resetCalculator();