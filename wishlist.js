let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function updateWishlistDisplay() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    // In a real scenario, you might want to update a wishlist icon counter or a specific section on the page.
    // For now, we will just manage the storage.
}

function addToWishlist(product) {
    const existingItem = wishlist.find(item => item.id === product.id);
    if (!existingItem) {
        wishlist.push({ ...product, quantity: 1 }); // Wishlist items usually don't have quantity, but keeping consistent for now.
        updateWishlistDisplay();
        alert(`${product.name} added to wishlist!`);
    } else {
        alert(`${product.name} is already in your wishlist!`);
    }
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    updateWishlistDisplay();
    alert('Item removed from wishlist.');
}

// This function will be called by script.js to dynamically load products into the wishlist page
function loadWishlistItems() {
    const wishlistItemsContainer = document.getElementById('wishlist-items');
    if (wishlistItemsContainer) {
        wishlistItemsContainer.innerHTML = '';
        if (wishlist.length === 0) {
            wishlistItemsContainer.innerHTML = '<p>Your wishlist is empty.</p>';
            return;
        }
        wishlist.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('wishlist-item');
            itemElement.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.name}" class="wishlist-item-image">
                <div class="wishlist-item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                    <button class="remove-from-wishlist-btn" data-product-id="${item.id}">Remove</button>
                    <button class="add-to-cart-from-wishlist-btn" data-product-id="${item.id}">Add to Cart</button>
                </div>
            `;
            wishlistItemsContainer.appendChild(itemElement);
        });

        // Add event listeners for remove and add to cart buttons within the wishlist display
        wishlistItemsContainer.querySelectorAll('.remove-from-wishlist-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const productId = event.target.dataset.productId;
                removeFromWishlist(productId);
                loadWishlistItems(); // Reload wishlist after removal
            });
        });

        wishlistItemsContainer.querySelectorAll('.add-to-cart-from-wishlist-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const productId = event.target.dataset.productId;
                const productToAdd = wishlist.find(item => item.id === productId);
                if (productToAdd) {
                    // Assuming addToCart is available globally from cart.js
                    if (typeof addToCart === 'function') {
                        addToCart(productToAdd);
                        removeFromWishlist(productId); // Optionally remove from wishlist after adding to cart
                        loadWishlistItems(); // Reload wishlist
                    } else {
                        console.error('addToCart function not found.');
                    }
                }
            });
        });
    }
}

// Initial load of wishlist items if on the wishlist page
document.addEventListener('DOMContentLoaded', () => {
    if (document.body.classList.contains('wishlist-page')) { // Add a class to body in wishlist.html
        loadWishlistItems();
    }
});
