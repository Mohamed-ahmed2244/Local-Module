const cart = require("../data/carts");

function removeProduct(id) {
  const index = cart.findIndex((product) => product.id === id);

  if (index === -1) {
    console.log("Product not found");
    return;
  }

  console.log(`${cart[index].name} removed successfully`);

  cart.splice(index, 1);
}

module.exports = removeProduct;
