import React from "react";
import { useParams, NavLink, Outlet } from "react-router-dom";

const users = {
  johndoe: { name: "John Doe", age: 25, hobby: "Coding" },
  janedoe: { name: "Jane Doe", age: 30, hobby: "Painting" },
  alex: { name: "Alex Smith", age: 22, hobby: "Photography" },
  emma: { name: "Emma Brown", age: 28, hobby: "Running" },
};

const Profile = () => {
  const { username } = useParams();
  const user = users[username.toLowerCase()];

  if (!user) {
    return (
      <div>
        <h1>User not found</h1>
        <p>No profile exists for "{username}".</p>
      </div>
    );
  }

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "red" : "blue",
    margin: "0 10px",
    textDecoration: "none",
  });

  return (
    <div>
      <h1>Profile of {user.name}</h1>
      <p>Age: {user.age}</p>
      <p>Hobby: {user.hobby}</p>

      <div style={{ marginTop: "20px" }}>
        <h3>Profile Sections:</h3>
        <NavLink to="details" style={linkStyle}>
          Details
        </NavLink>
        <NavLink to="activity" style={linkStyle}>
          Activity
        </NavLink>
      </div>

      <hr />
      <Outlet />
    </div>
  );
};

export default Profile;
