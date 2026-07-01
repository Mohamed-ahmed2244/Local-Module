const cart = require("../data/carts");

function listCart() {
  console.log("===== Cart =====");

  if (cart.length === 0) {
    console.log("Cart is empty.");
    return;
  }

  cart.forEach((product) => {
    console.log(`ID: ${product.id} | ${product.name} | $${product.price}`);
  });
}

module.exports = listCart;
