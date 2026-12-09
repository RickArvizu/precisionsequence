// Precision Sequence - Main Script

function getShippingCost(subtotal) {
  if (subtotal > 250) return 0;
  if (subtotal > 100) return 12.95;
  return 17.95;
}

const PRODUCTS = [
  { id: 'retatrutide-10', name: 'Retatrutide', size: '10 mg', price: 110, purity: '≥99%', category: 'Metabolic', description: 'Retatrutide is a research-designated synthetic peptide classified as a triple receptor agonist — it incorporates structural motifs from the GLP-1, GIP, and glucagon receptor ligand families. Built on a modified GIP backbone with a C20 fatty diacid chain for albumin binding, it has the molecular formula C221H342N46O68, a weight of approximately 4,731.4 g/mol, and CAS number 2381089-83-2. The addition of glucagon receptor activity, achieved through specific amino acid substitutions, distinguishes it structurally from dual agonists. Supplied as a lyophilized powder, soluble in water.', img: 'reta 10mg vial.jpg' },
  { id: 'retatrutide-30', name: 'Retatrutide', size: '30 mg', price: 250, purity: '≥99%', category: 'Metabolic', description: 'Retatrutide is a research-designated synthetic peptide classified as a triple receptor agonist — it incorporates structural motifs from the GLP-1, GIP, and glucagon receptor ligand families. Built on a modified GIP backbone with a C20 fatty diacid chain for albumin binding, it has the molecular formula C221H342N46O68, a weight of approximately 4,731.4 g/mol, and CAS number 2381089-83-2. The addition of glucagon receptor activity, achieved through specific amino acid substitutions, distinguishes it structurally from dual agonists. Supplied as a lyophilized powder, soluble in water.', img: 'reta 30mg vial.jpg' },
  { id: 'nad-1000', name: 'NAD+', size: '1000 mg', price: 95, purity: '≥99%', category: 'Cellular', description: 'Nicotinamide adenine dinucleotide (NAD+) is a coenzyme found in all living cells. It is a dinucleotide — a molecule composed of two nucleotides linked through their phosphate groups — one containing adenine and the other nicotinamide, a derivative of vitamin B3. NAD+ has a molecular weight of 663.43 g/mol and the formula C21H27N7O14P2 (CAS 53-84-9). First described in 1906, NAD+ exists in two interconvertible forms: the oxidized form (NAD+) and the reduced form (NADH). In its research-grade form, it is a white lyophilized powder that dissolves readily in water but degrades when exposed to light or heat, requiring refrigerated storage.', img: 'vial-nad.jpg' },
  { id: 'klow-80', name: 'KLOW', size: '80 mg', price: 175, purity: '≥99%', category: 'Tissue & Repair', description: 'KLOW is a four-peptide research blend totaling 80mg of lyophilized powder. It contains BPC-157 (10mg), a 15-amino-acid synthetic peptide derived from a sequence found in human gastric juice protein; TB-500 (10mg), a 43-amino-acid fragment of the naturally occurring protein thymosin beta-4; GHK-Cu (50mg), a copper-bound tripeptide first isolated from human blood plasma in 1973; and KPV (10mg), a three-amino-acid fragment from the C-terminal region of alpha-melanocyte-stimulating hormone. The powder appears white to off-white with a faint blue tint from the copper in GHK-Cu. It dissolves readily in water and should be stored refrigerated at 2–8 °C. Each component is a well-characterized peptide with an established chemical identity and published molecular structure.', img: 'KLOW vial.jpg' },
  { id: 'cjc-ipa', name: 'CJC-1295 (no DAC) + IPA', size: 'Blend', price: 100, purity: '≥99%', category: 'GH Research', description: 'CJC-1295 (no DAC), also called Modified GRF (1-29), is a synthetic 29-amino acid peptide and modified analog of growth hormone-releasing hormone (GHRH). First synthesized in the early 2000s, it replicates the first 29 amino acids of native GHRH with four strategic substitutions at positions 2, 8, 15, and 27 that resist cleavage by dipeptidyl peptidase-IV (DPP-IV). The “no DAC” label means this version lacks the Drug Affinity Complex used in the longer-acting variant. Molecular formula: C152H252N44O42; weight: approximately 3,368 g/mol; CAS: 446036-97-1. Supplied as a lyophilized powder, soluble in water.', img: 'vial-cjc.jpg' },
  { id: 'ghk-cu-100', name: 'GHK-Cu', size: '100 mg', price: 65, purity: '≥99%', category: 'Copper Peptides', description: 'GHK-Cu is a copper-binding tripeptide — glycine, histidine and lysine (Gly-His-Lys) complexed with a copper(II) ion. It has the molecular formula C14H22CuN6O4, a molecular weight of 401.9 g/mol, and CAS number 89030-95-5. The free tripeptide without copper (GHK, CAS 49557-75-7) is a distinct compound: C14H24N6O4, 340.38 g/mol. Copper is held by three nitrogen donors — the glycine α-amino nitrogen, the deprotonated Gly–His amide nitrogen and the histidine imidazole — while the lysine side chain stays free. The resulting d-d absorption near 600 nm gives the complex its characteristic colour. First identified in human plasma in 1973, GHK-Cu is classified as a metallopeptide. It is supplied as a blue to blue-purple lyophilized powder, soluble in water, and should be kept refrigerated at 36–46 °F (2–8 °C) and protected from light.', img: 'vial-ghk.jpg' },
  { id: 'mots-c-40', name: 'MOTS-c', size: '40 mg', price: 84, purity: '≥99%', category: 'Metabolic', description: 'MOTS-c is a 16-amino-acid peptide with the molecular formula C101H152N28O22S2 and a molecular weight of 2,174.6 g/mol (CAS 1627580-64-6). First described in 2015, MOTS-c is unusual because it is encoded by mitochondrial DNA rather than nuclear DNA. It belongs to a class called mitochondrial-derived peptides (MDPs) — short peptides encoded within the mitochondrial genome. Its sequence (MRWQEMGYIFYPRKLR) is found within the 12S rRNA gene of mitochondrial DNA, a region not previously known to produce peptides. MOTS-c is supplied as a white to off-white lyophilized powder, soluble in water, and should be stored refrigerated at 2-8 degrees C.', img: 'vial-mots.jpg' },
  { id: '5-amino-1mq', name: '5-Amino-1MQ', size: 'Standard', price: 65, purity: '≥99%', category: 'Metabolic', description: '5-Amino-1MQ (5-amino-1-methylquinolinium) is a small-molecule quinolinium derivative and a selective, substrate-competitive inhibitor of nicotinamide N-methyltransferase (NNMT). It is most commonly supplied as the iodide salt, with the molecular formula C10H11IN2, a molecular weight of approximately 286.11 g/mol, and CAS number 42464-96-0. The active cation (C10H11N2+) consists of a methylated quinolinium ring bearing a 5-amino substituent. Supplied as a yellow to off-white crystalline powder, soluble in water and DMSO, stored refrigerated at 2–8 °C.', img: '5 Amino .jpg' },
  { id: 'tesamorelin', name: 'Tesamorelin', size: 'Standard', price: 135, purity: '≥99%', category: 'GH Research', description: 'Tesamorelin is a synthetic analog of growth hormone-releasing hormone (GHRH), composed of 44 amino acids with the molecular formula C221H366N72O67S and a molecular weight of 5,135.9 g/mol. It is also known by the research designation TH9507 (CAS 218949-48-5). Its structure is identical to naturally occurring human GHRH, except for a trans-3-hexenoic acid group added to the tyrosine at position 1, which increases its resistance to enzymatic breakdown. Tesamorelin is classified as a GHRH analog and is supplied as a lyophilized white to off-white powder, soluble in water. It requires refrigeration after reconstitution.', img: 'vial-tesa.jpg' },
  { id: 'dsip', name: 'DSIP', size: 'Standard', price: 90, purity: '≥99%', category: 'Neurological', description: 'Delta sleep-inducing peptide (DSIP) is a naturally occurring nonapeptide — a chain of nine amino acids — with the sequence Trp-Ala-Gly-Gly-Asp-Ala-Ser-Gly-Glu. It has a molecular weight of 848.81 g/mol and the formula C35H48N10O15 (CAS 62568-57-4). First isolated in 1977 from rabbit cerebral venous blood, DSIP is classified as amphiphilic, meaning it contains both water-attracting and water-repelling regions. The tryptophan residue at its N-terminus provides a characteristic UV absorbance signature used for laboratory identification. DSIP is a low-molecular-weight amphiphilic nonapeptide that can cross the blood-brain barrier — the selective membrane that separates circulating blood from brain tissue. It appears as a white lyophilized powder that is soluble in water.', img: 'vial-dsip.jpg' },
  { id: 'wolverine-20', name: 'Wolverine', size: '20 mg', price: 105, purity: '≥99%', category: 'Tissue & Repair', description: 'Wolverine is a two-component peptide blend containing equal parts BPC-157 and TB-500, available in two strengths: 5mg/5mg (10mg total) and 10mg/10mg (20mg total). BPC-157 is a 15-amino-acid synthetic peptide with the sequence Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val, derived from a partial sequence of human gastric juice protein. TB-500 is a 43-amino-acid synthetic fragment of thymosin beta-4, a small protein originally isolated from calf thymus tissue. The blend is supplied as a white lyophilized powder that dissolves readily in water. Store refrigerated at 2–8 °C.', img: 'vial-bpc.jpg' },
  { id: 'epithalon', name: 'Epithalon', size: 'Standard', price: 70, purity: '≥99%', category: 'Anti-Aging', description: 'Epithalon (also spelled Epitalon or Epithalone) is a synthetic tetrapeptide — a chain of four amino acids — with the sequence Ala-Glu-Asp-Gly. It has a molecular weight of 390.34 g/mol and the formula C14H22N4O9 (CAS 307297-39-8). It was first synthesized in the 1990s, modeled on the amino acid composition of epithalamin, a peptide extract from the bovine pineal gland. Epithalon is among the smallest peptides studied in bioregulation research. Its sequence contains two acidic residues — glutamic acid and aspartic acid — giving the molecule a net negative charge at physiological pH. It appears as a white lyophilized powder, dissolves readily in water, and requires refrigerated storage.', img: 'vial-epithalon.jpg' },
  { id: 'ipamorelin', name: 'Ipamorelin', size: 'Standard', price: 75, purity: '≥99%', category: 'GH Research', description: 'Ipamorelin is a synthetic pentapeptide — a chain of five amino acids — with the sequence Aib-His-D-2-Nal-D-Phe-Lys. It has a molecular weight of 711.86 g/mol and the formula C38H49N9O5 (CAS 170851-70-4). First described in the mid-1990s, it is classified as a growth hormone secretagogue (GHS), a category of compounds designed to interact with the ghrelin/GHS receptor. Its structure includes two non-standard amino acids — aminoisobutyric acid (Aib) and D-2-naphthylalanine (D-2-Nal) — which set it apart from naturally occurring peptides. Ipamorelin appears as a white to off-white lyophilized powder that dissolves readily in water and requires refrigerated storage.', img: 'vial-ipa.jpg' },
  { id: 'glutathione', name: 'Glutathione', size: 'Standard', price: 65, purity: '≥99%', category: 'Cellular', description: 'Glutathione in its reduced form (GSH) is the tripeptide γ-L-glutamyl-L-cysteinylglycine, the principal low-molecular-weight thiol found in most cell types. It has the molecular formula C10H17N3O6S, a molecular weight of 307.33 g/mol and CAS number 70-18-8. Unlike a conventional peptide, its glutamate is joined to cysteine through the side-chain (γ) carboxyl rather than an α-peptide bond, so it is assembled by dedicated enzymes rather than on the ribosome. The free cysteine thiol makes it a redox buffer that cycles between reduced GSH and the disulfide-linked dimer GSSG, a distinct compound (C20H32N6O12S2, 612.6 g/mol). Supplied in 500mg and 1000mg vials as a white to off-white crystalline powder, highly water-soluble, stored sealed and refrigerated at 2–8 °C.', img: 'Glutathione vial.jpg' },
  { id: 'selank', name: 'Selank', size: 'Standard', price: 75, purity: '≥99%', category: 'Neurological', description: 'Selank is a synthetic heptapeptide based on tuftsin, a naturally occurring tetrapeptide (Thr-Lys-Pro-Arg) found as a fragment of the immunoglobulin G heavy chain. First described in the late 1990s, it extends tuftsin with a Pro-Gly-Pro tripeptide tail to resist enzymatic breakdown. The compound has the molecular formula C33H57N11O9, a weight of 751.87 g/mol, and CAS number 129954-34-3. Also designated TP-7, it is supplied as a white to off-white lyophilized powder, readily soluble in water. The Pro-Gly-Pro extension resists cleavage by prolyl endopeptidases, giving Selank greater persistence than native tuftsin.', img: 'Selank vial.jpg' },
  { id: 'semax', name: 'Semax', size: 'Standard', price: 80, purity: '≥99%', category: 'Neurological', description: 'Semax is a synthetic heptapeptide derived from the 4-10 fragment of adrenocorticotropic hormone (ACTH), with an added Pro-Gly-Pro tripeptide tail for improved stability. It was first described in the late 1980s. The molecule has the sequence Met-Glu-His-Phe-Pro-Gly-Pro, a molecular weight of approximately 813.93 g/mol, and the molecular formula C37H51N9O10S. It dissolves readily in water and is supplied as a lyophilized powder. The Pro-Gly-Pro tail is a structural feature designed to resist breakdown by prolyl endopeptidases, giving Semax greater stability than the native ACTH fragment. CAS: 80714-61-0.', img: 'vial-semax.jpg' },
  { id: 'kisspeptin-10', name: 'Kisspeptin', size: '10 mg', price: 95, purity: '≥99%', category: 'Specialty', description: 'Kisspeptin-10 is a decapeptide — a chain of ten amino acids — with the sequence Tyr-Asn-Trp-Asn-Ser-Phe-Gly-Leu-Arg-Phe-NH₂. It is the shortest bioactive fragment of the kisspeptin-54 protein, which is encoded by the KISS1 gene, first identified in 1996 at Pennsylvania State University. The peptide has the molecular formula C₆₃H₈₃N₁₇O₁₄, a molecular weight of 1302.45 g/mol, and CAS number 374675-21-5. The C-terminal amide group on the final phenylalanine is a defining structural feature that distinguishes it from truncated kisspeptin variants. Supplied as a white lyophilized powder with purity of 98% or higher by HPLC, highly soluble in bacteriostatic water. Store refrigerated at 2–8 °C.', img: 'KISS vial.jpg' },
  { id: 'bac-water', name: 'BAC Water', size: '3 ml', price: 15, purity: 'Research Grade', category: 'Accessories', description: 'BAC Research Water is a laboratory-use solution containing purified water and 0.9% benzyl alcohol, supplied in a sealed vial for research applications only.', img: 'BAC 3ml vial.jpg' }
];

