import { Router } from "express";
import Game from "../models/Game.js";
import Search from "../models/Search.js";
import { optionalAuth, requireAuth } from "../middleware/auth.js";

const router = Router();

// GET /api/games/new -> newest releases first
router.get("/games/new", async (_req, res) => {
  const games = await Game.find().sort({ releaseDate: -1 }).limit(8);
  res.json(games);
});

// GET /api/games/hot -> this month's hand-picked games, best rated first
router.get("/games/hot", async (_req, res) => {
  const games = await Game.find({ hotPick: true }).sort({ rating: -1 }).limit(8);
  res.json(games);
});

// GET /api/games?genre=RPG&mode=Multiplayer
router.get("/games", async (req, res) => {
  const filter = {};
  if (req.query.genre) filter.genres = req.query.genre; // matches if the array CONTAINS the value
  if (req.query.mode) filter.modes = req.query.mode;
  const games = await Game.find(filter).sort({ rating: -1 });
  res.json(games);
});

// GET /api/genres -> distinct values of a field across the collection
router.get("/genres", async (_req, res) => {
  const genres = await Game.distinct("genres");
  res.json(genres.sort());
});

// GET /api/games/search?q=space
// Searches the catalogue AND saves the search term into the "searches" collection.
router.get("/games/search", optionalAuth, async (req, res) => {
  const q = (req.query.q || "").trim().slice(0, 100);
  if (!q) return res.json([]);

  // Escape regex special characters so user input can't inject a pattern.
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rx = new RegExp(safe, "i"); // case-insensitive "contains"
  const games = await Game.find({
    $or: [{ title: rx }, { developer: rx }, { genres: rx }, { description: rx }],
  }).sort({ rating: -1 });

  // Fire-and-forget log of the search (user is null for guests).
  Search.create({ query: q, user: req.user?.id ?? null, resultCount: games.length }).catch(() => {});

  res.json(games);
});

// GET /api/searches/mine -> the logged-in user's last 20 searches
router.get("/searches/mine", requireAuth, async (req, res) => {
  const items = await Search.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(20);
  res.json(items);
});

// GET /api/searches/popular -> aggregation pipeline: most-searched terms overall
router.get("/searches/popular", async (_req, res) => {
  const top = await Search.aggregate([
    { $group: { _id: { $toLower: "$query" }, count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 },
    { $project: { _id: 0, term: "$_id", count: 1 } },
  ]);
  res.json(top);
});

export default router;
