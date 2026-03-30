// Cart array to store items
let cart = [];

// Handle page navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        
        // Show the target page
        const targetId = this.getAttribute('href').substring(1);
        document.getElementById(targetId).classList.add('active');
        
        // Update cart display if navigating to cart
        if (targetId === 'cart') {
            updateCartDisplay();
        }
        
        // Scroll to top
        window.scrollTo(0, 0);
    });
});

// Handle Add to Cart buttons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('a[href="#home"]').classList.add('active');
    document.getElementById('home').classList.add('active');
    
    // Add event listeners to all "Add to Cart" buttons
    attachAddToCartListeners();
});

function attachAddToCartListeners() {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get product information from the card
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            const productImage = productCard.querySelector('.product-image img').src;
            
            // Extract numeric price
            const priceValue = parseFloat(productPrice.replace('₱', ''));
            
            // Add to cart
            addToCart(productTitle, priceValue, productImage);
            
            // Show feedback
            this.textContent = 'Added!';
            this.style.backgroundColor = 'rgb(76, 175, 80)';
            
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.style.backgroundColor = 'rgb(92, 23, 86)';
            }, 1500);
        });
    });
}

function addToCart(title, price, image) {
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.title === title);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            title: title,
            price: price,
            quantity: 1,
            image: image
        });
    }
    
    console.log('Cart updated:', cart);
}

function updateCartDisplay() {
    const cartPage = document.getElementById('cart');
    
    if (cart.length === 0) {
        cartPage.innerHTML = `
            <section class="section-p1">
                <h2>Shopping Cart</h2>
                <div style="max-width: 900px; margin: 0 auto; text-align: center; padding: 50px;">
                    <p style="font-size: 1.1rem; color: #666;">Your cart is empty</p>
                    <a href="#shop"><button style="background-color: rgb(92, 23, 86); color: #fff; border: none; padding: 12px 30px; border-radius: 4px; cursor: pointer; font-weight: 600; margin-top: 20px;">Continue Shopping</button></a>
                </div>
            </section>
        `;
        return;
    }
    
    // Calculate totals
    let subtotal = 0;
    let tableRows = '';
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        tableRows += `
            <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 15px;">${item.title}</td>
                <td style="padding: 15px; text-align: center;">
                    <input type="number" value="${item.quantity}" min="1" class="quantity-input" data-index="${index}" style="width: 60px; padding: 5px; border: 1px solid #ddd; border-radius: 4px; text-align: center;">
                </td>
                <td style="padding: 15px; text-align: right;">₱${item.price.toFixed(2)}</td>
                <td style="padding: 15px; text-align: right;">₱${itemTotal.toFixed(2)}</td>
                <td style="padding: 15px; text-align: center;">
                    <button class="remove-item" data-index="${index}" style="background-color: #ff4444; color: #fff; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 0.85rem;">Remove</button>
                </td>
            </tr>
        `;
    });
    
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;
    
    cartPage.innerHTML = `
        <section class="section-p1">
            <h2>Shopping Cart</h2>
            <div style="max-width: 900px; margin: 0 auto;">
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
                    <thead>
                        <tr style="background-color: rgb(92, 23, 86); color: #fff;">
                            <th style="padding: 15px; text-align: left;">Product</th>
                            <th style="padding: 15px; text-align: center;">Quantity</th>
                            <th style="padding: 15px; text-align: right;">Price</th>
                            <th style="padding: 15px; text-align: right;">Total</th>
                            <th style="padding: 15px; text-align: center;">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRows}
                    </tbody>
                </table>

                <div style="text-align: right; max-width: 300px; margin-left: auto; background: #f9f9f9; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
                    <p style="margin-bottom: 10px; display: flex; justify-content: space-between;"><strong>Subtotal:</strong> ₱${subtotal.toFixed(2)}</p>
                    <p style="margin-bottom: 10px; display: flex; justify-content: space-between;"><strong>Shipping:</strong> <span style="color: rgb(92, 23, 86);">FREE</span></p>
                    <p style="margin-bottom: 20px; display: flex; justify-content: space-between; border-bottom: 2px solid #ddd; padding-bottom: 10px;"><strong>Tax (8%):</strong> ₱${tax.toFixed(2)}</p>
                    <p style="display: flex; justify-content: space-between; font-size: 1.2rem;"><strong style="color: rgb(92, 23, 86);">Total:</strong> <strong style="color: rgb(92, 23, 86);">₱${total.toFixed(2)}</strong></p>
                </div>

                <div style="margin-bottom: 30px; text-align: center;">
                    <button id="checkout-btn" style="background-color: rgb(92, 23, 86); color: #fff; border: none; padding: 15px 40px; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 1rem; margin-right: 10px;">Proceed to Checkout</button>
                    <a href="#shop"><button style="background-color: #666; color: #fff; border: none; padding: 15px 40px; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 1rem;">Continue Shopping</button></a>
                </div>
            </div>
        </section>
    `;
    
    // Attach event listeners to remove buttons
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            cart.splice(index, 1);
            updateCartDisplay();
        });
    });
    
    // Attach event listeners to quantity inputs
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const index = parseInt(this.getAttribute('data-index'));
            const newQuantity = parseInt(this.value);
            
            if (newQuantity > 0) {
                cart[index].quantity = newQuantity;
            } else {
                this.value = cart[index].quantity;
            }
            
            updateCartDisplay();
        });
    });
    
    // Checkout button
    document.getElementById('checkout-btn').addEventListener('click', function() {
        showCheckoutForm();
    });
}

