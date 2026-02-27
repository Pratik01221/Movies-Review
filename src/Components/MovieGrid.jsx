import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "./MoviesCart";

function MovieGrid({ type = "popular", query = "" }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      // short-circuit for empty search
      if (type === "search" && (!query || query.trim() === "")) {
        setMovies([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const API_KEY = import.meta.env.VITE_API_KEY;
        let url;

        if (type === "search") {
          url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
            query
          )}`;
        } else {
          url = `https://api.themoviedb.org/3/movie/${type}?api_key=${API_KEY}`;
        }

        const res = await axios.get(url);
        setMovies(res.data.results || []);
      } catch (err) {
        console.error("Fetch movies error", err);
        setError("Unable to load movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [type, query]);

  if (loading) return <h2 className="text-center mt-5">Loading...</h2>;
  if (error) return <h2 className="text-center mt-5 text-danger">{error}</h2>;
  if (movies.length === 0)
    return <h2 className="text-center mt-5">No movies found.</h2>;

  const renderTitle = () => {
    switch (type) {
      case "popular":
        return "Popular Movies";
      case "top_rated":
        return "Top Rated Movies";
      case "upcoming":
        return "Upcoming Movies";
      case "search":
        return query ? `Search results for \"${query}\"` : "";
      default:
        return "Movies";
    }
  };

  return (
    <div className="container mt-4">
      {renderTitle() && <h2 className="mb-3">{renderTitle()}</h2>}
      <div className="row">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieGrid;
