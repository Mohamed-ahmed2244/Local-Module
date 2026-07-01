const add = require("./modules/add");
const remove = require("./modules/remove");
const list = require("./modules/list");
const calculateTotal = require("./modules/calculateTotal");

list();

add(1);
add(3);
add(4);
list();

calculateTotal();

remove(3);

list();

calculateTotal();
