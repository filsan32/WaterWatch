// controllers/mpesaCallback.js

import Payment from "../models/Payment.js";
import Bill from "../models/Bill.js";

export const mpesaCallback = async (req, res) => {
  try {
    const callback = req.body.Body.stkCallback;

    console.log("📥 M-PESA CALLBACK:", JSON.stringify(callback, null, 2));

    if (callback.ResultCode !== 0) {
      return res.json({ success: false });
    }

    const metadata = callback.CallbackMetadata.Item;

    const getValue = (name) =>
      metadata.find((i) => i.Name === name)?.Value;

    const amount = getValue("Amount");
    const phone = getValue("PhoneNumber");
    const transactionId = getValue("MpesaReceiptNumber");

    // ✅ SAVE PAYMENT
    const payment = await Payment.create({
      amount,
      phone,
      transactionId,
      method: "M-Pesa",
      status: "completed"
    });

    // ✅ MARK BILL AS PAID
    await Bill.updateMany(
      { status: { $ne: "paid" } },
      { status: "paid" }
    );

    res.json({ success: true });

  } catch (error) {
    console.error("❌ CALLBACK ERROR:", error);
    res.status(500).json({ success: false });
  }
};