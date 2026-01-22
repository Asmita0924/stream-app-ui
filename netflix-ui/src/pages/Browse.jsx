import { useState } from "react";
import Hero from "../components/Hero";
import CardRow from "../components/CardRow";
import MovieRow from "../components/MovieRow";
import moviesData from "../data/movies";

export default function Browse() {
  const [search, setSearch] = useState("");
  const [watchlist, setWatchlist] = useState([]);

  // filter movies by search
  const filtered = moviesData.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  const addToWatchlist = (movie) => {
    const updated = [...watchlist, movie];
    setWatchlist(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };

  return (
    <>
      {/* 🔍 Search */}
    

      {/* 🎬 Hero */}
      <Hero />

      {/* 👥 Parties */}
      <CardRow title="Parties" />

      {/* 🎞 Continue Watching */}
      <h2 className="section-title">Continue Watching</h2>

      <div className="movies">
        {filtered.map((m) => (
          <div key={m.id} className="movie-card">
            <img src={m.image} className="movie-poster" />

            <button onClick={() => addToWatchlist(m)}>
              ➕ Watchlist
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