function applyNadPhoto() {
  if (!window.NAD_IMG) return;
  const nadPhoto = PRODUCTS.find(function (p) { return p.id === 'nad-1000'; });
  if (nadPhoto) nadPhoto.img = window.NAD_IMG;
}

if (!window.NAD_IMG) {
  document.write('<script src="nad-photo.js?v=1"><\/script>');
}

let cart = JSON.parse(localStorage.getItem('ps_cart') || '[]');

function enterSite() {
  document.getElementById('ageGate').style.display = 'none';
  localStorage.setItem('ps_age_verified', 'true');
}

function checkAge() {
  if (localStorage.getItem('ps_age_verified') === 'true') {
    document.getElementById('ageGate').style.display = 'none';
  }
}

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&' + 'amp;')
    .replace(/</g, '&' + 'lt;')
    .replace(/>/g, '&' + 'gt;')
    .replace(/"/g, '&' + 'quot;');
}

function priceInner(p) {
  const sale = lineUnit(p);
  if (sale < p.price - 0.001) return '<span class="ps-was">' + money(p.price) + '</span> ' + money(sale);
  return money(p.price);
}

function priceMarkup(p, cls) {
  return '<p class="' + (cls || 'ps-price') + '">' + priceInner(p) + '</p>';
}

function productCard(p) {
  const src = esc(p.img);
  return `<article class="ps-card">
    <a class="ps-card-media" href="product.html?id=${p.id}"><img src="${src}" alt="${esc(p.name)}" loading="lazy" onerror="this.src='vial-nad.jpg'"></a>
    <div class="ps-card-body">
      <p class="ps-meta">${esc(p.category)}</p>
      <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
      <p class="ps-meta">${esc(p.size)} · ${esc(p.purity)}</p>
      ${priceMarkup(p)}
      <button type="button" class="ps-btn" onclick="addToCart('${p.id}', 1)">Add to cart</button>
      <button type="button" class="ps-more" onclick="showMore('${p.id}')">Show more</button>
    </div>
  </article>`;
}

