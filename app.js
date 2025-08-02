/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/
let currentValue = '';
let previousValue = '';
let operator = null;

/*------------------------ Cached Element References ------------------------*/
const calculator = document.querySelector('#calculator');
const displayEl = document.querySelector('.display');
const buttons = document.querySelectorAll('.button'); 

/*----------------------------- Event Listeners -----------------------------*/

calculator.addEventListener('click', (event) => {
  const target = event.target;
  const value = target.innerText;

  if (!target.classList.contains('button')) return;

  if (target.classList.contains('number')) {
    handleNumber(value);
  } else if (value === 'C') {
    clearAll();
  } else if (value === '=') {
    evaluate();
  } else if (target.classList.contains('operator')) {
    handleOperator(value);
  }
});


buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    
    console.log('Clicked:', event.target.innerText);
  });
});

/*-------------------------------- Functions --------------------------------*/
function handleNumber(num) {
  currentValue += num;
  updateDisplay(currentValue);
}

function handleOperator(op) {
  if (currentValue === '') return;
  if (previousValue !== '') {
    evaluate();
  }

  operator = op;
  previousValue = currentValue;
  currentValue = '';
}

function evaluate() {
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  if (isNaN(prev) || isNaN(current)) return;

  let result;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      result = prev / current;
      break;
    default:
      return;
  }

  currentValue = result.toString();
  operator = null;
  previousValue = '';
  updateDisplay(currentValue);
}

function clearAll() {
  currentValue = '';
  previousValue = '';
  operator = null;
  updateDisplay('');
}

function updateDisplay(content) {
  displayEl.textContent = content;
}
