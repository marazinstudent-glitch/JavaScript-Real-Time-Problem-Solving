let accountVerified = "Yes";
let skillsMatch = "Yes";
let freelancerRating = 4.5;
let activeProjects = 2;
let projectBudget = 50000;
let minimumBudget = 40000;
let paymentInEscrow = "Yes";

if (accountVerified == "Yes" && skillsMatch == "Yes") {
    if (freelancerRating >= 4.0) {
        if (activeProjects < 3) {
            if (projectBudget >= minimumBudget) {
                if (paymentInEscrow == "Yes") {
                    console.log("Project Assignment Approved");
                    console.log("Freelancer Rating: " + freelancerRating);
                } else {
                    console.log("Rejected Client Payment Not Deposited into Escrow");
                }
            } else {
                console.log("Rejected Project Budget Below Minimum Budget");
            }
        } else {
            console.log("Rejected Freelancer Active 3 or More  Projects");
        }
    } else {
        console.log("Rejected Freelancer Rating Below 4.0");
    }
} else {
    console.log("Rejected Account Not Verified or Skills Not Matching");
}