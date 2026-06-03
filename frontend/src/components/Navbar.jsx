import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        width: "100%",
        minHeight: "70px",
        background: "#1976d2",
        display: "flex",
        alignItems: "center",
        padding: "0 30px",
        gap: "30px",
        flexWrap: "wrap",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}
    >
      <h2
        style={{
          color: "white",
          marginRight: "20px"
        }}
      >
        Inventory System
      </h2>

      <Link style={{ color: "white" }} to="/">
        Dashboard
      </Link>

      <Link style={{ color: "white" }} to="/products">
        Products
      </Link>

      <Link style={{ color: "white" }} to="/customers">
        Customers
      </Link>

      <Link style={{ color: "white" }} to="/orders">
        Orders
      </Link>
    </nav>
  );
}