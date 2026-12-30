
import { X, Minus, Plus, Trash2 } from "lucide-react";

import {
  generateBillNumber,
  generateBillPdf,
  saveBillRecord,
  openWhatsAppOrder
} from "../utils/billing";

export default function CartDrawer({
  open,
  onClose,
  cart,
  onQty,
  total,
  details,
  onDetails
}) {

  const handleCheckout = async () => {

    // Validate customer details
    if (!details.name.trim() || !details.phone.trim()) {
      alert("Please enter customer name and mobile number.");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    // Generate unique bill number
    const billNo = generateBillNumber();

    // Prepare order details
    const order = {
      billNo,
      date: new Date().toLocaleString("en-IN"),
      customerName: details.name,
      mobile: details.phone,
      address: details.address,

      items: cart.map(item => ({
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.qty)
      })),

      total: Number(total)
    };

    try {

      // Generate and download PDF invoice
      generateBillPdf(order);

      // Open WhatsApp with order information
      openWhatsAppOrder(order);

      // Automatically save bill record in Google Sheets
      await saveBillRecord(order);

      console.log("Bill record submitted:", billNo);

    } catch (error) {

      console.error("Checkout error:", error);

      alert(
        "There was a problem generating or saving the bill. Please check your connection and Google Apps Script setup."
      );

    }
  };

  return (
    <>
      {/* Cart overlay */}
      <button
        aria-label="Close cart overlay"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/40 transition ${
          open
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Cart drawer */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white p-5 shadow-2xl transition-transform duration-300 ${
          open
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >

        {/* Header */}
        <div className="mb-5 flex items-center justify-between">

          <h2 className="text-xl font-bold">
            Your Shopping Cart
          </h2>

          <button
            onClick={onClose}
            aria-label="Close cart"
          >
            <X />
          </button>

        </div>

        {/* Cart products */}
        <div className="min-h-0 flex-1 overflow-y-auto">

          {cart.length === 0 ? (

            <p className="py-10 text-center text-slate-500">
              Your cart is empty.
            </p>

          ) : (

            cart.map(product => (

              <div
                key={product.id}
                className="flex items-center justify-between gap-3 border-b py-4"
              >

                <div className="min-w-0">

                  <b className="block truncate text-sm">
                    {product.name}
                  </b>

                  <span className="text-sm text-slate-500">
                    ₹{product.price} × {product.qty}
                  </span>

                </div>

                {/* Quantity controls */}
                <div className="flex items-center gap-2">

                  <button
                    onClick={() => onQty(product.id, -1)}
                    className="rounded border p-1"
                  >
                    <Minus size={14} />
                  </button>

                  <span className="w-4 text-center text-sm">
                    {product.qty}
                  </span>

                  <button
                    onClick={() => onQty(product.id, 1)}
                    className="rounded border p-1"
                  >
                    <Plus size={14} />
                  </button>

                  <button
                    onClick={() =>
                      onQty(product.id, -product.qty)
                    }
                    className="ml-1 text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

        {/* Checkout section */}
        <div className="border-t pt-4">

          {/* Total */}
          <div className="mb-4 flex justify-between text-lg font-bold">

            <span>Total</span>

            <span>
              ₹{total.toLocaleString("en-IN")}
            </span>

          </div>

          {/* Customer details */}
          <h3 className="mb-2 font-bold">
            Customer Details
          </h3>

          <input
            value={details.name}
            onChange={e =>
              onDetails("name", e.target.value)
            }
            placeholder="Your Name"
            className="field"
          />

          <input
            value={details.phone}
            onChange={e =>
              onDetails("phone", e.target.value)
            }
            placeholder="Your Mobile Number"
            type="tel"
            className="field"
          />

          <textarea
            value={details.address}
            onChange={e =>
              onDetails("address", e.target.value)
            }
            placeholder="Delivery Address"
            rows="2"
            className="field resize-none"
          />

          {/* Generate bill and checkout */}
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="mt-2 w-full rounded-md bg-[#159b55] px-4 py-3 font-bold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            GENERATE BILL & CHECKOUT
          </button>

          <p className="mt-2 text-center text-xs text-slate-500">
            Your PDF invoice will download and your order
            details will open in WhatsApp.
          </p>

        </div>

      </aside>
    </>
  );
}
