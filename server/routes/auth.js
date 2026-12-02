import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

function signToken(user) {
  return jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
}

// POST /api/auth/register  -> creates a document in the "users" collection
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password || password.length < 8) {
      return res.status(400).json({ error: "Username, email and a password of 8+ characters are required." });
    }

    // findOne = "SELECT ... LIMIT 1". Here we check whether the email is taken.
    if (await User.findOne({ email: email.toLowerCase() })) {
      return res.status(409).json({ error: "That email is already registered." });
    }

    const passwordHash = await bcrypt.hash(password, 12); // 12 = salt rounds (cost)
    const user = await User.create({ username, email, passwordHash });

    res.status(201).json({ token: signToken(user), user: { id: user._id, username: user.username } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    // Same message for "no such user" and "wrong password" so attackers can't tell which.
    const ok = user && (await bcrypt.compare(password || "", user.passwordHash));
    if (!ok) return res.status(401).json({ error: "Invalid email or password." });

    res.json({ token: signToken(user), user: { id: user._id, username: user.username } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/auth/me -> who am I? (used on page load to restore the session)
router.get("/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id).select("username email createdAt");
  if (!user) return res.status(401).json({ error: "Account no longer exists." });
  res.json({ user });
});

export default router;
