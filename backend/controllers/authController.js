import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export async function seedAdminIfMissing() {
  console.log("SEED CHECK:", process.env.ADMIN_SEED_EMAIL, process.env.ADMIN_SEED_PASSWORD ? "HAS_PASS" : "NO_PASS");
  const email = process.env.ADMIN_SEED_EMAIL;
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!email || !password) return;

  const exists = await User.findOne({ email });
  if (exists) return;

  const passwordHash = await bcrypt.hash(password, 12);
  await User.create({ email, passwordHash, role: "admin", name: "Innovify Admin" });

  console.log("✅ Admin seeded:", email);
}

export async function login(req, res) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ success: false, error: "Email & password required" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) return res.status(401).json({ success: false, error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ success: false, error: "Invalid credentials" });

    const token = signToken(user);

    return res.json({
      success: true,
      token,
      user: { id: user._id, email: user.email, role: user.role, name: user.name }
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
}
