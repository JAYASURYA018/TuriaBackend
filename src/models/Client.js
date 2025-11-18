const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
  businessEntity: String,
  businessName: { type: String, required: true },
  contactName: { type: String, required: true },
  contactNumber: String,
  email: String,
  currency: { type: String, default: "INR" },
  gstin: { type: String, required: true },
  state: { type: String, required: true },
  address: String,
  pincode: String,
  gstRegDate: Date
}, { timestamps: true });

module.exports = mongoose.model("Client", clientSchema);
