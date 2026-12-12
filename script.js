
// QUESTION 1: EVEN NUMBERS

function showEvenNumbers() {

    let result = "";

    for (let i = 1; i <= 100; i++) {

        if (i % 2 === 0) {
            result += i + " ";
        }

    }

    document.getElementById("evenResult").innerText = result;
}


// QUESTION 2: CALCULATOR USING SWITCH

function calculator(n1, n2, operator) {

    switch (operator) {

        case "+":
            return n1 + n2;

        case "-":
            return n1 - n2;

        case "*":
            return n1 * n2;

        case "/":
            if (n2 === 0) {
                return "Cannot divide by zero";
            }
            return n1 / n2;

        default:
            return "Invalid operator";
    }
}

function calculate() {

    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;

    if (
        document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === ""
    ) {
        document.getElementById("calculatorResult").innerText =
            "Please enter both numbers.";
        return;
    }

    let answer = calculator(n1, n2, operator);

    document.getElementById("calculatorResult").innerText =
        "Result: " + answer;
}


// QUESTION 3: TAX CALCULATOR

function findTax(salary) {

    if (!Number.isFinite(salary) || salary <= 0) {
        return "Please enter a valid salary.";
    }

    let taxRate;

    switch (true) {

        case (salary <= 500000):
            taxRate = 0;
            break;

        case (salary <= 1000000):
            taxRate = 10;
            break;

        case (salary <= 1500000):
            taxRate = 20;
            break;

        default:
            taxRate = 30;
    }

    let tax = salary * taxRate / 100;

    return "Tax Rate: " + taxRate + "%" +
           " | Tax Amount: ₹" + tax;
}

function calculateTax() {

    let salaryInput = document.getElementById("salary").value;

    if (salaryInput === "") {
        document.getElementById("taxResult").innerText =
            "Please enter your salary.";
        return;
    }

    let salary = Number(salaryInput);

    document.getElementById("taxResult").innerText =
        findTax(salary);
}


// QUESTION 4: SUM OF PRODUCTS OF CORRESPONDING DIGITS

function findDigitProductSum(n1, n2) {

    n1 = Math.abs(Math.trunc(n1));
    n2 = Math.abs(Math.trunc(n2));

    let sum = 0;

    while (n1 > 0 || n2 > 0) {

        let digit1 = n1 % 10;
        let digit2 = n2 % 10;

        sum = sum + (digit1 * digit2);

        n1 = Math.floor(n1 / 10);
        n2 = Math.floor(n2 / 10);

    }

    return sum;
}

function calculateDigitSum() {

    let value1 = document.getElementById("digit1").value;
    let value2 = document.getElementById("digit2").value;

    if (value1 === "" || value2 === "") {
        document.getElementById("digitResult").innerText =
            "Please enter both numbers.";
        return;
    }

    let n1 = Number(value1);
    let n2 = Number(value2);

    if (!Number.isSafeInteger(n1) || !Number.isSafeInteger(n2)) {
        document.getElementById("digitResult").innerText =
            "Please enter valid integers.";
        return;
    }

    let answer = findDigitProductSum(n1, n2);

    document.getElementById("digitResult").innerText =
        "Sum of digit products: " + answer;
}
