//Task 5: E-Commerce Cart//
let cart=[
    {product:"Mobile",price:15000},
    {product:"HeadSet",price:200},
    {product:"Charger",price:1000},

];

let totalCartValue=0;
let mostExpensive=cart[0];

console.log("---Products in Cart---");
for(let item of cart){
    console.log(`${item.product} - ${item.price}`);

    //total
    totalCartValue += item.price;

    //most expensive
    if(item.price>mostExpensive.price){
        mostExpensive =item;
    }
}

console.log("--------------------");
console.log(`Total Cart Value: ${totalCartValue}`);
console.log(`Most Expensive Product: ${mostExpensive.product}(${mostExpensive.price})`);