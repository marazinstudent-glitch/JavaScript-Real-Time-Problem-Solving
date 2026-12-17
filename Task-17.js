let ticketValid = "Yes";
let passportComplete = "Yes";
let flightType = "International";
let baggageWeight = 35;
let prohibitedItem = "No";
let afterDeadline = "No";
let allowedWeight = 0;
let extraWeight = 0;
let extraCharge = 0;

if (ticketValid == "Yes" && passportComplete == "Yes") {
    if (prohibitedItem == "No") {
        if (afterDeadline == "No") {
            if (flightType == "Domestic") {
                allowedWeight = 20;
            } else if (flightType == "International") {
                allowedWeight = 30;
            }

            if (baggageWeight <= allowedWeight) {
                console.log("Baggage Accepted");
                console.log("Extra Charge: 0");
            } else {
                extraWeight = baggageWeight - allowedWeight;
                extraCharge = extraWeight * 1000;
                console.log("Baggage Accepted with Extra Charge");
                console.log("Extra Weight: " + extraWeight + " kg");
                console.log("Extra Charge: " + extraCharge);
            }
        } else {
            console.log("Rejected Check-in Deadline Passed");
        }
    } else {
        console.log("Rejected Baggage Containing Prohibited Items");
    }
} else {
    console.log("Rejected Ticket Invalid or Passport Incomplete");
}