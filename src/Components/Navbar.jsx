import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() && typeof onSearch === "function") {
      onSearch(query.trim());
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid d-flex justify-content-between">
        <Link className="navbar-brand fw-bold" to="/">
          🎬 MovieHub
        </Link>

        <div className="d-flex gap-3 align-items-center">
          <Link className="nav-link text-white" to="/">
            Home
          </Link>

          <Link className="nav-link text-white" to="/top-rated">
            Top Rated
          </Link>

          <Link className="nav-link text-white" to="/upcoming">
            Upcoming
          </Link>

          <form className="d-flex" onSubmit={handleSubmit}>
            <input
              className="form-control form-control-sm me-2"
              type="search"
              placeholder="Search movies"
              aria-label="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn btn-outline-success btn-sm" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;