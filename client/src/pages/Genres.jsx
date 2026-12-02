import { useState } from "react";
import GameGrid, { useFetch } from "../components/GameGrid.jsx";

const MODES = ["Single Player", "Multiplayer", "Co-op"];

export default function Genres() {
  const [genre, setGenre] = useState("");
  const [mode, setMode] = useState("");
  const genres = useFetch("/genres");

  const params = new URLSearchParams();
  if (genre) params.set("genre", genre);
  if (mode) params.set("mode", mode);
  const games = useFetch(`/games?${params.toString()}`);

  return (
    <>
      <h2>Browse by Mode</h2>
      <div className="chips">
        <button className={!mode ? "chip active" : "chip"} onClick={() => setMode("")}>All</button>
        {MODES.map((m) => (
          <button key={m} className={mode === m ? "chip active" : "chip"} onClick={() => setMode(m)}>{m}</button>
        ))}
      </div>

      <h2>Browse by Genre</h2>
      <div className="chips">
        <button className={!genre ? "chip active" : "chip"} onClick={() => setGenre("")}>All</button>
        {(genres.data || []).map((g) => (
          <button key={g} className={genre === g ? "chip active" : "chip"} onClick={() => setGenre(g)}>{g}</button>
        ))}
      </div>

      <GameGrid games={games.data} error={games.error} />
    </>
  );
}
