//Task 13: Employee Database//

let employees =[
    {id:1,name:"Jaan", salary:40000},
    {id:2,name:"Janu", salary:30000},
    {id:3,name:"Jhony", salary:55000},
];

//print
console.log("Employee Name");
employees.forEach(emp => console.log(emp.name));

//calculate
let totalExpense = employees.reduce((sum, emp) => sum +emp.salary,0);
console.log(`\ntotal Salary Expense: ${totalExpense}`);


//find highest salary
let highestPaid = employees.reduce((max,emp) => emp.salary > max.salary ? emp: max, employees[0]);
console.log(`Highest Paid Employee: ${highestPaid.name} (${highestPaid.salary})`);