//Task 7: Movie Ticket Booking//

let  age =25;
let ticketPrice =0;

if(age <5){
    ticketPrice=0;
    console.log("Free Ticket");
}else if(age >=5 && age <=18){
    ticketPrice=100;
}else if(age >18 && age <=60){
    ticketPrice =200;
}else if(age >60){
    ticketPrice=120;
}

if(ticketPrice >0){
    console.log(`Ticket Booked! Price: ${ticketPrice}`);
}