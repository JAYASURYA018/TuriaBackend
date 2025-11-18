const Client = require("../models/Client");

async function createClient(req, res, next) {
  try {
    console.log("createClient called with body:", req.body);
    const client = new Client(req.body);
    await client.save();
    console.log("Client saved:", client._id);
    res.status(201).json({ success: true, client });
  } catch (err) {
    console.error("Error creating client:", err.message || err);
    next(err);
  }
}

async function getClientById(req, res, next) {
  try {
    const id = req.params.id;
    console.log("getClientById:", id);
    const client = await Client.findById(id);
    if (!client) return res.status(404).json({ success: false, error: "Client not found" });
    res.json({ success: true, client });
  } catch (err) {
    console.error("Error fetching client:", err);
    next(err);
  }
}

async function updateClient(req, res, next) {
  try {
    const { id } = req.params;
    console.log("updateClient:", id, req.body);
    const client = await Client.findByIdAndUpdate(id, req.body, { new: true });
    if (!client) return res.status(404).json({ success: false, error: "Client not found" });
    res.json({ success: true, client });
  } catch (err) {
    console.error("Error updating client:", err);
    next(err);
  }
}

async function deleteClient(req, res, next) {
  try {
    const { id } = req.params;
    console.log("deleteClient:", id);
    const client = await Client.findByIdAndDelete(id);
    if (!client) return res.status(404).json({ success: false, error: "Client not found" });
    res.json({ success: true });
  } catch (err) {
    console.error("Error deleting client:", err);
    next(err);
  }
}

module.exports = { createClient, getClientById, updateClient, deleteClient };
