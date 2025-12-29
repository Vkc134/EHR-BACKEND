const express = require("express");
const Patient = require("../models/Patient");

const router = express.Router();

/* CREATE PATIENT */
router.post("/", async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.json(patient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* GET ALL PATIENTS */
router.get("/", async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
});

/* GET PATIENT BY ID */
router.get("/:patientId", async (req, res) => {
  const patient = await Patient.findOne({
    patientId: req.params.patientId,
  });

  if (!patient) {
    return res.status(404).json({ message: "Patient not found" });
  }

  res.json(patient);
});

module.exports = router;
