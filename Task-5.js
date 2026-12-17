let numberOfPeople = 4;
let tableAvailable = "Yes";
let reservationTime = 13;
let openingTime = 10;
let closingTime = 22;
let tableType = "";

if (tableAvailable == "Yes" && reservationTime >= openingTime && reservationTime <= closingTime) {
    if (numberOfPeople >= 1 && numberOfPeople <= 2) {
        tableType = "Small table";
    } else if (numberOfPeople >= 3 && numberOfPeople <= 5) {
            tableType = "Medium table";
        } else if (numberOfPeople >= 6 && numberOfPeople <= 10) {
            tableType = "Large table";
        } else {
            tableType = "Group reservation";
        }
    console.log("Reservation Successful");
    console.log("Table Type: " + tableType);

    if (numberOfPeople > 10) {
        console.log("Please Contact Restaurant for Group Booking");
    }
} else {
    console.log("Rejected Table Not Available or Outside Working Hours");
}