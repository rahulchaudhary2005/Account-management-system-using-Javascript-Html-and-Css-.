
let balance = 0;


function addAmount() {
    const amountInput = document.getElementById("amount");
    const message = document.getElementById("message");
    const amount = parseFloat(amountInput.value);

    if (amount > 0) {
        balance += amount;
        message.textContent = `₹${amount} added successfully.`;
        message.style.color = "green";
    } else {
        message.textContent = "Please enter a valid amount to add.";
        message.style.color = "red";
    }

     amountInput.value = ""; 
}


function withdrawAmount() {
    const amountInput = document.getElementById("amount");
    const message = document.getElementById("message");
    const amount = parseFloat(amountInput.value);

    if (amount > 0) {
        if (amount <= balance) {
            balance -= amount;
            message.textContent = `₹${amount} withdrawn successfully.`;
            message.style.color = "green";
        } else {
            message.textContent = "Insufficient balance.";
            message.style.color = "red";
        }
    } else {
        message.textContent = "Please enter a valid amount to withdraw.";
        message.style.color = "red";
    }

    amountInput.value = ""; 
}


function showBalance() {
    const display = document.getElementById("presentAmount");
    display.textContent = `₹${balance}`;
}
