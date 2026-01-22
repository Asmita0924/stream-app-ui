export default function Friends() {
  const friends = [
    { name: "Jack", img: "https://i.pravatar.cc/80?1" },
    { name: "Emma", img: "https://i.pravatar.cc/80?2" },
    { name: "John", img: "https://i.pravatar.cc/80?3" },
  ];

  return (
    <>
      <h2>Friends Online</h2>

      <div className="cards">
        {friends.map((f, i) => (
          <div key={i} className="party-card">
            <img src={f.img} />
            <p>{f.name}</p>
          </div>
        ))}
      </div>
    </>
  );
}
