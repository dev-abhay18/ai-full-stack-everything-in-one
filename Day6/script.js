
function getNumbers() {

    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);

    return { a, b };
}

function showResult(value) {
    document.getElementById("result").textContent =
        "Result: " + value;
}

function add() {
    const { a, b } = getNumbers();
    showResult(a + b);
}

function subtract() {
    const { a, b } = getNumbers();
    showResult(a - b);
}

function multiply() {
    const { a, b } = getNumbers();
    showResult(a * b);
}

function divide() {
    const { a, b } = getNumbers();

    if (b === 0) {
        showResult("Cannot divide by zero");
        return;
    }

    showResult(a / b);
}
