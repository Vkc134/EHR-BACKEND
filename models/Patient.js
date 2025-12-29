const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    patientId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    age: Number,
    gender: String,
    bloodGroup: String,
    phone: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);
