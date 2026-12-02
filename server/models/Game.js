// Collection "games": the store catalogue. All games here are fictional.
import mongoose from "mongoose";

const gameSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    developer: String,
    // Arrays are first-class in MongoDB: a game can have many genres.
    genres: [{ type: String, index: true }], // e.g. "Action", "RPG"
    modes: [{ type: String, enum: ["Single Player", "Multiplayer", "Co-op"] }],
    price: { type: Number, default: 0 }, // 0 = free to play
    rating: { type: Number, min: 0, max: 100, default: 80 },
    releaseDate: { type: Date, required: true, index: true },
    hotPick: { type: Boolean, default: false }, // "Hot Picks of the Month"
    // Two colours used to paint a gradient cover (no copyrighted art needed).
    colors: { type: [String], default: ["#1b2838", "#2a475e"] },
  },
  { timestamps: true }
);

// A text index lets MongoDB do fast full-text search across these fields.
gameSchema.index({ title: "text", description: "text", developer: "text" });

export default mongoose.model("Game", gameSchema);
