// delivery.js - calculates the delivery fee for an order
// Rules: free for members or orders of 50 or more, otherwise 3 + 0.5 per km

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const paidFee = 3 + distanceKm * 0.5;

// decision
let fee;
if (isMember || orderTotal >= 50) {
  fee = 0;
} else {
  fee = paidFee;
}

// result
console.log(
  `Order: ${orderTotal}, distance: ${distanceKm} km, member: ${isMember}, delivery fee: ${fee}`,
);
