const calculatorForm = document.querySelector('.calculator-form');
const n1 = document.querySelector('#n1');
const n2 = document.querySelector('#n2');
const operation = document.querySelector('#op');
const resultDisplay = document.querySelector('#result');
const btnClear = document.querySelector('#btn2');

calculatorForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const num1 = parseFloat(n1.value);
    const num2 = parseFloat(n2.value);
    let result;
    if (isNaN(num1) || isNaN(num2)) {
        resultDisplay.textContent = 'Please enter valid numbers.';
        return;
    }
    if (operation.value === "soma"){
        result = num1 + num2;
    }
    else if (operation.value === "subtracao"){
        result = num1 - num2;
    }
    else if (operation.value === "multiplicacao"){
        result = num1 * num2;
    }
    else if (operation.value === "divisao"){
        if (num2 === 0) {
            resultDisplay.textContent = 'Cannot divide by zero.';
            return;
        }
        result = num1 / num2;
    }
    resultDisplay.value = result;    


})
btnClear.addEventListener('click', () => {
    n1.value = '';
    n2.value = '';
    resultDisplay.value = '';
    operation.value = 'soma';
});