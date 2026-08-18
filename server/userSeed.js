import User from "./models/User.js";
import bcrypt from "bcrypt";
import connectToDatabase from "./db/db.js";

const seedUsers = async () => {
  await connectToDatabase();
  try {
    const users = [
      { name: "Admin", email: "admin@gmail.com", password: "admin", role: "admin" },
      { name: "HR Manager", email: "hr@gmail.com", password: "hr123", role: "hr" },
    ];

    for (const u of users) {
      const existing = await User.findOne({ email: u.email });
      if (!existing) {
        const hashPassword = await bcrypt.hash(u.password, 10);
        await new User({ name: u.name, email: u.email, password: hashPassword, role: u.role }).save();
        console.log(`${u.role} user created: ${u.email} / ${u.password}`);
      } else {
        console.log(`${u.role} user already exists: ${u.email}`);
      }
    }
    process.exit(0);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
seedUsers();