function renderProducts(containerId = 'productGrid', limit = 8) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const productsToShow = containerId === 'allProducts'
    ? catalogList()
    : (limit ? PRODUCTS.slice(0, limit) : PRODUCTS.slice());
  container.className = 'ps-grid';
  container.innerHTML = productsToShow.length
    ? productsToShow.map(productCard).join('')
    : '<p class="ps-empty">No peptides match that search. Clear a filter or try another name.</p>';
  const count = document.getElementById('resultCount');
  if (count && containerId === 'allProducts') {
    count.textContent = productsToShow.length + (productsToShow.length === 1 ? ' product' : ' products');
  }
}

let pageQty = 1;

function renderProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = PRODUCTS.find(p => p.id === id);
  const container = document.getElementById('productDetail');
  if (!container || !product) {
    if (container) container.innerHTML = '<p class="ps-empty">Product not found. <a href="shop.html">Back to shop</a></p>';
    return;
  }
  pageQty = 1;
  document.title = `${product.name} - ${product.size} | Precision Sequence`;
  const src = esc(product.img);
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
  const more = (related.length ? related : PRODUCTS.filter(p => p.id !== product.id)).slice(0, 4);
  container.innerHTML = `
    <div class="ps-wrap">
      <div class="ps-pdp">
        <div class="ps-pdp-media"><img src="${src}" alt="${esc(product.name)}" onerror="this.src='vial-nad.jpg'"></div>
        <div>
          <p class="ps-eyebrow">${esc(product.category)}</p>
          <h1>${esc(product.name)}</h1>
          <p class="ps-meta">${esc(product.size)} · ${esc(product.purity)} purity</p>
          ${priceMarkup(product, 'ps-price-lg')}
          <p class="ps-desc">${esc(product.description)}</p>
          <div class="ps-qty">
            <button type="button" onclick="bumpQty(-1)" aria-label="Decrease">−</button>
            <span id="qtyVal">1</span>
            <button type="button" onclick="bumpQty(1)" aria-label="Increase">+</button>
          </div>
          <button type="button" class="ps-btn" onclick="addToCart('${product.id}', pageQty)">Add to cart</button>
          <ul class="ps-checks">
            <li>Independently tested ≥99% purity</li>
            <li>Certificate of Analysis available</li>
            <li>Research use only — not for human or animal consumption</li>
          </ul>
        </div>
      </div>
      <div class="ps-related">
        <h2>Related peptides</h2>
        <div class="ps-grid">${more.map(productCard).join('')}</div>
      </div>
    </div>
  `;
}

