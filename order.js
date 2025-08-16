// Dummy data for testing (replace with localStorage or backend fetch)
const cart = JSON.parse(localStorage.getItem('cartItems')) || [];

const cartItemsContainer = document.getElementById('cartItems');
const totalPriceElement = document.getElementById('totalPrice');

function renderCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('cart-item');

    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="item-info">
        <h4>${item.name}</h4>
        <p>Price: ₹${item.price}</p>
      </div>
      <div>
        Qty: ${item.quantity}
      </div>
    `;

    total += item.price * item.quantity;
    cartItemsContainer.appendChild(itemDiv);
  });

  totalPriceElement.innerText = total;
}

// Call the render function on page load
renderCart();
