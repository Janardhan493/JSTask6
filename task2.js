//Task 2: College Admission System//
let studentName="Jaan";
let age=18;
let percentage=75;

if(age >=17){
    if(percentage >= 60){
        console.log(`Admisson Approved for ${studentName}`);
    }else{
        console.log(`Admission Rejected for ${studentName}(Low Percentage)`);
    }

}else{
    console.log(`Admission Rejected for ${studentName} (underage)`);
}