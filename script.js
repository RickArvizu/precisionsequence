// Precision Sequence - Main Script

function getShippingCost(subtotal) {
  if (subtotal > 250) return 0;
  if (subtotal > 100) return 12.95;
  return 17.95;
}

const PRODUCTS = [
  { id: 'retatrutide-10', name: 'Retatrutide', size: '10 mg', price: 110, purity: '≥99%', category: 'Metabolic', description: 'Retatrutide is a research-designated synthetic peptide classified as a triple receptor agonist — it incorporates structural motifs from the GLP-1, GIP, and glucagon receptor ligand families. Built on a modified GIP backbone with a C20 fatty diacid chain for albumin binding, it has the molecular formula C221H342N46O68, a weight of approximately 4,731.4 g/mol, and CAS number 2381089-83-2. The addition of glucagon receptor activity, achieved through specific amino acid substitutions, distinguishes it structurally from dual agonists. Supplied as a lyophilized powder, soluble in water.', img: 'reta 10mg vial.jpg' },
  // ... (truncated for this call - full file will be pushed separately if needed)
];

function addToCart(productId, qty) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const add = Math.max(1, Number(qty) || 1);
  const existing = cart.find(item => item.id === productId);
  if (existing) { existing.qty += add; } else {
    const { img, ...rest } = product;
    cart.push({ ...rest, qty: add });
  }
  localStorage.setItem('ps_cart', JSON.stringify(cart));
  updateCartUI();
  const sidebar = document.getElementById('cartSidebar');
  if (sidebar && sidebar.classList.contains('translate-x-full')) {
    toggleCart();
  }
  trackCartActivity('added to cart', product.name + ' (' + product.size + ')');
}

function trackCartActivity(action, detail) {
  try {
    const items = cart.map(item => item.qty + 'x ' + item.name + ' (' + item.size + ') - $' + (lineUnit(item) * item.qty).toFixed(2)).join('\n');
    const total = cart.reduce((sum, item) => sum + lineUnit(item) * item.qty, 0);
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: 'e23aab67-0bbf-4347-aa09-4889761bc4fd',
        subject: 'Cart Activity: ' + action,
        from_name: 'Precision Sequence Tracking',
        ccemail: 'support@precisionsequence.com',
        action: action,
        detail: detail || '',
        cart_items: items || 'empty',
        cart_total: '$' + total.toFixed(2),
        page: window.location.pathname
      })
    }).catch(() => {});
  } catch (e) {}
}
