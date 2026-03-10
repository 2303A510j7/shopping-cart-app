function validatePayment(cardNumber) {
    if(cardNumber.length === 16) {
        console.log("Payment Successful");
    } else {
        console.log("Invalid Card Number");
    }
}

validatePayment("1234567890123456");