function bumpQty(delta) {
  pageQty = Math.max(1, Math.min(20, pageQty + delta));
  const el = document.getElementById('qtyVal');
  if (el) el.textContent = String(pageQty);
}

function addToCart(productId, qty) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, name: product.name, size: product.size, price: product.price, img: product.img, qty });
  localStorage.setItem('ps_cart', JSON.stringify(cart));
  updateCartUI();
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  localStorage.setItem('ps_cart', JSON.stringify(cart));
  updateCartUI();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  localStorage.setItem('ps_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  if (el) el.textContent = count;
  const list = document.getElementById('cartItems');
  if (list) {
    list.innerHTML = cart.length ? cart.map(item => `
      <div class="ps-cart-item">
        <img src="${esc(item.img)}" alt="">
        <div>
          <strong>${esc(item.name)}</strong>
          <p class="ps-meta">${esc(item.size)} · ${money(lineUnit(item))}</p>
          <div class="ps-qty">
            <button type="button" onclick="changeQty('${item.id}', -1)">−</button>
            <span>${item.qty}</span>
            <button type="button" onclick="changeQty('${item.id}', 1)">+</button>
          </div>
        </div>
        <button type="button" class="ps-remove" onclick="removeFromCart('${item.id}')">Remove</button>
      </div>
    `).join('') : '<p class="ps-empty">Your cart is empty.</p>';
  }
  const sub = document.getElementById('cartSubtotal');
  if (sub) sub.textContent = money(cart.reduce((s, i) => s + lineUnit(i) * i.qty, 0));
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer) drawer.classList.toggle('open');
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer) drawer.classList.add('open');
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer) drawer.classList.remove('open');
}

