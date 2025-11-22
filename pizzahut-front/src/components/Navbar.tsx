import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "15px",
        background: "#d32f2f",
        color: "white",
        fontWeight: "bold",
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        PizzaHub
      </Link>

      <Link to="/carrito" style={{ color: "white", textDecoration: "none" }}>
        Carrito
      </Link>

      <Link to="/admin/pedidos" style={{ color: "white", textDecoration: "none" }}>
        Admin
      </Link>
    </nav>
  );
}
