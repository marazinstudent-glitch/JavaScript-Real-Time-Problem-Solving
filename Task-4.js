let weight = 7;
let deliveryType = "International";
let isRestricted = "No";
let courierCharge = 0;

if (isRestricted == "No") {
        if (weight <= 1) {
            courierCharge = 200;
        } 
        else if (weight <= 5) {
            courierCharge = 500;
        } 
        else if (weight <= 10) {
            courierCharge = 1000;
        } else {
            courierCharge = 1500;
        }
    }
    console.log("Delivery Accepted");
    console.log("Final Courier Charge: " + courierCharge);

    if (deliveryType == "International") {
        courierCharge = courierCharge + 2000;
        console.log("International Extra Charge: 2000");
        console.log("Final Charge with International: " + courierCharge);
    }
 else {
    console.log("Rejected Restricted Item");
}