function showMore(id) {
  window.location.href = 'product.html?id=' + id;
}

function initCatalog() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q') || '';
  const input = document.getElementById('shopSearch');
  if (input) input.value = q;
  renderProducts('allProducts', 0);
}

function catalogList() {
  const q = (document.getElementById('shopSearch') || {}).value || '';
  const term = q.trim().toLowerCase();
  if (!term) return PRODUCTS.slice();
  return PRODUCTS.filter(p => (p.name + ' ' + p.category + ' ' + p.size).toLowerCase().includes(term));
}

function openCatalogSearch() {
  const pop = document.getElementById('psSearch');
  if (pop) pop.classList.add('open');
  const input = document.getElementById('headerSearch');
  if (input) input.focus();
}

function closeCatalogSearch() {
  const pop = document.getElementById('psSearch');
  if (pop) pop.classList.remove('open');
}

function submitCatalogSearch(e) {
  e.preventDefault();
  const q = (document.getElementById('headerSearch') || {}).value || '';
  window.location.href = 'shop.html?q=' + encodeURIComponent(q);
}

document.addEventListener('DOMContentLoaded', function () {
  applyNadPhoto();
  checkAge();
  updateCartUI();
  loadSavedDesk();
  if (document.getElementById('shopSearch')) initCatalog();
  else if (document.getElementById('allProducts')) renderProducts('allProducts', 0);
  if (document.getElementById('productDetail')) renderProductPage();
  if (document.getElementById('checkoutApp')) renderCheckout();
  paintPromoNote();
});

