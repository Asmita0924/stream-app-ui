export default function MovieRow({ title }) {
  const movies = [
    "8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg",
    "qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "xBHvZcjRiWyobQ9kxBhO6B2dtRI.jpg",
    "rTh4K5uw9HypmpGslcKd4QfHl93.jpg",
    "9O1Iy9od7ztvzU6D5Bo2wR6nYhf.jpg",
  ];

  return (
    <div className="section">
      <h2>{title}</h2>

      <div className="movies">
        {movies.map((m, i) => (
          <img
            key={i}
            className="movie-poster"
            src={`https://image.tmdb.org/t/p/w500/${m}`}
          />
        ))}
      </div>
    </div>
  );
}
