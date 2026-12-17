let units = 41;
let bill = 0;

if (units > 0) {
    
    if (units <= 10) {
        bill = units * 20;
    } 
    else if (units <= 20) {
            bill = 10 * 20 + (units - 10) * 30;
    } 
    else if (units <= 40) {
            bill = 10 * 20 + 10 * 30 + (units - 20) * 40;
    } 
    else if (units > 40) {
            bill = 10 * 20 + 10 * 30 + 20 * 40 + (units - 40) * 50;
    }
    console.log("Total Units: " + units);
    console.log("Total Water Bill: " + bill);
} else {
    console.log("Invalid Usage");
}