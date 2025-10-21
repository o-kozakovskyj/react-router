import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "red" : "blue",
    textDecoration: "none",
    margin: "0 10px",
  });

  return (
    <nav style={{ marginBottom: "20px" }}>
      <NavLink to="/" style={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/about" style={linkStyle}>
        About
      </NavLink>
      <NavLink to="/navigate-example" style={linkStyle}>
        Navigate Example
      </NavLink>
      <NavLink to="/search-user" style={linkStyle}>
        Search User
      </NavLink>
    </nav>
  );
};

export default Navbar;