function goCheckout() {
  if (!cart.length) {
    const note = document.getElementById('cartNote');
    if (note) note.textContent = 'Add a product before checkout.';
    return;
  }
  const note = document.getElementById('cartNote');
  if (note) note.textContent = '';
  localStorage.setItem('ps_cart', JSON.stringify(cart));
  window.location.href = 'checkout.html';
}

const WELCOME_PRICES = {};
PRODUCTS.forEach(p => {
  WELCOME_PRICES[p.id] = Math.round(p.price * 0.85);
});

const CLIENT_20_PRICES = {};
PRODUCTS.forEach(p => {
  CLIENT_20_PRICES[p.id] = Math.round(p.price * 0.80);
});

const DESKS = {
  ASHLEY1218: { label: 'Ashley 20% Off', prices: CLIENT_20_PRICES },
  KRISTEN0220: { label: 'Kristen 20% Off', prices: CLIENT_20_PRICES },
  TAMMIE1218: { label: 'Tammie 20% Off', prices: CLIENT_20_PRICES },
  ADRIANNA: { label: 'Adrianna 20% Off', prices: CLIENT_20_PRICES },
  WELCOME2027: { label: 'Welcome 15% Off', prices: WELCOME_PRICES },
  OVERRIDEASH: { label: 'ORAsh', override: true, receiptCode: 'ORAsh' },
  OVERRIDEKRIS: { label: 'ORKris', override: true, receiptCode: 'ORKris' },
  OVERRIDEPS: { label: 'ORps', override: true, receiptCode: 'ORps' },
  OVERRIDETAM: { label: 'ORTam', override: true, receiptCode: 'ORTam' },
  OVERRIDEADRI: { label: 'ORAdri', override: true, receiptCode: 'ORAdri' }
};

