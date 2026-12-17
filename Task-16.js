let faultType = "Transformer";
let affectedCustomers = 150;
let hospitalAffected = "Yes";
let backupPowerAvailable = "Yes";
let technicianAvailable = "Yes";

if (faultType == "Transformer" || faultType == "Cable" || faultType == "Meter") {
    if (hospitalAffected == "Yes") {
        console.log("Highest Priority - Hospital Affected");
    } else {
        console.log("Affected Customers: " + affectedCustomers);
    }

    switch (faultType) {
        case "Transformer":
            console.log("Action:Specialist Technician");
            break;
        case "Cable":
            console.log("Action:Repair Team");
            break;
        case "Meter":
            console.log("Action:Meter Technician");
            break;
    }

    if (backupPowerAvailable == "Yes") {
        console.log("Provide Temporary Supply from Backup Power");
    } else {
        console.log("No Backup Power Available");
    }

    if (technicianAvailable == "No") {
        console.log("No Technician Available - Maintenance Request Created");
    }
} else {
    console.log("Invalid Fault Type");
}