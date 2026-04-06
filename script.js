// ===== STATE VARIABLES =====
let currentInput = "0";
let previousInput = "";
let selectedOperator = "";
let shouldResetDisplay = false;

// ===== DOM REFERENCES =====
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

// ===== OPERATOR SYMBOLS =====
function getOperatorSymbol(op) {
  switch (op) {
    case "add": return "+";
    case "subtract": return "−";
    case "multiply": return "×";
    case "divide": return "÷";
    case "power": return "^";
    default: return "";
  }
}

// ===== UPDATE DISPLAY =====
function updateDisplay(value) {
  display.textContent = value;
}

// ===== HANDLE NUMBER INPUT =====
function handleNumber(value) {
  if (currentInput === "0" || shouldResetDisplay) {
    currentInput = value;
    shouldResetDisplay = false;
  } else {
    currentInput += value;
  }
  updateDisplay(currentInput);
}

// ===== HANDLE DECIMAL =====
function handleDecimal() {
  if (shouldResetDisplay) {
    currentInput = "0.";
    shouldResetDisplay = false;
  } else if (!currentInput.includes(".")) {
    currentInput += ".";
  }
  updateDisplay(currentInput);
}

// ===== HANDLE OPERATOR =====
function handleOperator(operator) {
  var num = parseFloat(currentInput);
  if (previousInput !== "" && selectedOperator && !shouldResetDisplay) {
    num = calculate(parseFloat(previousInput), num, selectedOperator);
    if (num === null) return;
    updateDisplay(num);
  }
  previousInput = String(num);
  selectedOperator = operator;
  shouldResetDisplay = true;
}

// ===== CALCULATE =====
function calculate(a, b, operator) {
  var result;
  switch (operator) {
    case "add":
      result = a + b;
      break;
    case "subtract":
      result = a - b;
      break;
    case "multiply":
      result = a * b;
      break;
    case "divide":
      if (b === 0) {
        showError();
        return null;
      }
      result = a / b;
      break;
    case "power":
      result = Math.pow(a, b);
      break;
    default:
      return b;
  }
  return parseFloat(result.toPrecision(12));
}

// ===== HANDLE EQUALS =====
function handleEquals() {
  if (selectedOperator && previousInput !== "") {
    var num = parseFloat(currentInput);
    var prev = parseFloat(previousInput);
    var symbol = getOperatorSymbol(selectedOperator);
    var result = calculate(prev, num, selectedOperator);
    if (result === null) return;

    // Show full expression: e.g. "2−3=−1"
    var expression = previousInput + symbol + currentInput + "=" + result;
    updateDisplay(expression);

    currentInput = String(result);
    previousInput = "";
    selectedOperator = "";
    shouldResetDisplay = true;
  }
}

// ===== HANDLE SCIENTIFIC FUNCTIONS =====
function handleScientific(action) {
  var num = parseFloat(currentInput);
  var result;

  switch (action) {
    case "sin":
      result = Math.sin(num * Math.PI / 180);
      break;
    case "cos":
      result = Math.cos(num * Math.PI / 180);
      break;
    case "tan":
      if (num % 180 === 90) {
        showError();
        return;
      }
      result = Math.tan(num * Math.PI / 180);
      break;
    case "log":
      if (num <= 0) {
        showError();
        return;
      }
      result = Math.log10(num);
      break;
    case "ln":
      if (num <= 0) {
        showError();
        return;
      }
      result = Math.log(num);
      break;
    case "sqrt":
      if (num < 0) {
        showError();
        return;
      }
      result = Math.sqrt(num);
      break;
    case "percent":
      result = num / 100;
      break;
    case "pi":
      result = Math.PI;
      break;
    case "euler":
      result = Math.E;
      break;
    default:
      return;
  }

  currentInput = String(parseFloat(result.toPrecision(12)));
  shouldResetDisplay = true;
  updateDisplay(currentInput);
}

// ===== HANDLE CLEAR =====
function handleClear() {
  currentInput = "0";
  previousInput = "";
  selectedOperator = "";
  shouldResetDisplay = false;
  updateDisplay("0");
}

// ===== HANDLE BACKSPACE =====
function handleBackspace() {
  if (shouldResetDisplay || currentInput === "Error") {
    handleClear();
    return;
  }
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }
  updateDisplay(currentInput);
}

// ===== SHOW ERROR ON DISPLAY =====
function showError() {
  currentInput = "0";
  previousInput = "";
  selectedOperator = "";
  shouldResetDisplay = true;
  updateDisplay("Error");
}

// ===== EVENT LISTENERS =====
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    var value = button.getAttribute("data-value");
    var action = button.getAttribute("data-action");

    if (display.textContent === "Error" && action !== "clear") {
      handleClear();
    }

    if (value) {
      handleNumber(value);
    } else if (action) {
      switch (action) {
        case "add":
        case "subtract":
        case "multiply":
        case "divide":
          handleOperator(action);
          break;
        case "power":
          handleOperator("power");
          break;
        case "equals":
          handleEquals();
          break;
        case "clear":
          handleClear();
          break;
        case "backspace":
          handleBackspace();
          break;
        case "decimal":
          handleDecimal();
          break;
        case "sin":
        case "cos":
        case "tan":
        case "log":
        case "ln":
        case "sqrt":
        case "percent":
        case "pi":
        case "euler":
          handleScientific(action);
          break;
      }
    }
  });
});
