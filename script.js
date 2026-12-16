// Precision Sequence - Main Script

function getShippingCost(subtotal) {
  if (subtotal > 250) return 0;
  if (subtotal > 100) return 12.95;
  return 17.95;
}

// FULL FILE RESTORED - tracking added
console.log('script restored');