let appliedDesk = null;

function cleanDeskCode(raw) {
  return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function money(n) {
  return `$${Number(n).toFixed(2)}`;
}

function updateOverridePrice(itemId, newPrice) {
  const item = cart.find(i => i.id === itemId);
  if (item) {
    item.overridePrice = parseFloat(newPrice) || 0;
    localStorage.setItem('ps_cart', JSON.stringify(cart));
    refreshPrices();
  }
}

function setPromoNote(text) {
  ['shopPromoNote', 'deskNote'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.textContent = text || '';
  });
}

function loadSavedDesk() {
  if (appliedDesk) return;
  const saved = sessionStorage.getItem('ps_desk');
  if (saved && DESKS[saved]) {
    const desk = DESKS[saved];
    appliedDesk = { code: saved, label: desk.label, prices: desk.prices, override: desk.override, receiptCode: desk.receiptCode };
  }
}

function paintPromoNote() {
  const input = document.getElementById('shopPromo');
  if (input && appliedDesk && document.activeElement !== input) input.value = appliedDesk.code;
  const note = document.getElementById('shopPromoNote');
  if (!note) return;
  note.innerHTML = appliedDesk
    ? esc(appliedDesk.label) + ' is applied. Prices include this code. <button type="button" class="underline" onclick="clearDeskCode()">Remove</button>'
    : '';
}

function refreshPrices() {
  updateCartUI();
  if (document.getElementById('allProducts')) renderProducts('allProducts', 0);
  if (document.getElementById('productGrid')) renderProducts('productGrid', 8);
  if (document.getElementById('productDetail')) renderProductPage();
  if (document.getElementById('checkoutApp')) renderCheckout();
  paintPromoNote();
}

