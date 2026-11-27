function makeDiscount(percent) {
    return price => price * (1 - percent / 100);
}

function makeCart(owner) {
    const cartData = {
        owner: owner,
        items: []
    };

    const add = (name, price) => {
    cartData.items.push({ name, price });
    };

    const count = () => {
    return cartData.items.length;
    };

    const total = (discount) => {
    const prices = cartData.items.map(item =>
        discount ? discount(item.price) : item.price
    );

    return prices.reduce((sum, price) => sum + price, 0);
    };

    const cheapestFirst = () => {
    return [...cartData.items]
        .sort((a, b) => a.price - b.price)
        .map(item => item.name);
    };

    const under = (limit) => {
    return cartData.items
        .filter(item => item.price < limit)
        .map(item => item.name);
    };

    return {add, count, total, cheapestFirst, under
    };

    
}

const ana = makeCart("Ana");

ana.add("Rice", 20);
ana.add("Adobo", 60);
ana.add("Lumpia", 25);
ana.add("Juice", 30);

console.log("Ana count:", ana.count());

console.log("Ana total:", ana.total());

console.log(
    "Ana total with 10% discount:",
    ana.total(makeDiscount(10))
);

console.log(
    "Ana total with 20% discount:",
    ana.total(makeDiscount(20))
);

console.log(
    "Ana cheapest first:",
    JSON.stringify(ana.cheapestFirst())
);

console.log(
    "Ana items under 30:",
    JSON.stringify(ana.under(30))
);

const ben = makeCart("Ben");

ben.add("Juice", 30);

console.log("Ben total:", ben.total());
console.log("Ana count after Ben's cart:", ana.count());
console.log("Ana items:", ana.items);


// Q1: What is inside the "backpack" of makeDiscount(10), and of Ana's cart?
// Answer: makeDiscount(10) remembers the 10% discount. Ana's cart remembers its private cartData, which contains Ana's name and her list of items.

// Q2: Why does adding Juice to Ben's cart not change Ana's cart?
// Answer: Each call to makeCart() creates a separate cartData object with its own items array. Therefore, changes to Ben's cart do not affect Ana's cart.