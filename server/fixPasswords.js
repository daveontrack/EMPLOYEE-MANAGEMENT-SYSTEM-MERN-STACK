import User from "./models/User.js";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL;

await mongoose.connect(MONGODB_URL, {
  serverApi: { version: "1", strict: false, deprecationErrors: false },
});
console.log("Connected to MongoDB");

const hash = await bcrypt.hash("password123", 10);

const emails = ["admin@gmail.com", "hr@gmail.com"];
for (const email of emails) {
  const user = await User.findOne({ email });
  if (user) {
    user.password = hash;
    await user.save();
    console.log(`Password reset for ${email} → password123`);
  } else {
    console.log(`${email} not found`);
  }
}

process.exit(0);
