const { fetchGstDetailsFromMasterGst } = require("../utils/masterGstApi");

async function verifyGst(req, res, next) {
  try {
    const { gstin } = req.body;
    console.log("verifyGst called with:", gstin);
    if (!gstin) return res.status(400).json({ success: false, error: "GSTIN required" });

    const result = await fetchGstDetailsFromMasterGst(gstin);

    // result expected shape: { success: true, data: {...} } or { success:false, error: 'reason' }
    if (result && result.success) {
      return res.json({ success: true, data: result.data });
    }

    // fallback / failure
    console.log("MasterGST lookup failed or returned invalid. Falling back to mock lookup.");
    // fallback handled inside masterGstApi usually; but if not:
    return res.json({ success: false, error: result.error || "Failed to fetch GST details" });
  } catch (err) {
    console.error("verifyGst error:", err);
    next(err);
  }
}

module.exports = { verifyGst };
