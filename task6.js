//Task 6: Bank Account Management//

let balance=10000;

function deposit(amount){
    balance += amount;
    console.log(`Deposited: ${amount}`);
}

function withdraw(amount){
    if(amount <= balance){
        balance -= amount;
        console.log(`Withdrew: ${amount}`);
    }else{
        console.log("Insufficent Bal");
    }
}
function checkBalance(){
    console.log(`Remaining Balance: ${balance}`);
}

deposit(5000);
withdraw(2000);
checkBalance();