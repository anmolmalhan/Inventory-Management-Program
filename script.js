let inventory = [];

function findProductIndex(productName) {
  const searchName = productName.toLowerCase();
  for (let i = 0; i < inventory.length; i++) {
    if (inventory[i].name === searchName) {
      return i;
    }
  }
  return -1;
}

function addProduct(product) {
  const productName = product.name.toLowerCase();
  const index = findProductIndex(productName);

  if (index !== -1) {
    inventory[index].quantity += product.quantity;
    console.log(`${productName} quantity updated`);
  } else {
    inventory.push({
      name: productName,
      quantity: product.quantity,
    });
    console.log(`${productName} added to inventory`);
  }
}

function removeProduct(productName, quantity) {
  const searchName = productName.toLowerCase();
  const index = findProductIndex(searchName);

  if (index === -1) {
    console.log(`${searchName} not found`);
    return;
  }

  if (inventory[index].quantity < quantity) {
    console.log(`Not enough ${searchName} available, remaining pieces: ${inventory[index].quantity}`);
    return;
  }

  inventory[index].quantity -= quantity;

  if (inventory[index].quantity === 0) {
    inventory.splice(index, 1);
    console.log(`${searchName} removed from inventory`);
  } else {
    console.log(`Remaining ${searchName} pieces: ${inventory[index].quantity}`);
  }
}

inventory = [{ name: "flour", quantity: 20 }, { name: "rice", quantity: 5 }];
console.log(findProductIndex("flour"));
console.log(findProductIndex("FloUr"));
console.log(findProductIndex("Flourless"));

inventory = [{ name: "flour", quantity: 10 }];
addProduct({ name: "FLOUR", quantity: 5 });

inventory = [];
addProduct({ name: "FLOUR", quantity: 5 });

inventory = [];
removeProduct("FLOUR", 5);

inventory = [{ name: "flour", quantity: 20 }, { name: "rice", quantity: 5 }];
removeProduct("FLOUR", 5);

inventory = [{ name: "flour", quantity: 5 }];
removeProduct("FLOUR", 5);

inventory = [{ name: "flour", quantity: 5 }, { name: "rice", quantity: 5 }];
removeProduct("FLOUR", 10);