let ticketCategory = "Gold";
let numberOfTickets = 3;
let customerAge = 20;
let ticketsAvailable = "Yes";

let ticketPrice = 0;
let totalAmount = 0;

if (ticketsAvailable == "Yes" && numberOfTickets >= 1 && numberOfTickets <= 5) {
    switch (ticketCategory) {
        case "Silver":
            ticketPrice = 2000;
            break;
        case "Gold":
            ticketPrice = 5000;
            break;
        case "Platinum":
            ticketPrice = 10000;
            break;
        case "VIP":
            ticketPrice = 15000;
            break;
        default:
            ticketPrice = 0;
            break;
    }

    if (ticketPrice > 0) {
        if (ticketCategory == "VIP" && customerAge < 18) {
            console.log("Rejected VIP Ticket Requires Age 18 or Above");
        } else {
            totalAmount = ticketPrice * numberOfTickets;
            console.log("Ticket Price: " + ticketPrice);
            console.log("Total Amount: " + totalAmount);

            if (numberOfTickets >= 3) {
                totalAmount = totalAmount - (totalAmount * 5 / 100);
                console.log("5% Discount Applied");
                console.log("Final Amount: " + totalAmount);
            } else {
                console.log("Final Amount: " + totalAmount);
            }
        }
    } else {
        console.log("Invalid Ticket Category");
    }
} else {
    console.log("Rejected Tickets Not Available or Exceeds Maximum Limit");
}