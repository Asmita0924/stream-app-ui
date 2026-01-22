import { useEffect, useState } from "react";

export default function Watchlist() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    setList(saved);
  }, []);

  const remove = (id) => {
    const updated = list.filter((m) => m.id !== id);
    setList(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };

  return (
    <>
      <h2>My Watchlist ❤️</h2>

      <div className="movies">
        {list.map((m) => (
          <div key={m.id} className="movie-card">
            <img src={m.image} />
            <button onClick={() => remove(m.id)}>❌ Remove</button>
          </div>
        ))}
      </div>
    </>
  );
}
