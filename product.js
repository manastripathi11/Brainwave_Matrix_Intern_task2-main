// product.js
// Get product ID from query string (e.g., product.html?id=123)
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// Dummy fetch call to simulate product load
async function loadProduct() {
  // You'd use fetch(`http://localhost:3001/product/${productId}`) in real case
  const product = {
    id: productId,
    name: "Chocolate Cake",
    description: "Delicious chocolate cake with rich cream.",
    price: 399,
    image: "https://www.w3schools.com/howto/img_avatar.png"
  };

  document.getElementById("productName").innerText = product.name;
  document.getElementById("productDescription").innerText = product.description;
  document.getElementById("productPrice").innerText = `₹${product.price}`;
  document.getElementById("productImage").src = product.image;
}

loadProduct();

document.getElementById("addToCartBtn").addEventListener("click", () => {
  alert(`✅ Added product ${productId} to cart`);
  // Here you'd send POST request to /add-to-cart with userId and productId
});

document.getElementById("orderNowBtn").addEventListener("click", () => {
  alert(`🛒 Proceeding to order product ${productId}`);
  // POST request to /order-now
});
