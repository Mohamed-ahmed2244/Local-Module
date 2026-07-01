const cart = require("../data/carts");

function calculateTotal() {
  const total = cart.reduce((sum, product) => {
    return sum + product.price;
  }, 0);

  console.log(`Total Price: $${total}`);
}

module.exports = calculateTotal;
