// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId.length > 1 && document.querySelector(targetId)) {
      e.preventDefault();
      window.scrollTo({
        top: document.querySelector(targetId).offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// ===== CART SYSTEM =====
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.name === product.name);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  saveCart(cart);
  alert(`🛒 ${product.name} added to cart!`);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

function updateCartBadge() {
  const badge = document.querySelector('.cart-badge');
  if (!badge) return;
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalItems > 0 ? totalItems : '';
}

// ===== Render Cart (for cart.html)
function renderCart() {
  const container = document.getElementById('cart-container');
  const totalDiv = document.getElementById('cart-total');
  if (!container) return;

  const cart = getCart();
  container.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = '<p>Your cart is empty.</p>';
    totalDiv.textContent = '';
    return;
  }

  let total = 0;
  cart.forEach((item, i) => {
    const price = parseFloat(item.price.replace('$', ''));
    const itemTotal = price * item.qty;
    total += itemTotal;

    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <p><strong>${item.name}</strong> - ${item.price} x ${item.qty}</p>
      <button class="remove-btn" data-index="${i}">Remove</button>
    `;
    container.appendChild(div);
  });

  totalDiv.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      removeFromCart(e.target.dataset.index);
    });
  });
}

// ===== Add to Cart Buttons =====
document.querySelectorAll('.btn-product').forEach(btn => {
  btn.addEventListener('click', () => {
    const productCard = btn.closest('.product-card');
    if (!productCard) return;
    const name = productCard.querySelector('.product-title').textContent;
    const price = productCard.querySelector('.product-price').textContent;
    addToCart({ name, price });
  });
});

// ===== On Load =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderCart();
});
