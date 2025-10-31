let calculator = function() {

    let display = document.querySelector('.calc__input');
    let buttons = document.querySelectorAll('.calculator__btns button');
    
    let currentInput = '0';
    let previousInput = '';
    let operator = null;
    let resetDisplay = false;
    
    display.value = currentInput;
    
    buttons.forEach(function(button) {
        button.addEventListener('click', function() {
            let buttonNum = this.textContent;
            
            if (this.classList.contains('btn__number') && buttonNum !== '.') {
                inputNum(buttonNum);
            } else if (['+', '-', 'x', '÷'].includes(buttonNum)) {
                contactOperator(buttonNum);
            } else if (buttonNum === '=') {
                calcResult();
            } else if (buttonNum === 'C') {
                clearCalc();
            } else if (buttonNum === '+/-') {
                toggleSign();
            } else if (buttonNum === '%') {
                calcPerc();
            }
            
            updateDisplay();
        });
    });

    function inputNum(number) {
        if (resetDisplay) {
            currentInput = number;
            resetDisplay = false;
        } else {
            currentInput = currentInput === '0' ? number : currentInput + number;
        }
    }
    
    function contactOperator(value) {
        let inputValue = parseFloat(currentInput);
        
        if (operator !== null && !resetDisplay) {
            calcResult();
        }
        
        previousInput = currentInput;
        operator = value;
        resetDisplay = true;
    }
    
    function calcResult() {
        if (operator === null ||  resetDisplay) return;
        
        let previousValue = parseFloat(previousInput);
        let currentValue = parseFloat(currentInput);
        
        if (isNaN(previousValue) || isNaN(currentValue)) return;
        
        let result;
        switch (operator) {
            case '+':
                result = previousValue + currentValue;
            break;
            case '-':
                result = previousValue - currentValue;
            break;
            case 'x':
                result = previousValue * currentValue;
            break;
            case '÷':
                if (currentValue === 0) {
                    alert('Ошибка!');
                    clearCalc();
                    return;
                }
                result = previousValue / currentValue;
            break;
            default:
                return;
        }
        
        currentInput = result.toString();
        operator = null;
        previousInput = '';
        resetDisplay = true;
    }

    function clearCalc() {
        currentInput = '0';
        previousInput = '';
        operator = null;
        resetDisplay = false;
    }
    
    function toggleSign() {
        currentInput = (parseFloat(currentInput) * -1).toString();
    }
    
    function calcPerc() {
        currentInput = (parseFloat(currentInput) / 100).toString();
    }
    
    function updateDisplay() {
        display.value = currentInput;
    }
};

calculator();