function showCheckoutForm() {
    const cartPage = document.getElementById('cart');
    
    cartPage.innerHTML = `
        <section class="section-p1">
            <h2>Checkout</h2>
            <div style="max-width: 600px; margin: 0 auto;">
                <form id="checkout-form" style="background: #f9f9f9; padding: 30px; border-radius: 8px;">
                    <h3 style="margin-bottom: 20px; color: rgb(92, 23, 86);">Shipping Information</h3>
                    
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; color: rgb(92, 23, 86); font-weight: 600;">Full Name *</label>
                        <input type="text" id="fullname" required placeholder="Your Full Name" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Roboto', sans-serif;">
                    </div>

                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; color: rgb(92, 23, 86); font-weight: 600;">Email *</label>
                        <input type="email" id="email" required placeholder="your@email.com" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Roboto', sans-serif;">
                    </div>

                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; color: rgb(92, 23, 86); font-weight: 600;">Phone Number *</label>
                        <input type="tel" id="phone" required placeholder="+63 9XX XXX XXXX" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Roboto', sans-serif;">
                    </div>

                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; color: rgb(92, 23, 86); font-weight: 600;">Address *</label>
                        <input type="text" id="address" required placeholder="Street Address" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Roboto', sans-serif;">
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                        <div>
                            <label style="display: block; margin-bottom: 8px; color: rgb(92, 23, 86); font-weight: 600;">City *</label>
                            <input type="text" id="city" required placeholder="City" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Roboto', sans-serif;">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 8px; color: rgb(92, 23, 86); font-weight: 600;">Postal Code *</label>
                            <input type="text" id="postal" required placeholder="Postal Code" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Roboto', sans-serif;">
                        </div>
                    </div>

                    <hr style="margin: 30px 0; border: none; border-top: 2px solid #ddd;">

                    <h3 style="margin-bottom: 20px; color: rgb(92, 23, 86);">Payment Information</h3>

                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; color: rgb(92, 23, 86); font-weight: 600;">Card Number *</label>
                        <input type="text" id="cardnum" required placeholder="1234 5678 9012 3456" maxlength="19" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Roboto', sans-serif;">
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 30px;">
                        <div>
                            <label style="display: block; margin-bottom: 8px; color: rgb(92, 23, 86); font-weight: 600;">Expiry Date *</label>
                            <input type="text" id="expiry" required placeholder="MM/YY" maxlength="5" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Roboto', sans-serif;">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 8px; color: rgb(92, 23, 86); font-weight: 600;">CVV *</label>
                            <input type="text" id="cvv" required placeholder="123" maxlength="3" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 4px; font-family: 'Roboto', sans-serif;">
                        </div>
                    </div>

                    <div style="display: flex; gap: 15px;">
                        <button type="submit" style="flex: 1; background-color: rgb(92, 23, 86); color: #fff; border: none; padding: 15px; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 1rem;">Complete Purchase</button>
                        <button type="button" id="back-btn" style="flex: 1; background-color: #666; color: #fff; border: none; padding: 15px; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 1rem;">Back</button>
                    </div>
                </form>
            </div>
        </section>
    `;
    
    // Back button
    document.getElementById('back-btn').addEventListener('click', function() {
        updateCartDisplay();
    });
    
    // Form submission
    document.getElementById('checkout-form').addEventListener('submit', function(e) {
        e.preventDefault();
        processOrder();
    });
}

function processOrder() {
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const postal = document.getElementById('postal').value;
    const cardnum = document.getElementById('cardnum').value;
    const expiry = document.getElementById('expiry').value;
    const cvv = document.getElementById('cvv').value;
    
    // Validate card details (simple validation)
    if (!validateCard(cardnum, expiry, cvv)) {
        alert('Invalid card details. Please check and try again.');
        return;
    }
    
    // Prepare order data
    const orderData = {
        customer: {
            fullname: fullname,
            email: email,
            phone: phone,
            address: address,
            city: city,
            postal: postal
        },
        items: cart,
        total: calculateTotal()
    };
    
    // Send email via FormSubmit (free service - no backend needed)
    sendOrderEmail(orderData);
}

