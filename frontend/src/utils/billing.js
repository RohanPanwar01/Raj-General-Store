
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const SHOP_NAME = "RAJ GENERAL STORE";
const WHATSAPP_NUMBER = "917489522034";

const APPS_SCRIPT_URL = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL;

export function generateBillNumber() {
  return `RGS-${Date.now()}`;
}

export function generateBillPdf(order) {
  const doc = new jsPDF();

  const {
    billNo,
    date,
    customerName,
    mobile,
    address,
    items,
    total
  } = order;

  doc.setFontSize(20);
  doc.text(SHOP_NAME, 105, 18, { align: "center" });

  doc.setFontSize(10);
  doc.text("Customer Invoice", 105, 26, { align: "center" });

  doc.line(15, 32, 195, 32);

  doc.text(`Bill No: ${billNo}`, 15, 42);
  doc.text(`Date: ${date}`, 15, 49);
  doc.text(`Customer: ${customerName}`, 15, 58);
  doc.text(`Mobile: ${mobile}`, 15, 65);
  doc.text(`Address: ${address || "-"}`, 15, 72);

  autoTable(doc, {
    startY: 82,
    head: [["Product", "Qty", "Price", "Amount"]],
    body: items.map(item => [
      item.name,
      item.quantity,
      `Rs. ${item.price}`,
      `Rs. ${item.price * item.quantity}`
    ]),
    theme: "grid"
  });

  const finalY = doc.lastAutoTable.finalY + 15;

  doc.setFontSize(14);
  doc.text(`Grand Total: Rs. ${total}`, 195, finalY, {
    align: "right"
  });

  doc.setFontSize(10);
  doc.text("Thank you for shopping with us!", 105, finalY + 20, {
    align: "center"
  });

  doc.save(`${billNo}.pdf`);
}

export async function saveBillRecord(order) {
  if (!APPS_SCRIPT_URL) {
    throw new Error("Google Apps Script URL is missing.");
  }

  const payload = {
    ...order,
    items: JSON.stringify(order.items)
  };

  // Apps Script receives this form submission.
  // no-cors means the browser cannot read the response.
  await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    body: new URLSearchParams({
      payload: JSON.stringify(payload)
    })
  });
}

export function openWhatsAppOrder(order) {
  const message = `
New Order - ${SHOP_NAME}

Bill No: ${order.billNo}
Customer: ${order.customerName}
Mobile: ${order.mobile}

${order.items.map(item =>
  `${item.name} x ${item.quantity} = Rs. ${item.price * item.quantity}`
).join("\n")}

Total: Rs. ${order.total}

Please find the bill PDF attached.
`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
}
