// Run once with:  npm run seed
// Wipes the "games" collection and fills it with fictional demo games.
import "dotenv/config";
import mongoose from "mongoose";
import Game from "./models/Game.js";

const daysAgo = (n) => new Date(Date.now() - n * 86400000);

const games = [
  { title: "Starfall Drifters", developer: "Nebula Forge", genres: ["Action", "Sci-Fi"], modes: ["Single Player", "Co-op"], price: 29.99, rating: 91, releaseDate: daysAgo(3), hotPick: true, colors: ["#0f2027", "#2c5364"], description: "Pilot a patched-up freighter through collapsing star lanes and outrun the void." },
  { title: "Hollow Crown", developer: "Ember Quill", genres: ["RPG", "Fantasy"], modes: ["Single Player"], price: 49.99, rating: 95, releaseDate: daysAgo(9), hotPick: true, colors: ["#3a1c71", "#d76d77"], description: "A sprawling fantasy RPG where every choice reshapes the kingdom." },
  { title: "Pixel Pitch FC", developer: "Tiny Turf", genres: ["Sports"], modes: ["Multiplayer"], price: 0, rating: 82, releaseDate: daysAgo(14), hotPick: false, colors: ["#134e5e", "#71b280"], description: "Fast five-a-side pixel football with online leagues." },
  { title: "Neon Alley Racers", developer: "Turbo Moth", genres: ["Racing", "Arcade"], modes: ["Multiplayer", "Single Player"], price: 19.99, rating: 84, releaseDate: daysAgo(18), hotPick: true, colors: ["#ff0099", "#493240"], description: "Drift through rain-soaked cyberpunk streets at midnight." },
  { title: "Mossy Mountain Farm", developer: "Cozy Bytes", genres: ["Simulation", "Casual"], modes: ["Single Player", "Co-op"], price: 14.99, rating: 93, releaseDate: daysAgo(21), hotPick: true, colors: ["#56ab2f", "#a8e063"], description: "Restore an old mountain farm, befriend the villagers, brew the perfect tea." },
  { title: "Dread Lantern", developer: "Pale Hand Studio", genres: ["Horror", "Adventure"], modes: ["Single Player"], price: 24.99, rating: 88, releaseDate: daysAgo(27), hotPick: false, colors: ["#232526", "#414345"], description: "Explore a flooded manor with only a flickering lantern for company." },
  { title: "Siege of Ironpeak", developer: "Grit Games", genres: ["Strategy"], modes: ["Multiplayer", "Single Player"], price: 34.99, rating: 86, releaseDate: daysAgo(35), hotPick: false, colors: ["#603813", "#b29f94"], description: "Command mountain fortresses in deep real-time tactical warfare." },
  { title: "Echo Squad 6", developer: "Redline Interactive", genres: ["Action", "Shooter"], modes: ["Multiplayer", "Co-op"], price: 39.99, rating: 85, releaseDate: daysAgo(42), hotPick: true, colors: ["#8e0e00", "#1f1c18"], description: "Team-based tactical shooter with destructible environments." },
  { title: "Paper Moon Puzzles", developer: "Folded Fox", genres: ["Puzzle", "Casual"], modes: ["Single Player"], price: 9.99, rating: 90, releaseDate: daysAgo(50), hotPick: false, colors: ["#2193b0", "#6dd5ed"], description: "Hundreds of origami-inspired puzzles in a calm, hand-drawn world." },
  { title: "Dungeon Dwellers", developer: "Lantern & Co", genres: ["RPG", "Roguelike"], modes: ["Co-op", "Single Player"], price: 17.99, rating: 89, releaseDate: daysAgo(60), hotPick: false, colors: ["#42275a", "#734b6d"], description: "Delve, die, and delve again with up to four friends." },
  { title: "Skyline Tycoon", developer: "Blueprint Bros", genres: ["Simulation", "Strategy"], modes: ["Single Player"], price: 27.99, rating: 83, releaseDate: daysAgo(75), hotPick: false, colors: ["#4b6cb7", "#182848"], description: "Design a city from a village to a glittering metropolis." },
  { title: "Wave Riders Online", developer: "Salt & Sun", genres: ["Sports", "Arcade"], modes: ["Multiplayer"], price: 0, rating: 79, releaseDate: daysAgo(90), hotPick: false, colors: ["#00c6ff", "#0072ff"], description: "Surf procedural oceans and challenge friends in free-for-all heats." },
  { title: "Witchwood Tales", developer: "Ember Quill", genres: ["Adventure", "Fantasy"], modes: ["Single Player"], price: 22.99, rating: 92, releaseDate: daysAgo(120), hotPick: false, colors: ["#134e5e", "#2c3e50"], description: "A storybook adventure through a haunted forest, told one whisper at a time." },
];

await mongoose.connect(process.env.MONGODB_URI);
await Game.deleteMany({});
await Game.insertMany(games); // one round-trip for all documents
console.log(`Seeded ${games.length} games.`);
await mongoose.disconnect();
