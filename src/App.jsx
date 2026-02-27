import React, { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import MovieDetails from "./Components/MovieDetails";
import MovieGrid from "./Components/MovieGrid"; // new component for listing movies by category/search

// BrowserRouter must wrap any component that calls hooks like useNavigate.
// We'll split App into a router wrapper and a Main component that handles state.

function Main() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  // handler passed to navbar
  const handleSearch = (query) => {
    setSearchQuery(query);
    navigate("/search");
  };

  return (
    <>
      <Navbar onSearch={handleSearch} />
      <Routes>
        <Route path="/" element={<MovieGrid type="popular" />} />
        <Route path="/top-rated" element={<MovieGrid type="top_rated" />} />
        <Route path="/upcoming" element={<MovieGrid type="upcoming" />} />
        <Route
          path="/search"
          element={<MovieGrid type="search" query={searchQuery} />}
        />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Main />
    </BrowserRouter>
  );
}

export default App;