async function applyDeskCode(inputId) {
  const input = document.getElementById(inputId || 'deskCode') || document.getElementById('shopPromo');
  const code = cleanDeskCode(input && input.value);
  const desk = DESKS[code];

  if (!desk) {
    appliedDesk = null;
    sessionStorage.removeItem('ps_desk');
    refreshPrices();
    setPromoNote(code ? 'That promo code is not active.' : 'Enter a promo code, or continue at the listed price.');
    return;
  }

  if (code === 'WELCOME2027') {
    const email = prompt('Enter the email address that received the WELCOME2027 code:');
    if (!email || !email.includes('@')) {
      setPromoNote('A valid email is required for the welcome code.');
      return;
    }

    setPromoNote('Checking code...');

    try {
      const res = await fetch('/api/check-promo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code }),
      });
      const data = await res.json();

      if (!res.ok || data.valid === false) {
        appliedDesk = null;
        sessionStorage.removeItem('ps_desk');
        refreshPrices();
        setPromoNote(data.message || 'This welcome code has already been used with this email.');
        return;
      }
    } catch (err) {
      console.error(err);
      setPromoNote('Could not verify the code. Please try again.');
      return;
    }
  }

  appliedDesk = { code, label: desk.label, prices: desk.prices, override: desk.override, receiptCode: desk.receiptCode };
  sessionStorage.setItem('ps_desk', code);
  refreshPrices();
  setPromoNote(desk.label + ' applied. Prices updated.');
}

function clearDeskCode() {
  appliedDesk = null;
  sessionStorage.removeItem('ps_desk');
  const input = document.getElementById('deskCode') || document.getElementById('shopPromo');
  if (input) input.value = '';
  refreshPrices();
  setPromoNote('');
}

function lineUnit(item) {
  if (appliedDesk && appliedDesk.override && item.overridePrice != null) return item.overridePrice;
  if (appliedDesk && appliedDesk.prices && appliedDesk.prices[item.id] != null) return appliedDesk.prices[item.id];
  return item.price;
}

function renderCheckout() {
  const lines = document.getElementById('checkoutLines');
  const summary = document.getElementById('checkoutSummary');
  if (!lines || !summary) return;
  if (!cart.length) {
    lines.innerHTML = '<p class="ps-empty">Your cart is empty. <a href="shop.html">Continue shopping</a></p>';
    summary.innerHTML = '';
    const totalEl = document.getElementById('squarePayTotal');
    if (totalEl) totalEl.textContent = '$0.00';
    return;
  }
  lines.innerHTML = cart.map(item => {
    const unit = lineUnit(item);
    const was = unit < item.price - 0.001 ? `<span class="ps-was">${money(item.price)}</span> ` : '';
    const overrideInput = (appliedDesk && appliedDesk.override)
      ? `<input type="number" step="0.01" min="0" value="${unit}" onchange="updateOverridePrice('${item.id}', this.value)" class="w-20 border rounded px-1 py-0.5 text-sm">`
      : money(unit);
    return `<div class="flex justify-between items-start py-3 border-b">
      <div>
        <strong>${esc(item.name)}</strong>
        <p class="ps-meta">${esc(item.size)} × ${item.qty}</p>
      </div>
      <div class="text-right">
        ${was}${overrideInput}
        <p class="font-semibold">${money(unit * item.qty)}</p>
      </div>
    </div>`;
  }).join('');

  const subtotal = cart.reduce((s, i) => s + lineUnit(i) * i.qty, 0);
  const delivery = (typeof getDeliveryCost === 'function') ? getDeliveryCost(subtotal) : getShippingCost(subtotal);
  const total = subtotal + delivery;
  const deliveryLabel = (typeof getDeliveryLabel === 'function') ? getDeliveryLabel() : 'Shipping';

  summary.innerHTML = `
    <div class="flex justify-between py-2"><span>Subtotal</span><span>${money(subtotal)}</span></div>
    <div class="flex justify-between py-2"><span>${deliveryLabel}</span><span>${delivery === 0 ? 'Free' : money(delivery)}</span></div>
    <div class="flex justify-between py-3 border-t font-bold text-lg"><span>Total</span><span>${money(total)}</span></div>
  `;
  const totalEl = document.getElementById('squarePayTotal');
  if (totalEl) totalEl.textContent = money(total);
}

function openMobile() {
  document.getElementById('psMobile').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobile() {
  document.getElementById('psMobile').classList.remove('open');
  document.body.style.overflow = '';
}

