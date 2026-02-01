let itemName = "Magnetic Widget";
let unitCost = 3.25;
let currentStock = 120;
let reorderLevel = 150;    
let targetStock = 500;      
let weeklyDemand = 45;      
let supplierLeadTimeWeeks = 2;

let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks;
let reorderQuantity = reorderNow ? Math.ceil(stockDeficit) : 0;
let estimatedReorderCost = reorderQuantity * unitCost;

console.log("--- Inventory Status Report: " + itemName + " ---");
console.log("Current Stock:        " + currentStock);
console.log("Weeks of Cover:       " + weeksOfCover.toFixed(2));
console.log("Reorder Recommended:  " + reorderNow);

if (reorderNow) {
    console.log("Order Quantity:       " + reorderQuantity + " units");
    console.log("Estimated Total Cost: $" + estimatedReorderCost.toFixed(2));
} else {
    console.log("Status:               Stock levels are sufficient.");
}
console.log("-------------------------------------------");