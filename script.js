let expression = "";

const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.innerText;

        if (value === "C") {
            clearAll();
        }
        else if (value === "⌫") {
            backspace();
        }
        else if (value === "=") {
            calculate();
        }
        else {
            append(value);
        }
    });
});

function append(value) {
    if (value === "×") value = "*";
    if (value === "÷") value = "/";

    expression += value;
    expressionDisplay.innerText = expression;
}

function clearAll() {
    expression = "";
    expressionDisplay.innerText = "";
    resultDisplay.innerText = "0";
}

function backspace() {
    expression = expression.slice(0, -1);
    expressionDisplay.innerText = expression;
}

function calculate() {
    try {
        if (!/^[0-9+\-*/.]+$/.test(expression)) {
            throw "Invalid";
        }
        let result = Function("return " + expression)();
        resultDisplay.innerText = result;
    } catch {
        resultDisplay.innerText = "Error";
    }
}
