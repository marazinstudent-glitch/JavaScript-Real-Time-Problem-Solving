let materialType = "Cement";
let requiredQuantity = 10;
let quantityAvailable = 20;
let supplierVerified = "Yes";
let qualityApproved = "Yes";
let deliveryVehicleAvailable = "Yes";
let isUrgent = "Yes";
let managerApproval = "Yes";
let pricePerUnit = 0;
let totalCost = 0;

if (supplierVerified == "Yes" && qualityApproved == "Yes" && deliveryVehicleAvailable == "Yes") {
    if (requiredQuantity <= quantityAvailable) {
        switch (materialType) {
            case "Cement":
                pricePerUnit = 1000;
                break;
            case "Steel":
                pricePerUnit = 2000;
                break;
            case "Sand":
                pricePerUnit = 3000;
                break;
            case "Bricks":
                pricePerUnit = 4000;
                break;
            default:
                pricePerUnit = 0;
                break;
        }

        if (pricePerUnit > 0) {
            totalCost = pricePerUnit * requiredQuantity;

            if (isUrgent == "Yes") {
                totalCost = totalCost + (totalCost * 15 / 100);
                console.log("Urgent Delivery 15% Charge Applied");
            }

            console.log("Material: " + materialType);
            console.log("Total Cost: " + totalCost);

            if (managerApproval == "Yes") {
                console.log("Order Confirmed");
            } else {
                console.log("Rejected Project Manager Approval Not Received");
            }
        } else {
            console.log("Invalid Material Type");
        }
    } else {
        console.log("Rejected Required Quantity Not Available");
    }
} else {
    console.log("Rejected Supplier / Quality / Delivery Not Ready");
}