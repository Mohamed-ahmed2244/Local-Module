const products = require("../data/product");
const cart = require("../data/carts");

function addproduct(id) {
  const product = products.find((product) => product.id === id);

  if (product) {
    cart.push(product);
    console.log(`${product.name} added to cart`);
  } else {
    console.log("Product not found");
  }
}

module.exports = addproduct;
