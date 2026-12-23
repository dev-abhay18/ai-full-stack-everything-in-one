class BankAccount {

    #balance;

    constructor(initialBalance) {
        this.#balance = initialBalance;
    }

    deposit(amount) {

        if (!Number.isFinite(amount) || amount <= 0) {
            return "Enter a valid deposit amount";
        }

        this.#balance += amount;

        return "Money deposited successfully";
    }

    withdraw(amount) {

        if (!Number.isFinite(amount) || amount <= 0) {
            return "Enter a valid withdrawal amount";
        }

        if (amount > this.#balance) {
            return "Insufficient balance";
        }

        this.#balance -= amount;

        return "Withdrawal successful";
    }

    getBalance() {
        return this.#balance;
    }

}

let account = new BankAccount(1000);

let amountInput = document.getElementById("amount");
let balanceDisplay = document.getElementById("balance");
let message = document.getElementById("message");

function updateBalance() {
    balanceDisplay.textContent =
        "Balance: ₹" + account.getBalance();
}

document.getElementById("deposit")
.addEventListener("click", function() {

    let amount = Number(amountInput.value);

    message.textContent = account.deposit(amount);

    updateBalance();

    amountInput.value = "";

});

document.getElementById("withdraw")
.addEventListener("click", function() {

    let amount = Number(amountInput.value);

    message.textContent = account.withdraw(amount);

    updateBalance();

    amountInput.value = "";

});