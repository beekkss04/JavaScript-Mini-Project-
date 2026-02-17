// Default selected currencies
let fromCurrency = "INR";
let toCurrency = "USD";

// Exchange rates (INR is base currency)
let rates = {
    INR: 1,
    USD: 1 / 83,
    EUR: 1 / 90
};

// Select FROM currency
function selectFrom(currency, button) {
    fromCurrency = currency;

    // Remove active class from all FROM buttons
    let buttons = document.querySelectorAll(".from-btn");
    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    // Add active class to clicked button
    button.classList.add("active");
}

// Select TO currency
function selectTo(currency, button) {
    toCurrency = currency;

    let buttons = document.querySelectorAll(".to-btn");
    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}

// Convert function
function convertMoney() {

    // Get amount from input box
    let amount = document.getElementById("amount").value;

    // If input is empty
    if (amount === "") {
        document.getElementById("result").innerText = "Please enter amount";
        return;
    }

    // Convert string to number
    amount = Number(amount);

    // Conversion formula
    let convertedAmount =
        amount * (rates[toCurrency] / rates[fromCurrency]);

    // Show result
    document.getElementById("result").innerText =
        amount + " " + fromCurrency +
        " = " + convertedAmount.toFixed(2) +
        " " + toCurrency;
}
