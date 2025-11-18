const express = require("express");
const router = express.Router();
const { verifyGst } = require("../controllers/gstController");

router.post("/verify", verifyGst);

module.exports = router;
