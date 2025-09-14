// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Remove local cart management as it's handled by cart.js
    // const cartDisplay = document.querySelector('.shopping-cart');
    // let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // function updateCartDisplay() {
    //     let totalItems = 0;
    //     let totalPrice = 0;
    //     cart.forEach(item => {
    //         totalItems += item.quantity;
    //         totalPrice += item.price * item.quantity;
    //     });
    //     cartDisplay.textContent = `Shopping cart ${totalItems} items - $${totalPrice.toFixed(2)}`;
    //     localStorage.setItem('cart', JSON.stringify(cart));
    // }

    // function addToCart(product) {
    //     const existingItem = cart.find(item => item.id === product.id);
    //     if (existingItem) {
    //         existingItem.quantity += 1;
    //     } else {
    //         cart.push({ ...product, quantity: 1 });
    //     }
    //     updateCartDisplay();
    //     alert(`${product.name} added to cart!`);
    // }

    // Quick View Modal elements
    const quickViewModal = document.getElementById('quickViewModal');
    const modalCloseBtn = quickViewModal ? quickViewModal.querySelector('.close-button') : null;
    const modalImage = document.getElementById('modal-product-image');
    const modalTitle = document.getElementById('modal-product-title');
    const modalPrice = document.getElementById('modal-product-price');
    const modalAddToCartBtn = document.getElementById('modal-add-to-cart-btn');
    let currentProduct = null; // To store product details for modal

    function openQuickViewModal(product) {
        modalImage.src = product.imageUrl; // Use imageUrl for consistency
        modalTitle.textContent = product.name;
        modalPrice.textContent = `$${product.price.toFixed(2)}`;
        currentProduct = product;
        quickViewModal.style.display = 'block';
    }

    function closeQuickViewModal() {
        quickViewModal.style.display = 'none';
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeQuickViewModal);
    }
    window.addEventListener('click', (event) => {
        if (event.target === quickViewModal) {
            closeQuickViewModal();
        }
    });

    // Add event listeners for product buttons
    document.querySelectorAll('.product-item .button[href="cart.html"], .action-btn.add-to-cart, .button.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior

            // If the button text is "Select options", do not add to cart directly.
            if (button.textContent.trim() === 'Select options') {
                console.log('Product requires options selection. Not adding to cart directly.');
                // Optionally, you could trigger the quick view modal or redirect to product detail here
                return;
            }

            const productItem = event.target.closest('.product-item, .product-card');
            
            const productId = button.dataset.productId || productItem.dataset.productId || 'temp-' + Math.random().toString(36).substr(2, 9);
            const productName = button.dataset.productName || (productItem.querySelector('h3') ? productItem.querySelector('h3').textContent : productItem.querySelector('h5').textContent);
            
            let productPrice;
            const buttonPrice = button.dataset.productPrice;
            if (buttonPrice) {
                productPrice = parseFloat(buttonPrice);
            } else {
                // More robust price extraction for various formats
                const priceElement = productItem.querySelector('.current-price') || 
                                     productItem.querySelector('.price') || 
                                     productItem.querySelector('.product-price .current-price') || 
                                     productItem.querySelector('.product-price');
                
                if (priceElement) {
                    const priceText = priceElement.textContent;
                    // Extract the first numeric value that looks like a price
                    const match = priceText.match(/\$[\d,]+\.?\d{0,2}/);
                    if (match) {
                        productPrice = parseFloat(match[0].replace('$', '').replace(',', ''));
                    } else {
                        console.warn('Could not parse price from text:', priceText);
                        productPrice = 0; // Default to 0 if price cannot be parsed
                    }
                } else {
                    console.warn('Price element not found for product:', productName);
                    productPrice = 0; // Default to 0 if element not found
                }
            }
            
            const productImage = button.dataset.imageUrl || productItem.querySelector('img').src;

            const product = {
                id: productId,
                name: productName,
                price: productPrice,
                imageUrl: productImage, // Use imageUrl for consistency
                quantity: 1
            };
            addToCart(product); // Use the global addToCart from cart.js
        });
    });

    document.querySelectorAll('.quick-view-button').forEach(button => {
        button.addEventListener('click', (event) => {
            // For quick view, primarily rely on data attributes on the button or its closest product container
            const productItem = event.target.closest('.product-item, .product-card'); // Added .product-card here as well
            
            const productId = button.dataset.productId || productItem.dataset.productId || 'temp-' + Math.random().toString(36).substr(2, 9);
            const productName = button.dataset.productName || (productItem.querySelector('h3') ? productItem.querySelector('h3').textContent : productItem.querySelector('h5').textContent);

            let productPrice;
            const buttonPrice = button.dataset.productPrice;
            if (buttonPrice) {
                productPrice = parseFloat(buttonPrice);
            } else {
                // More robust price extraction for various formats
                const priceElement = productItem.querySelector('.current-price') || 
                                     productItem.querySelector('.price') || 
                                     productItem.querySelector('.product-price .current-price') || 
                                     productItem.querySelector('.product-price');
                
                if (priceElement) {
                    const priceText = priceElement.textContent;
                    // Extract the first numeric value that looks like a price
                    const match = priceText.match(/\$[\d,]+\.?\d{0,2}/);
                    if (match) {
                        productPrice = parseFloat(match[0].replace('$', '').replace(',', ''));
                    } else {
                        console.warn('Could not parse price from text:', priceText);
                        productPrice = 0; // Default to 0 if price cannot be parsed
                    }
                } else {
                    console.warn('Price element not found for product:', productName);
                    productPrice = 0; // Default to 0 if element not found
                }
            }
            
            const productImage = button.dataset.imageUrl || productItem.querySelector('img').src;

            const product = {
                id: productId,
                name: productName,
                price: productPrice,
                imageUrl: productImage, // Use imageUrl for consistency
                quantity: 1
            };
            openQuickViewModal(product);
        });
    });

    // Add event listeners for Add to Wishlist buttons
    document.querySelectorAll('.action-btn.add-to-wishlist, .button.add-to-wishlist').forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior

            const productItem = event.target.closest('.product-item, .product-card');

            const productId = button.dataset.productId || productItem.dataset.productId || 'temp-' + Math.random().toString(36).substr(2, 9);
            const productName = button.dataset.productName || (productItem.querySelector('h3') ? productItem.querySelector('h3').textContent : productItem.querySelector('h5').textContent);

            let productPrice;
            const buttonPrice = button.dataset.productPrice;
            if (buttonPrice) {
                productPrice = parseFloat(buttonPrice);
            } else {
                // More robust price extraction for various formats
                const priceElement = productItem.querySelector('.current-price') ||
                                     productItem.querySelector('.price') ||
                                     productItem.querySelector('.product-price .current-price') ||
                                     productItem.querySelector('.product-price');

                if (priceElement) {
                    const priceText = priceElement.textContent;
                    const match = priceText.match(/\$[\d,]+\.?\d{0,2}/);
                    if (match) {
                        productPrice = parseFloat(match[0].replace('$', '').replace(',', ''));
                    } else {
                        console.warn('Could not parse price from text for wishlist:', priceText);
                        productPrice = 0;
                    }
                } else {
                    console.warn('Price element not found for wishlist product:', productName);
                    productPrice = 0;
                }
            }

            const productImage = button.dataset.imageUrl || productItem.querySelector('img').src;

            const product = {
                id: productId,
                name: productName,
                price: productPrice,
                imageUrl: productImage,
            };
            addToWishlist(product); // Use the global addToWishlist from wishlist.js
        });
    });

    // Update existing modal add to cart button to use global addToCart
    if (modalAddToCartBtn) {
        modalAddToCartBtn.addEventListener('click', () => {
            if (currentProduct) {
                // Ensure currentProduct has a quantity property
                if (!currentProduct.quantity) {
                    currentProduct.quantity = 1;
                }
                addToCart(currentProduct);
                closeQuickViewModal();
            }
        });
    }

    // Initial cart display update (using the global function from cart.js)
    updateCartDisplay();

    // Checkout page specific logic
    if (document.body.classList.contains('checkout-page')) { // Add a class to body in checkout.html
        function loadCheckoutSummary() {
            const cartSummaryItems = document.getElementById('cart-summary-items');
            const orderTotalPrice = document.getElementById('order-total-price');
            let total = 0;

            if (cartSummaryItems && orderTotalPrice) {
                cartSummaryItems.innerHTML = ''; // Clear existing items
                cart.forEach(item => {
                    const itemElement = document.createElement('div');
                    itemElement.classList.add('order-summary-item');
                    itemElement.innerHTML = `
                        <img src="${item.imageUrl}" alt="${item.name}">
                        <div class="item-details">
                            <h4>${item.name}</h4>
                            <p>Qty: ${item.quantity}</p>
                        </div>
                        <span class="item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                    `;
                    cartSummaryItems.appendChild(itemElement);
                    total += item.price * item.quantity;
                });
                orderTotalPrice.textContent = `$${total.toFixed(2)}`;
            }
        }
        loadCheckoutSummary();
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });

    // Toggle mobile navigation
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNavigation = document.querySelector('.categories-section .main-navigation');

    if (menuToggle && mainNavigation) {
        menuToggle.addEventListener('click', () => {
            mainNavigation.classList.toggle('active');
        });
    }

    // Close mobile navigation when clicking outside
    document.addEventListener('click', (event) => {
        if (!menuToggle.contains(event.target) && !mainNavigation.contains(event.target)) {
            mainNavigation.classList.remove('active');
        }
    });
});
