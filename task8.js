//Task 8: Online Shopping Discount//


let originalAmount =6000;
let discountPercentage=0;

if (originalAmount > 5000){
    discountPercentage =20;
} else if(originalAmount > 3000){
    discountPercentage =10;
}else if(originalAmount >1000){
    discountPercentage =5;
}

let discountAmount =(originalAmount * discountPercentage)/100;
let finalAmount = originalAmount-discountAmount;


console.log(`Original Amount: ${originalAmount}`);
console.log(`Discount (${discountPercentage}%): ${discountAmount}`);
console.log(`Final Amonut : ${finalAmount}`);