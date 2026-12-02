import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function onSearch(e) {
    e.preventDefault();
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <header className="navbar">
      <Link to="/" className="logo">NOT<span>STEAM</span></Link>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/genres">Genres</NavLink>
      </nav>
      <form onSubmit={onSearch} className="search">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search games..." />
        <button type="submit">Search</button>
      </form>
      <div className="auth">
        {user ? (
          <>
            <Link to="/account">{user.username}</Link>
            <button className="link" onClick={logout}>Log out</button>
          </>
        ) : (
          <Link to="/login">Log in</Link>
        )}
      </div>
    </header>
  );
}
