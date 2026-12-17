let membershipPlan = "Quarterly";
let personalTrainer = "Yes";
let lockerFacility = "Yes";
let paymentSuccessful = "Yes";
let hasActiveMembership = "Yes";
let membershipAmount = 0;

if (paymentSuccessful == "Yes") {
    switch (membershipPlan) {
        case "Monthly":
            membershipAmount = 3000;
            break;
        case "Quarterly":
            membershipAmount = 8000;
            break;
        case "Annual":
            membershipAmount = 25000;
            break;
        default:
            membershipAmount = 0;
            break;
    }

    if (membershipAmount > 0) {
        if (personalTrainer == "Yes") {
            membershipAmount = membershipAmount + 5000;
        }

        if (lockerFacility == "Yes") {
            membershipAmount = membershipAmount + 1000;
        }

        console.log("Membership Plan: " + membershipPlan);
        console.log("Final Membership Amount: " + membershipAmount);

        if (hasActiveMembership == "Yes") {
            console.log("This is a Renewal Membership");
        } else {
            console.log("This is a New Membership");
        }
    } else {
        console.log("Invalid Membership Plan");
    }
} else {
    console.log("Rejecte Payment Not Successful");
}