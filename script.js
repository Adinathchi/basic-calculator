/* Simple calculator logic */
(function(){
  const display = document.getElementById('display');
  let first = null;
  let operator = null;
  let waitingForSecond = false;
  let current = '0';

  function updateDisplay(){
    display.textContent = current;
  }

  function inputDigit(d){
    if(waitingForSecond){
      current = d === '.' ? '0.' : d;
      waitingForSecond = false;
    } else {
      if(d === '.' && current.includes('.')) return;
      current = current === '0' && d !== '.' ? d : current + d;
    }
    updateDisplay();
  }

  function handleOperator(nextOp){
    const inputValue = parseFloat(current);
    if(operator && waitingForSecond){
      operator = nextOp; // change operator
      return;
    }
    if(first == null){
      first = inputValue;
    } else if(operator){
      const result = performCalculation[operator](first, inputValue);
      current = `${parseFloat(result.toFixed(12))}`;
      first = parseFloat(current);
    }
    waitingForSecond = true;
    operator = nextOp === '=' ? null : nextOp;
    updateDisplay();
  }

  const performCalculation = {
    '/': (a,b) => b === 0 ? Infinity : a / b,
    '*': (a,b) => a * b,
    '+': (a,b) => a + b,
    '-': (a,b) => a - b,
    '=': (a,b) => b
  };

  function clearAll(){
    first = null;
    operator = null;
    waitingForSecond = false;
    current = '0';
    updateDisplay();
  }

  function toggleNeg(){
    if(current === '0') return;
    current = current.startsWith('-') ? current.slice(1) : '-' + current;
    updateDisplay();
  }

  function percent(){
    current = `${parseFloat(current) / 100}`;
    updateDisplay();
  }

  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const num = btn.getAttribute('data-number');
      const action = btn.getAttribute('data-action');
      if(num !== null){
        inputDigit(num);
        return;
      }
      if(action){
        if(action === 'clear'){ clearAll(); return; }
        if(action === 'neg'){ toggleNeg(); return; }
        if(action === 'percent'){ percent(); return; }
        handleOperator(action);
      }
    });
  });

  // Keyboard support
  window.addEventListener('keydown', (e) => {
    if((e.key >= '0' && e.key <= '9') || e.key === '.'){
      inputDigit(e.key);
    } else if(['+','-','*','/'].includes(e.key)){
      handleOperator(e.key);
    } else if(e.key === 'Enter' || e.key === '='){
      handleOperator('=');
    } else if(e.key === 'Backspace'){
      if(current.length > 1) current = current.slice(0,-1);
      else current = '0';
      updateDisplay();
    } else if(e.key === 'Escape'){
      clearAll();
    }
  });

  // initial
  updateDisplay();
})();
