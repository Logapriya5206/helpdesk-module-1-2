const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["superadmin", "admin", "manager", "user"],
    default: "user",
  },
  status: {
    type: String,
    default: "Active",
  },
});

module.exports = mongoose.model("User", userSchema);
