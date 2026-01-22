import { useState } from "react";

export default function Settings() {
  const [dark, setDark] = useState(true);

  const toggle = () => {
    document.body.style.background = dark ? "#f5f5f5" : "#111";
    document.body.style.color = dark ? "black" : "white";
    setDark(!dark);
  };

  return (
    <>
      <h2>Settings</h2>
      <button onClick={toggle}>Toggle Theme</button>
    </>
  );
}
