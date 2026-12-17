let membershipType = "Premium";
let membershipActive = "Yes";
let booksAlreadyBorrowed = 3;
let overdueBooks = "No";
let bookAvailable = "Yes";
let maxBooks = 0;

if (membershipActive == "Yes" && overdueBooks == "No" && bookAvailable == "Yes") {
    switch (membershipType) {
        case "Basic":
            maxBooks = 2;
            break;
        case "Premium":
            maxBooks = 5;
            break;
        case "Gold":
            maxBooks = 10;
            break;
        default:
            maxBooks = 0;
            break;
    }

    if (booksAlreadyBorrowed < maxBooks) {
        console.log("Book Can Be Issued");
        console.log("Membership: " + membershipType);
        console.log("Maximum Books Allowed: " + maxBooks);
    } else {
        console.log("Rejected Borrowing Limit Reached");
    }

    if (booksAlreadyBorrowed + 1 == maxBooks) {
        console.log("This is Your Last Book for this Membership");
    }
} else {
    console.log("Rejected Membership Inactive or Overdue Books or Book Not Available");
}