//Task 15: Mobile Store Billing System//

let storeInventory={
    Mobile:15000,
    Laptop:50000,
    Headphone:2500,
    SmartWatch:4000
};

//customer selection

let selectedProducts =["Mobile","Headphone","SmartWatch"];

let totalAmonut=0;

console.log("---Selected Products---");
for(let item of selectedProducts){
    if(storeInventory[item]){
        console.log(`${item}: ${storeInventory[item]}`);
        totalAmonut += storeInventory[item];
    }
}

let gst = totalAmonut*0.18;
let finalBill = totalAmonut+gst;

console.log("------------------------------");
console.log(`Total Amount : ${totalAmonut}`);
console.log(`GST 18%: ${gst}`);
console.log(`Final Bill: ${finalBill}`);