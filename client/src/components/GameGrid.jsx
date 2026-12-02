import { useEffect, useState } from "react";
import { api } from "../api.js";
import GameCard from "./GameCard.jsx";

// Small reusable hook: fetch a list from the API.
export function useFetch(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    setData(null);
    api(path).then(setData).catch((e) => setError(e.message));
  }, [path]);
  return { data, error };
}

export default function GameGrid({ games, error }) {
  if (error) return <p className="error">{error} (is the server running?)</p>;
  if (!games) return <p className="muted">Loading...</p>;
  if (games.length === 0) return <p className="muted">No games found.</p>;
  return (
    <div className="grid">
      {games.map((g) => <GameCard key={g._id} game={g} />)}
    </div>
  );
}
