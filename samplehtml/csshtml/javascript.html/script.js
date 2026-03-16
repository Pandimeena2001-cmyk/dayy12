// 1. Declare Constant
const COMPANY_NAME = "Innovate Corp";
console.log("Company Name:", COMPANY_NAME);

// 2. Declare Dynamic
 projectCount = 5;
 console.log("Initial Project Count:", projectCount);

// 3. Check Type
 console.log("Type of projectCount:", typeof projectCount);

// 4. Reassign
 projectCount = 6;
 console.log("Updated Project Count:", projectCount);

// 5. Declare Boolean
 const hasPermission = true;
 console.log("Has Permission:", hasPermission);

// 6. Undefined Variable
 let futureFeature;
 console.log("Future Feature Value:", futureFeature);
 console.log("Future Feature Type:", typeof futureFeature);

// 7. Array Declaration
 const WEEKDAYS = ["Mon", "Tue", "Wed"];
 console.log("Weekdays Array:", WEEKDAYS);

// 8. Access Array Item
 console.log("First Weekday:", WEEKDAYS[0]);

// 9. Object Declaration
 const widget = {
     color: "blue",
     price: 25
};
 console.log("Widget Object:", widget);

// 10. Template Literal Output
 console.log(`Welcome to ${COMPANY_NAME}. We currently have ${projectCount} active projects.`);





// 1. Arithmetic Calculation
const num1 = 25;
const num2 = 4;
let remainder = num1 % num2;
console.log("Remainder:", remainder);

// 2. Assignment Shorthand
let counter = 10;
counter += 5;
console.log("Counter value:", counter);

// 3. Strict Equality
console.log("5 === '5' :", 5 === "5");

// 4. Logical OR Condition
const isWeekend = false;
const isHoliday = true;

if (isWeekend || isHoliday) {
    console.log("Time to relax!");
}

// 5. Basic if/else
const trafficLight = "red";

if (trafficLight === "red") {
    console.log("Stop!");
} else {
    console.log("Go!");
}

// 6. else if Chain
if (trafficLight === "red") {
    console.log("Stop!");
} else if (trafficLight === "yellow") {
    console.log("Slow Down.");
} else {
    console.log("Go!");
}

// 7. Complex AND Condition
const isRaining = true;
const hasUmbrella = false;

if (isRaining && !hasUmbrella) {
    console.log("Stay inside.");
}

// 8. Switch Setup
const productCode = "PRO";

switch (productCode) {
    case "PRO":
        console.log("Processor");
        break;
    case "RAM":
        console.log("Memory");
        break;
    default:
        console.log("Unknown Device");
}

// 9. Greater Than / Equal To
const studentScore = 75;

if (studentScore >= 50) {
    console.log("Passed");
}

// 10. Combined Logic (NOT operator)
const hasError = false;

if (!hasError) {
    console.log("System Clear");
}