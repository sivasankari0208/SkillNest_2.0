/**
 * Run this ONCE to create an admin account:
 *   node createAdmin.js
 *
 * Edit email/password below before running.
 */

const mongoose = require("mongoose");
const User     = require("./models/User");

const ADMIN_EMAIL    = "admin@skillnest.com";
const ADMIN_PASSWORD = "admin123";
const ADMIN_NAME     = "Admin";

mongoose.connect("mongodb://127.0.0.1:27017/skillnest")
  .then(async () => {
    const existing = await User.findOne({ email: ADMIN_EMAIL });
    if (existing) {
      await User.updateOne({ email: ADMIN_EMAIL }, { role: "admin" });
      console.log("Existing user promoted to admin:", ADMIN_EMAIL);
    } else {
      await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "admin" });
      console.log("Admin created:", ADMIN_EMAIL, "/ password:", ADMIN_PASSWORD);
    }
    process.exit(0);
  })
  .catch((err) => { console.error(err); process.exit(1); });
