// State variables to keep track of the calculator's memory
let firstOperand = null;
let currentOperator = null;
let waitingForSecondOperand = false;

const display = document.getElementById("display");

// Core math functions
function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  if (num2 === 0) {
    return "Math Error";
  }
  return num1 / num2;
}

// The operate function routes to the correct math function
function operate(operator, num1, num2) {
  switch (operator) {
    case "+":
      return add(num1, num2);
    case "-":
      return subtract(num1, num2);
    case "*":
      return multiply(num1, num2);
    case "/":
      return divide(num1, num2);
    default:
      return null;
  }
}

// Updates the screen and handles rounding long decimals
function updateDisplay(value) {
  if (typeof value === "number") {
    // Round to 12 significant digits to prevent overflow
    value = parseFloat(value.toPrecision(12)).toString();
  }
  display.textContent = value;
}

// Handles clicking number buttons
function inputDigit(digit) {
  if (waitingForSecondOperand) {
    display.textContent = digit;
    waitingForSecondOperand = false;
  } else {
    // Replace '0' if it's the first digit, otherwise append
    display.textContent =
      display.textContent === "0" ? digit : display.textContent + digit;
  }
}

// Handles clicking the decimal button
function inputDecimal() {
  if (waitingForSecondOperand) {
    display.textContent = "0.";
    waitingForSecondOperand = false;
    return;
  }
  // Prevent multiple decimals
  if (!display.textContent.includes(".")) {
    display.textContent += ".";
  }
}

// Handles clicking operator buttons
function handleOperator(nextOperator) {
  const inputValue = parseFloat(display.textContent);

  // If an operator is pressed twice in a row, just update the operator
  if (currentOperator && waitingForSecondOperand) {
    currentOperator = nextOperator;
    return;
  }

  // If it's the first number, just store it
  if (firstOperand === null) {
    firstOperand = inputValue;
  }
  // If we already have a first number and an operator, calculate the result
  else if (currentOperator) {
    const result = operate(currentOperator, firstOperand, inputValue);
    updateDisplay(result);
    firstOperand = result;
  }

  waitingForSecondOperand = true;
  currentOperator = nextOperator;
}

// Handles the equals button
function calculate() {
  if (currentOperator === null || waitingForSecondOperand) return;

  const inputValue = parseFloat(display.textContent);
  const result = operate(currentOperator, firstOperand, inputValue);

  updateDisplay(result);
  firstOperand = result;
  currentOperator = null;
  waitingForSecondOperand = true;
}

// Handles the clear button
function clearCalculator() {
  firstOperand = null;
  currentOperator = null;
  waitingForSecondOperand = false;
  updateDisplay("0");
}

// Event Listeners for buttons
document.querySelectorAll(".number").forEach((button) => {
  button.addEventListener("click", () => inputDigit(button.textContent));
});

document.getElementById("decimal").addEventListener("click", inputDecimal);

document.querySelectorAll(".operator").forEach((button) => {
  if (button.id !== "equals") {
    button.addEventListener("click", () => handleOperator(button.textContent));
  }
});

document.getElementById("equals").addEventListener("click", calculate);
document.getElementById("clear").addEventListener("click", clearCalculator);
