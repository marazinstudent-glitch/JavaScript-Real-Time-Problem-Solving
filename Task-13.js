let signalColour = "Green";
let emergencyVehicle = "No";
let pedestrianCrossing = "No";
let policeOverride = "No";
let policeInstruction = "Move";

if (signalColour == "Red" || signalColour == "Yellow" || signalColour == "Green") {
    if (policeOverride == "Yes") {
        console.log("Follow Police Instruction: " + policeInstruction);
    } else {
        if (emergencyVehicle == "Yes") {
            console.log("Give Priority to Emergency Vehicle");
            console.log("Vehicle Action: Move");
        } else if (pedestrianCrossing == "Yes") {
            console.log("Pedestrian Crossing Active");
            console.log("Vehicle Action: Stop");
        } else {
            switch (signalColour) {
                case "Red":
                    console.log("Vehicle Action: Stop");
                    break;
                case "Yellow":
                    console.log("Vehicle Action: Prepare to Stop");
                    break;
                case "Green":
                    console.log("Vehicle Action: Move");
                    break;
            }
        }
    }
} else {
    console.log("Invalid Signal Colour");
}