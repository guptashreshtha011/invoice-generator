# 📄 Shutter Pixels Invoice Generator

An elegant web-based invoice generator inspired by the original **Shutter Pixels** design.  
This project allows you to create professional invoices with customizable services, automatic tax calculation, and playful coupon logic.

---

## 🚀 Features
- Collects customer details (name, address, order date, delivery date).
- Dynamic service entry (choose number of services, add name, units, cost).
- Automatic subtotal, 18% tax, and total calculation.
- Coupon codes:
  - `PARTY` → Final cost becomes text "PARTY".
  - `BHAI` → Final cost is 50% of total.
- Fixed payment details (SBI account, IFSC, UPI).
- Contact info displayed at bottom right.
- Elegant invoice layout with "Thank you" footer.
- Print to PDF option for easy download and sharing.

---

## 📂 Folder Structure
invoice-generator/
│
├── index.html          # Main entry point (form + invoice preview)
├── style/
│   └── main.css        # Core styling for layout, tables, typography
├── js/
│   └── app.js          # Invoice logic (form handling, calculations, coupon rules)
├── assets/
│   ├── logo.png        # (Optional) Shutter Pixels logo or branding
│   └── fonts/          # Custom fonts if needed
├── invoices/           # (Optional) Saved/generated invoices (PDFs or HTML exports)
├── README.md           # Project notes, setup instructions
└── package.json        # If you later add npm dependencies (e.g., html2pdf.js)

---

## ⚙️ Setup & Usage
1. Clone or download this repository.
2. Open `index.html` in any modern browser.
3. Fill out the form:
   - Enter coupon code (optional).
   - Enter customer details.
   - Select number of services and fill in each service.
4. Click **Generate Invoice** to preview.
5. Click **Download/Print PDF** to save or share.

---

## 🌐 Hosting
You can host this project easily:
- **GitHub Pages**: Push to a GitHub repo and enable Pages.
- **Netlify / Vercel**: Drag-and-drop deployment.
- **Any static hosting**: Just upload the folder.

---

## 🧾 Payment Details (Static)
- Bank Name: SBI  
- Account No.: 42804717273  
- IFSC Code: SBIN0002998  
- Holder Name: Shreshtha Gupta  
- UPI ID: 7856015762@kotak811  

---

## 📞 Contact Info
- Phone: +91-7865016728  
- Phone: +977-970-6558393  
- Email: shutter.pixels0@gmail.com  

---

## 🙏 Credits
Designed and developed by **Shreshtha Gupta**  
Inspired by the original Shutter Pixels invoice design.