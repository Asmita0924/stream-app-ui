import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const menu = [
    { name: "Browse", path: "/browse", icon: "🏠" },
    { name: "Watchlist", path: "/watchlist", icon: "❤️" },
    { name: "Coming Soon", path: "/coming", icon: "🎬" },
    { name: "Friends", path: "/friends", icon: "👥" },
    { name: "Settings", path: "/settings", icon: "⚙" },
  ];

  return (
    <div className="sidebar">
      <h2 className="logo">Moviz.</h2>

      <div className="menu">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `menu-btn ${isActive ? "active" : ""}`
            }
          >
            <span className="icon">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
