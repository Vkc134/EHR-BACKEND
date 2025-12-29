const mongoose = require("mongoose");

const triageSchema = new mongoose.Schema(
  {
    patientId: { type: String, required: true },
    age: Number,
    bp: String,
    weight: String,
    temperature: String,
    complaint: String,
    recordedBy: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Triage", triageSchema);
