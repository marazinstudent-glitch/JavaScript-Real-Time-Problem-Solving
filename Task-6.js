let vehicleType = "Car";
let engineProblem = "Yes";
let sparePartsRequired = "Yes";
let warrantyValid = "No";
let serviceCharge = 0;

if (vehicleType == "Car" || vehicleType == "Bike" || vehicleType == "Van") {
    switch (vehicleType) {
        case "Car":
            serviceCharge = 5000;
            break;
        case "Bike":
            serviceCharge = 2000;
            break;
        case "Van":
            serviceCharge = 7000;
            break;
    }

    if (engineProblem == "Yes") {
        serviceCharge = serviceCharge + 3000;
    }

    if (sparePartsRequired == "Yes") {
        serviceCharge = serviceCharge + 2000;
    }

    console.log("Service Charge: " + serviceCharge);

    if (warrantyValid == "Yes") {
        serviceCharge = 0;
        console.log("Covered by Warranty");
        console.log("Final Service Cost: " + serviceCharge);
    } else {
        console.log("Final Service Cost: " + serviceCharge);
    }
} else {
    console.log("Invalid Vehicle Type");
}