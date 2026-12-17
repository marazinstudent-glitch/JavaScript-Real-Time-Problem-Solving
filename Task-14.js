let cropType = "Rice";
let quantity = 100;
let grade = "A";
let highMoisture = true;
let lowDemand = false;

let pricePerKg = 0;
let totalAmount = 0;

switch (cropType) {

    case "Rice":
        pricePerKg = 150;
        break;

    case "Corn":
        pricePerKg = 100;
        break;

    case "Vegetables":
        pricePerKg = 80;
        break;

    default:
        console.log("Invalid Crop Type");
}

if (pricePerKg > 0 && quantity > 0) {

    totalAmount = pricePerKg * quantity;

    switch (grade) {

        case "A":
            totalAmount = totalAmount + (totalAmount * 20 / 100);
            break;

        case "B":
            totalAmount = totalAmount;
            break;

        case "C":
            totalAmount = totalAmount - (totalAmount * 20 / 100);
            break;

        default:
            console.log("Invalid Grade");
    }

    if (highMoisture == true) {
        totalAmount = totalAmount - (totalAmount * 5 / 100);
    }

    if (lowDemand == true) {
        totalAmount = totalAmount - (totalAmount * 10 / 100);
    }

    console.log("Final Amount: Rs.", totalAmount);

}
else {
    console.log("Invalid Crop Details");
}