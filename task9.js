//Task 9: Food Inventory System//

let inventory =["Rice", "Sugar", "Milk","Egg"];

//Add 2 items
inventory.push("Butter","Flour");

//Remove first item
inventory.shift();

//remove last item
inventory.pop();

//check if exists
let hasMilk= inventory.includes("Milk");

console.log("Final Inventory:",inventory);
console.log(`Does Milk exist? ${hasMilk ? "Yes" : "No"}`);
