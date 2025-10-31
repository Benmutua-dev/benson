const cart = [];

function updateCartDisplay() {
  const tbody = document.querySelector('#cart-table tbody');
  tbody.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.price}</td>
      <td><input type='number' min='1' value='${item.quantity}' data-index='${index}' class='qty'></td>
      <td>${item.price * item.quantity}</td>
      <td><button class='btn remove' data-index='${index}'>Remove</button></td>
    `;
    tbody.appendChild(row);
    total += item.price * item.quantity;
  });

  document.getElementById('cart-total').textContent = `Total: KSh ${total}`;
}

document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', e => {
    const product = e.target.closest('.product');
    const name = product.getAttribute('data-name');
    const price = parseInt(product.getAttribute('data-price'));
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    updateCartDisplay();
  });
});

document.getElementById('cart-table').addEventListener('input', e => {
  if (e.target.classList.contains('qty')) {
    const index = e.target.dataset.index;
    cart[index].quantity = parseInt(e.target.value);
    updateCartDisplay();
  }
});

document.getElementById('cart-table').addEventListener('click', e => {
  if (e.target.classList.contains('remove')) {
    const index = e.target.dataset.index;
    cart.splice(index, 1);
    updateCartDisplay();
  }
});

document.getElementById('checkout-form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Order placed successfully! Thank you for shopping with AutoZone Online.');
  cart.length = 0;
  updateCartDisplay();
});
