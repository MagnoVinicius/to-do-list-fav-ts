import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ margin: "2rem", textAlign: "center" }}>
      <NavLink
        to="/tarefas"
        style={({ isActive }) => ({
          margin: "0 0.5rem",
          fontWeight: isActive ? "bold" : "normal",
          textDecoration: "none",
        })}
      >
        Tarefas
      </NavLink>
      <NavLink
        to="/favoritos"
        style={({ isActive }) => ({
          margin: "0 0.5rem",
          fontWeight: isActive ? "bold" : "normal",
          textDecoration: "none",
        })}
      >
        Favoritos
      </NavLink>
    </nav>
  );
}
