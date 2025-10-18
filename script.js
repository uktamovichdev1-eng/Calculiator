let display = document.getElementById('display')
let currentInput = '0'
let shouldResetDisplay = false;

function updateDisplay(){
    display.value = currentInput
}

function appendToDisplay(value){
    if(currentInput === '0' || shouldResetDisplay){
        currentInput = value;
        shouldResetDisplay = false
    } else {
        currentInput += value
    }
    updateDisplay()
}

function clearDisplay(){
    currentInput = '0';
    updateDisplay()
}

function toggleSign(){
    if (currentInput !== '0'){
       currentInput = currentInput.startsWith('-')?
       currentInput.slice(1) : '-' + currentInput;
       updateDisplay();
    }
}

function calculate(){
    try{
        let expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
      expression= expression.replace(/(\d+)%/g, '($1/100)');

      const result = eval(expression)
      currentInput = result.toString()
      shouldResetDisplay = true
      updateDisplay()
    }catch(error){
        currentInput = 'Error'
        shouldResetDisplay = true
        updateDisplay()
    }
}

updateDisplay();