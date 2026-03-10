let cart = [];

function addItem(item) {
    cart.push(item);
    console.log(item + " added to cart");
}

function removeItem(item) {
    cart = cart.filter(i => i !== item);
    console.log(item + " removed from cart");
}

function viewCart() {
    console.log("Cart Items:", cart);
}

// Example usage
addItem("Laptop");
addItem("Phone");
viewCart();
removeItem("Phone");
viewCart();