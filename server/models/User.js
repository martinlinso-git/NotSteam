// A Mongoose "model" = a schema (shape of the data) + a collection in MongoDB.
// This one creates a collection called "users".
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true, minlength: 3, maxlength: 24 },
    // unique: true makes MongoDB build a unique INDEX, so two users can't share an email.
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // NEVER store the plain password. We store a bcrypt hash only.
    passwordHash: { type: String, required: true },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

export default mongoose.model("User", userSchema);