function validateCard(cardnum, expiry, cvv) {
    // Simple validation
    if (cardnum.replace(/\s/g, '').length !== 16) return false;
    if (cvv.length !== 3) return false;
    if (!expiry.match(/^\d{2}\/\d{2}$/)) return false;
    return true;
}

function calculateTotal() {
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    const tax = subtotal * 0.08;
    return subtotal + tax;
}

function sendOrderEmail(orderData) {
    // Using FormSubmit.co (free service - no backend needed)
    // OR using EmailJS (requires API key but free tier available)
    
    // Method 1: Using FormSubmit.co via fetch
    const emailContent = `
Order Confirmation for ${orderData.customer.fullname}

=== CUSTOMER INFORMATION ===
Name: ${orderData.customer.fullname}
Email: ${orderData.customer.email}
Phone: ${orderData.customer.phone}
Address: ${orderData.customer.address}
City: ${orderData.customer.city}
Postal Code: ${orderData.customer.postal}

=== ORDER ITEMS ===
${orderData.items.map(item => `${item.title} x${item.quantity} - ₱${(item.price * item.quantity).toFixed(2)}`).join('\n')}

=== ORDER SUMMARY ===
Total: ₱${orderData.total.toFixed(2)}

Thank you for your purchase at INKspire!
    `;
    
    // Using FormSubmit (replace email with yours)
    const formData = new FormData();
    formData.append('email', orderData.customer.email);
    formData.append('subject', `Order Confirmation - INKspire`);
    formData.append('message', emailContent);
    formData.append('_captcha', 'false');
    
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            showOrderConfirmation(orderData);
        } else {
            throw new Error('Email failed to send');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showOrderConfirmation(orderData); // Show confirmation anyway
        alert('Order placed! (Email confirmation pending)');
    });
}

function showOrderConfirmation(orderData) {
    const cartPage = document.getElementById('cart');
    
    let subtotal = 0;
    let itemsSummary = '';
    
    orderData.items.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        itemsSummary += `<p style="margin-bottom: 10px; display: flex; justify-content: space-between;"><span>${item.title} x${item.quantity}</span> <span>₱${itemTotal.toFixed(2)}</span></p>`;
    });
    
    const tax = subtotal * 0.08;
    
    cartPage.innerHTML = `
        <section class="section-p1">
            <div style="max-width: 600px; margin: 0 auto; text-align: center;">
                <div style="margin-bottom: 30px;">
                    <i class="fas fa-check-circle" style="font-size: 4rem; color: rgb(76, 175, 80); margin-bottom: 20px; display: block;"></i>
                    <h2 style="color: rgb(92, 23, 86); margin-bottom: 10px;">Order Confirmed!</h2>
                    <p style="color: #666; margin-bottom: 30px;">Thank you for your purchase. A confirmation email has been sent to <strong>${orderData.customer.email}</strong></p>
                </div>

                <div style="background: #f9f9f9; padding: 30px; border-radius: 8px; text-align: left; margin-bottom: 30px;">
                    <h3 style="color: rgb(92, 23, 86); margin-bottom: 20px; text-align: center;">Order Summary</h3>
                    
                    <div style="margin-bottom: 20px; border-bottom: 2px solid #ddd; padding-bottom: 20px;">
                        <h4 style="color: rgb(92, 23, 86); margin-bottom: 10px;">Items Ordered:</h4>
                        ${itemsSummary}
                    </div>

                    <div style="margin-bottom: 20px; border-bottom: 2px solid #ddd; padding-bottom: 20px;">
                        <h4 style="color: rgb(92, 23, 86); margin-bottom: 10px;">Delivery Address:</h4>
                        <p style="margin-bottom: 5px;">${orderData.customer.fullname}</p>
                        <p style="margin-bottom: 5px;">${orderData.customer.address}</p>
                        <p style="margin-bottom: 5px;">${orderData.customer.city}, ${orderData.customer.postal}</p>
                        <p>${orderData.customer.phone}</p>
                    </div>

                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <strong>Subtotal:</strong>
                        <strong>₱${subtotal.toFixed(2)}</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <strong>Shipping:</strong>
                        <strong style="color: rgb(92, 23, 86);">FREE</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 20px; border-bottom: 2px solid #ddd; padding-bottom: 20px;">
                        <strong>Tax (8%):</strong>
                        <strong>₱${tax.toFixed(2)}</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 1.2rem;">
                        <strong style="color: rgb(92, 23, 86);">Total Paid:</strong>
                        <strong style="color: rgb(92, 23, 86);">₱${orderData.total.toFixed(2)}</strong>
                    </div>
                </div>

                <p style="color: #666; margin-bottom: 30px;">You will receive your order within 3-5 business days. For any inquiries, contact us at hello@inkspire.com</p>

                <a href="#home"><button style="background-color: rgb(92, 23, 86); color: #fff; border: none; padding: 15px 40px; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 1rem;">Continue Shopping</button></a>
            </div>
        </section>
    `;
    
    // Clear cart after successful order
    cart = [];
}