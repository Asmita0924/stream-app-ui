export default function CardRow({ title }) {
  const cards = [
    { name: "Jack", img: "https://i.pravatar.cc/40?1" },
    { name: "Emma", img: "https://i.pravatar.cc/40?2" },
    { name: "John", img: "https://i.pravatar.cc/40?3" },
    { name: "Sophia", img: "https://i.pravatar.cc/40?4" },
  ];

  return (
    <div className="section">
      <h2>{title}</h2>

      <div className="cards">
        {cards.map((c, i) => (
          <div key={i} className="party-card">
            <img src={c.img} />
            <div>
              <h4>{c.name}</h4>
              <p>Great Series</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
