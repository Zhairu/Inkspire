// script.js

// Cart functionality
let cart = [];

function addToCart(item) {
    cart.push(item);
    console.log(`${item} added to cart.`);
}

function removeFromCart(item) {
    const index = cart.indexOf(item);
    if (index > -1) {
        cart.splice(index, 1);
        console.log(`${item} removed from cart.`);
    } else {
        console.log(`${item} not found in cart.`);
    }
}

function viewCart() {
    console.log('Cart contents:', cart);
}

// Placeholder for sending email
function sendEmail() {
    // Email sending logic would go here
    console.log('Email sent to jumerogab@gmail.com');
}

// Shop Now button functionality
document.getElementById('shopNowButton').onclick = function() {
    window.location.href = '#shop'; // assuming the shop section has the id 'shop'
};

// Example usage
addToCart('Product 1');
viewCart();
sendEmail();
removeFromCart('Product 1');
viewCart();
