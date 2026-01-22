export default function Topbar({ setSearch }) {
  return (
    <div className="topbar">
      <input
        placeholder="Search movies..."
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="profile">👤 John</div>
    </div>
  );
}
