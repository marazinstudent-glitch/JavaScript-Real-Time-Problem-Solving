let admissionActive = "Yes";
let pickupInServiceArea = "Yes";
let routeAvailable = "NO";
let seatAvailable = "Yes";
let transportFeePaid = "Yes";

if (admissionActive == "Yes" && pickupInServiceArea == "Yes" && routeAvailable == "Yes" && seatAvailable == "Yes" && transportFeePaid == "Yes") {
    if (admissionActive == "Yes") {
        console.log("Transport Registration Confirmed");
        console.log("Pickup Point Assigned to Student");

        if (routeAvailable == "Yes") {
            console.log("Bus Route Allotted");
        }
    }
} 
else {
        console.log("Rejected Transport Requirements Not Satisfied");
    }