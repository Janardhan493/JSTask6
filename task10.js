//Task 10: Hospital Patient Management//
let patient={
    patientName:"Robert",
    age: 45,
    disease:"Fever",
    doctor:"Dr.Smith"
};

//display details for-in loop
console.log("---Patient Information via Loop---");
for(let key in patient){
    console.log(`${key}: ${patient[key]}`);
}

//destructuring to exact values
const {patientName, age, disease,doctor}=patient;

//print 
console.log("\n---Destructured Print---");
console.log(`Name:${patientName}`);
console.log(`Age:${age}`);
console.log(`Disease:${disease}`);
console.log(`Assigned Doctor: ${doctor}`);