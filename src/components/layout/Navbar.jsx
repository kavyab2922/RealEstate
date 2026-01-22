import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <b>🏠 HomeSphere</b>
      <Link to="/buy">Buy</Link>
      <Link to="/rent">Rent</Link>
      <Link to="/pg">PG</Link>
      <Link to="/commercial">Commercial</Link>
    </nav>
  );
}