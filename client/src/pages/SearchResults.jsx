import { useSearchParams } from "react-router-dom";
import GameGrid, { useFetch } from "../components/GameGrid.jsx";

export default function SearchResults() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  // Calling this endpoint is what saves the search into MongoDB.
  const results = useFetch(`/games/search?q=${encodeURIComponent(q)}`);

  return (
    <>
      <h2>Results for "{q}"</h2>
      <GameGrid games={results.data} error={results.error} />
    </>
  );
}
