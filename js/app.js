// Grab elements
const servicesDiv = document.getElementById('services');
const svcCountSel = document.getElementById('serviceCount');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const invoiceDiv = document.getElementById('invoice');

// Render service input fields based on count
function renderServiceInputs() {
  servicesDiv.innerHTML = '';
  const n = parseInt(svcCountSel.value, 10);
  for (let i = 1; i <= n; i++) {
    const wrap = document.createElement('div');
    wrap.className = 'card';
    wrap.innerHTML = `
      <h3>Service ${i}</h3>
      <label>Service name *</label>
      <input class="svcName" required placeholder="e.g., Website Cost" />
      <div class="row">
        <div>
          <label>Units *</label>
          <input class="svcUnits" type="number" min="0" step="1" required placeholder="e.g., 1" />
        </div>
        <div>
          <label>Cost per unit *</label>
          <input class="svcCost" type="number" min="0" step="0.01" required placeholder="e.g., 1000" />
        </div>
      </div>
    `;
    servicesDiv.appendChild(wrap);
  }
}
svcCountSel.addEventListener('change', renderServiceInputs);
renderServiceInputs();

// Format date nicely
function fmtDate(dStr) {
  if (!dStr) return '—';
  const d = new Date(dStr);
  const opts = { year: 'numeric', month: 'long', day: '2-digit' };
  return d.toLocaleDateString('en-IN', opts);
}

// Build invoice preview
function buildInvoice() {
  const coupon = document.getElementById('coupon').value.trim();
  const custName = document.getElementById('custName').value.trim();
  const custAddr = document.getElementById('custAddr').value.trim();
  const orderDate = document.getElementById('orderDate').value;
  const deliveryDate = document.getElementById('deliveryDate').value;

  if (!custName || !orderDate || !deliveryDate) {
    alert('Please fill Customer Name, Order Date, and Delivery Date.');
    return;
  }

  const names = Array.from(document.querySelectorAll('.svcName')).map(i => i.value.trim());
  const units = Array.from(document.querySelectorAll('.svcUnits')).map(i => parseFloat(i.value || 0));
  const costs = Array.from(document.querySelectorAll('.svcCost')).map(i => parseFloat(i.value || 0));

  let subTotal = 0;
  let lineItemsHTML = '';
  for (let i = 0; i < names.length; i++) {
    const name = names[i] || `Service ${i+1}`;
    const u = isNaN(units[i]) ? 0 : units[i];
    const c = isNaN(costs[i]) ? 0 : costs[i];
    const line = u * c;
    subTotal += line;

    lineItemsHTML += `
      <tr>
        <td>${name}</td>
        <td>${u}</td>
        <td>${c}</td>
        <td>${line}</td>
      </tr>
    `;
  }

  const tax = +(subTotal * 0.18).toFixed(2);
  const total = +(subTotal + tax).toFixed(2);

  // Coupon logic
  let finalDisplay = total;
  if (coupon.toUpperCase() === 'PARTY') {
    finalDisplay = 'PARTY';
  } else if (coupon.toUpperCase() === 'BHAI') {
    finalDisplay = +(total * 0.5).toFixed(2);
  }

  // Render invoice HTML
  invoiceDiv.innerHTML = `
    <div class="inv-header">
      <div class="brand">SHUTTER PIXELS</div>
      <div class="title">INVOICE</div>
    </div>

    <div class="meta">
      <div>
        <div class="section-title">Invoice to</div>
        <div>${custName}</div>
        <div style="color:#666;">${custAddr || '—'}</div>
      </div>
      <div>
        <div class="section-title">Dates</div>
        <div>Order date: ${fmtDate(orderDate)}</div>
        <div>Delivery date: ${fmtDate(deliveryDate)}</div>
      </div>
    </div>

    <div class="section-title">Services</div>
    <table>
      <thead>
        <tr>
          <th>Description</th>
          <th>Units</th>
          <th>Cost</th>
          <th>Subtotal</th>
        </tr>
      </thead>
      <tbody>${lineItemsHTML}</tbody>
    </table>

    <table class="totals">
      <tr><td>Sub-total</td><td>${subTotal}</td></tr>
      <tr><td>Tax (18%)</td><td>${tax}</td></tr>
      <tr><td>Total</td><td>${total}</td></tr>
      <tr><td>Coupon code</td><td>${coupon || '—'}</td></tr>
      <tr><td>Final cost</td><td>${finalDisplay}</td></tr>
    </table>

    <div class="flex-line">
      <div class="payment">
        <div class="section-title">Payment details</div>
        <div>Bank Name: SBI</div>
        <div>Account No.: 42804717273</div>
        <div>IFSC Code: SBIN0002998</div>
        <div>Holder Name: Shreshtha Gupta</div>
        <div>UPI ID: 7856015762@kotak811</div>
      </div>
      <div class="contact">
        <div class="section-title">Contact info</div>
        <div>Phone: +91-7865016728</div>
        <div>Phone: +977-970-6558393</div>
        <div>Email: shutter.pixels0@gmail.com</div>
      </div>
    </div>

    <div class="footer">Thank you</div>
  `;
}

// Event listeners
generateBtn.addEventListener('click', buildInvoice);
downloadBtn.addEventListener('click', () => window.print());