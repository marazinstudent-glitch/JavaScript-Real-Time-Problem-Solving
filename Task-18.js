let walletActive = "Yes";
let pinCorrect = "Yes";
let incorrectPinAttempts = 0;
let transactionAmount = 60000;
let otpRequired = "No";
let otpCorrect = "Yes";
let walletBalance = 100000;
let dailyLimit = 100000;
let todayUsed = 20000;

if (walletActive == "Yes") {
    if (pinCorrect == "Yes") {
        if (transactionAmount > 50000) {
            otpRequired = "Yes";
        }

        if (otpRequired == "Yes" && otpCorrect == "No") {
            console.log("Rejected OTP Incorrect");
        } else {
            if (walletBalance >= transactionAmount) {
                if ((todayUsed + transactionAmount) <= dailyLimit) {
                    console.log("Transaction Successful");
                    console.log("Remaining Balance: " + (walletBalance - transactionAmount));
                } else {
                    console.log("Rejected Daily Transaction Limit Exceeded");
                }
            } else {
                console.log("Rejected Insufficient Balance");
            }
        }
    } else {
        incorrectPinAttempts = incorrectPinAttempts + 1;
        console.log("Incorrect PIN");

        if (incorrectPinAttempts >= 3) {
            console.log("Wallet Temporarily Blocked - 3 Incorrect Attempts");
        }
    }
} else {
    console.log("Rejected Wallet Not Active");
}