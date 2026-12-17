let parkingHours = 5;
let ticketLost = "No";
let parkingFull = "No";
let parkingFee = 0;

if (parkingFull == "No") {
    if (parkingHours <= 1) {
        parkingFee = 100;
    } 
    else if (parkingHours <= 3) {
            parkingFee = 100 + (parkingHours - 1) * 50;
    } 
    else if (parkingHours > 3) {
            parkingFee = 100 + 2 * 50 + (parkingHours - 3) * 30;
        console.log("Parking Allowed");
        console.log("Total Parking Fee: " + parkingFee);
    }
    
    if (ticketLost == "Yes") {
        parkingFee = parkingFee + 1000;
        console.log("Fine for Lost Ticket: 1000");
        console.log("Total Fee with Fine: " + parkingFee);
    }
} else {
    console.log("Rejected Parking Area Full");
}