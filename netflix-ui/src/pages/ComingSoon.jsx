export default function ComingSoon() {
  const upcoming = [
    {
      title: "Dune Part 2",
      date: "March 2026",
      image:
        "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
    },
    {
      title: "Avatar 3",
      date: "December 2026",
      image:
        "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    },
    {
      title: "Deadpool 3",
      date: "July 2026",
      image:
        "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    },
  ];

  return (
    <>
      <h2 className="section-title">🎬 Coming Soon</h2>

      <div className="movies">
        {upcoming.map((m, i) => (
          <div key={i} className="movie-card">
            <img src={m.image} className="movie-poster" />
            <p>{m.title}</p>
            <small>{m.date}</small>
            <button>🔔 Notify Me</button>
          </div>
        ))}
      </div>
    </>
  );
}
