const express = require("express");
const Triage = require("../models/Triage");

const router = express.Router();

/* SAVE TRIAGE (NURSE DESK) */
router.post("/", async (req, res) => {
  try {
    const triage = await Triage.create(req.body);
    res.json(triage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* GET LATEST TRIAGE (DOCTOR) */
router.get("/:patientId", async (req, res) => {
  try {
    const triage = await Triage.findOne({
      patientId: req.params.patientId,
    }).sort({ createdAt: -1 });

    res.json(triage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
