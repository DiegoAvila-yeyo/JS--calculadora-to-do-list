const displayElement = document.getElementById('screen-result');

let operandA = null;
let operandB = null;
let operation = null;
let result = null;

 document.addEventListener('click', evento => {
    const target = evento.target;
    
    if (target.dataset.tipo === 'number') {
        appendNumber(target.dataset.valor);
    } else if (target.dataset.tipo === 'operator') {
        chooseOperator(target.dataset.valor);
    } else if (target.id === 'btn-clean') {
        clear();
    } else if (target.id === 'btn-equal') {
        calculate();
    }
 })


 function appendNumber (number){
    if (operation === null){
        if (operandA === null) {
            operandA = number;
        } else {
            operandA += number;
        }
        displayElement.textContent = operandA;
    } else {
        if (operandB === null) {
            operandB = number;
        } else {
            operandB += number;
        }
        displayElement.textContent = operandB
    }

 }

 function chooseOperator(op) {
    if(operandA !== null) {
        operation = op;
        displayElement.textContent = '';
    } else if (operandA === null) {
        displayElement.textContent = 'ERROR you did not select any number'
    }
 }

 function clear() {
            operandA = null;
            operandB = null;
            operation = null;


            displayElement.textContent = ''
        }
  function calculate() {
    const currentDisplayValue = displayElement.textContent;

    if (operandA === null || operation === null || currentDisplayValue === '') {
        return;
    }

    operandB = currentDisplayValue
    const num1 = parseFloat(operandA);
    const num2 = parseFloat(operandB);

    switch(operation) {
        case '+':
            result = num1 + num2;
            displayElement.textContent = result;
            
            break;

        case '-':
            result = num1 - num2;
            displayElement.textContent = result;
            break;
        case '*':
            result = num1 * num2;
            displayElement.textContent = result;
            break;
        case '/':
            if (num2 === 0) {
                result = 'error cannot divided by zero';
                displayElement.textContent = result
            } else {
                result = num1 / num2;
                displayElement.textContent = result
            }
            break;
                            
    }
    operandA = result.toString();
            operation = null;
            operandB = null;
  }      


