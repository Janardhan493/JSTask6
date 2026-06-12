//Task 14: Railway Reservation System//
let totalSeats =50;
function bookSeats(numberOfSeats){
    if(numberOfSeats <= totalSeats){
        totalSeats -= numberOfSeats;
        console.log(`Sucessfully bookes ${numberOfSeats} seats. Remaining seats: ${totalSeats}`);

    }else{
        console.log(`Booked Failed! only ${totalSeats} seats available, requested ${numberOfSeats}.`);
    }
}

//Testing system
bookSeats(5);
bookSeats(42);
bookSeats(5);






