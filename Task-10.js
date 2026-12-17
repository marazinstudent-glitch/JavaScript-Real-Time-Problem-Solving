let inStock = "Yes";
let qualityPassed = "Yes";
let packagingCompleted = "Yes";
let addressVerified = "Yes";
let isFragile = "Yes";
let specialPackaging = "Yes";

if (inStock == "Yes" && qualityPassed == "Yes" && packagingCompleted == "Yes" && addressVerified == "Yes") {
    if (isFragile == "Yes") {
        if (specialPackaging == "Yes") {
            console.log("Dispatch Confirmed");
            console.log("Special Packaging Done for Fragile Product");
        } else {
            console.log("Rejected Special Packaging Required for Fragile Product");
        }
    } else {
        console.log("Dispatch Confirmed");
        console.log("Product Dispatched Successfully");
    }

    if (isFragile == "Yes" && specialPackaging == "Yes") {
        console.log("Handle With Care - Fragile Product");
    }
} else {
    console.log("Rejected Dispatch Requirements Not Satisfied");
}