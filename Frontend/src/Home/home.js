// Cart functionality
let cart = [];

// Add to cart button functionality
document.querySelectorAll('.add-btn').forEach(button => {
  button.addEventListener('click', function(e) {
    e.preventDefault();
    
    const productCard = this.closest('.product-card');
    const productName = productCard.querySelector('.product-info h3').textContent;
    const productPrice = productCard.querySelector('.sale-price').textContent;
    const productImage = productCard.querySelector('.product-image img').src;
    
    const product = {
      id: Date.now(),
      name: productName,
      price: productPrice,
      image: productImage,
      quantity: 1
    };
    
    // Check if product already in cart
    const existingProduct = cart.find(item => item.name === productName);
    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push(product);
    }
    
    updateCartCount();
    showNotification(`${productName} added to cart!`);
  });
});

// Update cart count
function updateCartCount() {
  const cartCount = document.querySelector('.cart-count');
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  cartCount.textContent = totalItems;
}

// Show notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: #00a699;
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Category click functionality
document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', function() {
    const categoryName = this.querySelector('span').textContent;
    showNotification(`Showing ${categoryName} products...`);
  });
});

// Search functionality
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
  searchInput.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
      const productName = card.querySelector('.product-info h3').textContent.toLowerCase();
      if (productName.includes(searchTerm)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// User account click
const userInfo = document.querySelector('.user-info');
if (userInfo) {
  userInfo.addEventListener('click', function() {
    showNotification('Account page coming soon...');
  });
}

// Cart click
const cartBtn = document.querySelector('.cart');
if (cartBtn) {
  cartBtn.addEventListener('click', function() {
    if (cart.length === 0) {
      showNotification('Your cart is empty!');
    } else {
      const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
      showNotification(`Cart has ${totalItems} items`);
    }
  });
}

console.log('Home page loaded successfully!');
