let candidateAge = 25;
let hasDegree = "Yes";
let experienceYears = 3;
let technicalScore = 80;
let communicationScore = 70;
let interviewCompleted = "Yes";
let hrApproval = "Yes";

if (candidateAge >= 21 && candidateAge <= 35) {
    if (hasDegree == "Yes" && experienceYears >= 2) {
        if (technicalScore >= 70 && communicationScore >= 60) {
            if (interviewCompleted == "Yes") {
                if (hrApproval == "Yes") {
                    console.log("Candidate Selected");
                } else {
                    console.log("Rejected HR Approval Not Received");
                }
            } else {
                console.log("Rejected Interview Not Completed");
            }
        } else {
            console.log("Rejected Test Scores Not velide");
        }
    } else {
        console.log("Rejected Degree or Experience Not velid");
    }
} else {
    console.log("Rejected Age Not velid");
}