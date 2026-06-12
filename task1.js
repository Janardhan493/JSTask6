//Task 1: Employee Bonus Calculator//

let empName="Jaan";
let salary =50000;
let experince=6;
let bonusPercentage=0;

if(experince >=5){
    bonusPercentage= 0.20;
}else if(experince>=2){
    bonusPercentage=0.10;
}else{
    bonusPercentage=0.05;
}
let finalSalary = salary+(salary * bonusPercentage);
console.log(`Employee: ${empName},Final Salary : ${finalSalary}`);