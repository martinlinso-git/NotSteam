export default function GameCard({ game }) {
  const price = game.price === 0 ? "Free to Play" : `$${game.price.toFixed(2)}`;
  return (
    <article className="card">
      {/* Gradient "cover art" built from two colours stored in MongoDB */}
      <div className="cover" style={{ background: `linear-gradient(135deg, ${game.colors[0]}, ${game.colors[1]})` }}>
        <span>{game.title}</span>
      </div>
      <div className="card-body">
        <h3>{game.title}</h3>
        <p className="muted">{game.genres.join(" · ")}</p>
        <p className="muted small">{game.modes.join(" · ")}</p>
        <div className="card-foot">
          <span className="score">{game.rating}%</span>
          <span className="price">{price}</span>
        </div>
      </div>
    </article>
  );
}
