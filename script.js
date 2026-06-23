const display = document.getElementById('display');
const expressionLine = document.getElementById('expression');
let justEvaluated = false;

document.querySelectorAll('.key').forEach((button) => {
  button.addEventListener('click', () => handleKey(button));
});

function handleKey(button) {
  const { action, value } = button.dataset;

  if (action === 'clear') {
    display.value = '';
    expressionLine.textContent = '';
    justEvaluated = false;
    return;
  }

  if (action === 'delete') {
    display.value = display.value.slice(0, -1);
    return;
  }

  if (action === 'equals') {
    calculate();
    return;
  }

  appendValue(value);
}

function appendValue(value) {
  if (justEvaluated) {
    display.value = '';
    expressionLine.textContent = '';
    justEvaluated = false;
  }
  display.value += value;
}

function calculate() {
  const expression = display.value.trim();
  if (!expression) return;

  try {
    const result = evaluateExpression(expression);
    expressionLine.textContent = expression;
    display.value = Number.isFinite(result) ? trimResult(result) : 'Error';
    display.classList.add('pop');
    setTimeout(() => display.classList.remove('pop'), 250);
    justEvaluated = true;
  } catch (err) {
    display.value = 'Error';
    justEvaluated = true;
  }
}

function trimResult(num) {
  return Math.round(num * 1e10) / 1e10;
}

function evaluateExpression(expression) {
  const tokens = expression.match(/(\d+\.?\d*)|[+\-*/]/g);
  if (!tokens) throw new Error('Invalid expression');

  if (tokens[0] === '-' || tokens[0] === '+') {
    tokens.unshift('0');
  }

  const pass1 = [];
  let i = 0;
  while (i < tokens.length) {
    const token = tokens[i];
    if (token === '*' || token === '/') {
      const prev = pass1.pop();
      const next = Number(tokens[i + 1]);
      pass1.push(token === '*' ? prev * next : prev / next);
      i += 2;
    } else {
      pass1.push(token === '+' || token === '-' ? token : Number(token));
      i += 1;
    }
  }

  let result = pass1[0];
  for (let j = 1; j < pass1.length; j += 2) {
    const operator = pass1[j];
    const next = pass1[j + 1];
    if (typeof next !== 'number') throw new Error('Invalid expression');
    result = operator === '+' ? result + next : result - next;
  }

  return result;
}

document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
    appendValue(e.key);
  } else if (['+', '-', '*', '/'].includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    calculate();
  } else if (e.key === 'Backspace') {
    display.value = display.value.slice(0, -1);
  } else if (e.key === 'Escape') {
    display.value = '';
    expressionLine.textContent = '';
    justEvaluated = false;
  }
});