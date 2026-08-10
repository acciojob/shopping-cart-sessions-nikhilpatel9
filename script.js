// Product data
const products = [
  { id: 1, name: "Product 1", price: 10 },
  { id: 2, name: "Product 2", price: 20 },
  { id: 3, name: "Product 3", price: 30 },
  { id: 4, name: "Product 4", price: 40 },
  { id: 5, name: "Product 5", price: 50 },
];

// DOM elements
const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const clearBtn = document.getElementById("clear-cart-btn");

// Load cart from sessionStorage
let carts = JSON.parse(sessionStorage.getItem("cart")) || [];

// Render product list
function renderProducts() {
  products.forEach(function (product) {
    const li = document.createElement("li");

    li.innerHTML =
      product.name +
      " - $" +
      product.price +
      ' <button onclick="addToCart(' +
      product.id +
      ')">Add to Cart</button>';

    productList.appendChild(li);
  });
}

// Render cart list
function renderCart() {
  cartList.innerHTML = "";

  carts.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item.name + " - $" + item.price;
    cartList.appendChild(li);
  });
}

// Add item to cart
function addToCart(productId) {
  const product = products.find(function (p) {
    return p.id === productId;
  });

  carts.push(product);

  sessionStorage.setItem("cart", JSON.stringify(carts));

  renderCart();
}

// Remove item from cart
function removeFromCart(productId) {
  carts = carts.filter(function (item) {
    return item.id !== productId;
  });

  sessionStorage.setItem("cart", JSON.stringify(carts));

  renderCart();
}

// Clear cart
function clearCart() {
  carts = [];
  sessionStorage.removeItem("cart");
  renderCart();
}

clearBtn.addEventListener("click", clearCart);

// Initial render
renderProducts();
renderCart();