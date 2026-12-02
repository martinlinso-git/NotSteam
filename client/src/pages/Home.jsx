import GameGrid, { useFetch } from "../components/GameGrid.jsx";

export default function Home() {
  const newReleases = useFetch("/games/new");
  const hot = useFetch("/games/hot");

  return (
    <>
      <section className="hero">
        <h1>Welcome to NotSteam</h1>
        <p>The totally-not-that-other-store for fictional games.</p>
      </section>

      <h2>New Releases</h2>
      <GameGrid games={newReleases.data} error={newReleases.error} />

      <h2>Hot Picks of the Month</h2>
      <GameGrid games={hot.data} error={hot.error} />
    </>
  );
}
