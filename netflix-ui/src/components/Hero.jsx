export default function Hero() {
  return (
    <div
      className="hero"
      style={{
        backgroundImage:
          "url(https://image.tmdb.org/t/p/original/9zcbqSxdsRMZWHYtyCd1nXPr2xq.jpg)",
      }}
    >
       <div className="hero-content">
          <h1>Dare Devil</h1>
          <p>Action • Crime • Thriller</p>

          <button className="play-btn">▶ Play</button>
          <button className="info-btn">More Info</button>
       </div>
    </div>
  );
}
