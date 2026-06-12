//Task 12: Cashback Offer Generator//
function* offerGenrator(){
    yield "10% Cashback";
    yield "20% Cashback";
    yield "FreeDelivery";
    yield "Buy 1 Get1";
}

const getOffer = offerGenrator();

console.log(getOffer.next().value);
console.log(getOffer.next().value);
console.log(getOffer.next().value);
console.log(getOffer.next().value);