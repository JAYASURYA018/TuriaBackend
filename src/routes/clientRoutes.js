const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/clientController");

router.post("/", ctrl.createClient);
router.get("/:id", ctrl.getClientById);
router.put("/:id", ctrl.updateClient);
router.delete("/:id", ctrl.deleteClient);

module.exports = router;
