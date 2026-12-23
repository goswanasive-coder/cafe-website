const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');
const addButtons = document.querySelectorAll('.add-btn');
const cartList = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart');

let cart = [];

// Menu Category Filter
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.category;

    menuItems.forEach(item => {
      if (category === 'all' || item.dataset.category === category) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Add to Order
addButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);
    cart.push({ name, price });
    renderCart();
  });
});

// Clear Order
clearCartBtn.addEventListener('click', () => {
  cart = [];
  renderCart();
});

function renderCart() {
  cartList.innerHTML = '';
  if (cart.length === 0) {
    cartList.innerHTML = '<li>No items added yet.</li>';
    cartTotalEl.textContent = '0';
    return;
  }

  let total = 0;
  cart.forEach(item => {
    total += item.price;
    const li = document.createElement('li');
    li.textContent = `${item.name} - R${item.price}`;
    cartList.appendChild(li);
  });

  cartTotalEl.textContent = total;
}
// Table Reservation Handler
const bookingForm = document.getElementById('booking-form');
const bookingMsg = document.getElementById('booking-message');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('guest-name').value;
  const date = document.getElementById('booking-date').value;
  const time = document.getElementById('booking-time').value;
  const guests = document.getElementById('guest-count').value;

  bookingMsg.textContent = `Table reserved for ${name} (${guests} guests) on ${date} at ${time}. See you soon!`;
  bookingForm.reset();
});

