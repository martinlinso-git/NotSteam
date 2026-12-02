// Collection "searches": one document per search typed into the store's search bar.
import mongoose from "mongoose";

const searchSchema = new mongoose.Schema(
  {
    query: { type: String, required: true, trim: true, maxlength: 100 },
    // A reference to a User document. Null for visitors who aren't logged in.
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
    resultCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Search", searchSchema);
