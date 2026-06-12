//Task 11: Amazon Order Tracker//
function sendSMS(){
    console.log("SMS Sent to customer");

}
function placeOrder(callback){
    console.log("Order Placed Sucessfully");
    callback();
}
placeOrder(sendSMS);