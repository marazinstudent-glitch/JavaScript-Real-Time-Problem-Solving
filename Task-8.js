let vehicleAge = 7;
let previousAccident = "No";
let noClaimBonus = "No";
let documentsExpired = "No";
let basePremium = 0;
let finalPremium = 0;

if (documentsExpired == "No") {
    if (vehicleAge < 5) {
        basePremium = 10000;
    } else if (vehicleAge >= 5 && vehicleAge <= 10) {
            basePremium = 15000;
        } else if (vehicleAge > 10) {
            basePremium = 20000;
        }
    
    finalPremium = basePremium;

    if (previousAccident == "Yes") {
        finalPremium = finalPremium + (finalPremium * 15 / 100);
    }

    if (noClaimBonus == "Yes") {
        finalPremium = finalPremium - (finalPremium * 10 / 100);
    }

    console.log("Base Premium: " + basePremium);
    console.log("Final Premium: " + finalPremium);
} else {
    console.log("Rejected! Required Documents Expired");
}