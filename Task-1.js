let passengerAge = 8;
let ticketPrice = 1000;
let seatAvailable = "Yes";
let travelDateValid = "Yes";
let finalPrice = 0;

if (travelDateValid == "Yes" && seatAvailable == "Yes") {
    if (passengerAge < 5) {
        finalPrice = 0;
        console.log("Travel Free");
    } else {
        if (passengerAge >= 5 && passengerAge <= 12) {
            finalPrice = ticketPrice / 2;
            console.log("Half Ticket Price");
        } else if (passengerAge > 12) {
            finalPrice = ticketPrice;
            console.log("Full Ticket Price");
        }
        console.log("Ticket Price: " + finalPrice);
    }

    if (seatAvailable == "Yes") {
        console.log("Booking Successful");
    }
} else {
    console.log("Rejected Invalid Date or No Seats");
}