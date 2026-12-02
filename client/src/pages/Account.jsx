import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
import { useFetch } from "../components/GameGrid.jsx";

export default function Account() {
  const { user, loading } = useAuth();
  const history = useFetch("/searches/mine"); // protected route: needs the JWT
  const popular = useFetch("/searches/popular");

  if (loading) return <p className="muted">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <>
      <h2>Hi, {user.username}</h2>

      <div className="panel">
        <h3>Your recent searches</h3>
        {history.data?.length === 0 && <p className="muted">Nothing yet. Try the search bar.</p>}
        <ul className="list">
          {(history.data || []).map((s) => (
            <li key={s._id}>
              <Link to={`/search?q=${encodeURIComponent(s.query)}`}>{s.query}</Link>
              <span className="muted small"> · {s.resultCount} results · {new Date(s.createdAt).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel">
        <h3>Trending searches on NotSteam</h3>
        <ul className="list">
          {(popular.data || []).map((p) => (
            <li key={p.term}>{p.term} <span className="muted small">({p.count})</span></li>
          ))}
        </ul>
      </div>
    </>
  );
}
