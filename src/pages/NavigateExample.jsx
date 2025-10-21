import React from "react";
import { useNavigate } from "react-router-dom";

const NavigateExample = () => {
  const navigate = useNavigate();

  // Mock user data
  const users = [
    { username: "johndoe", name: "John Doe", age: 25 },
    { username: "janedoe", name: "Jane Doe", age: 30 },
    { username: "alex", name: "Alex Smith", age: 22 },
    { username: "emma", name: "Emma Brown", age: 28 },
  ];

  const handleNavigate = (user) => {
    // navigate to a dynamic route with query params
    navigate(`/profile/${user.username}?age=${user.age}`);
  };

  return (
    <div>
      <h1>Navigate Example</h1>
      <p>Select a user to view their profile (programmatic navigation):</p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        {users.map((user) => (
          <div
            key={user.username}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px 15px",
              width: "180px",
              textAlign: "center",
              background: "#f9f9f9",
              cursor: "pointer",
              transition: "all 0.2s ease-in-out",
            }}
            onClick={() => handleNavigate(user)}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#e6f0ff")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#f9f9f9")
            }
          >
            <h3 style={{ margin: "5px 0" }}>{user.name}</h3>
            <p style={{ margin: "5px 0" }}>Age: {user.age}</p>
            <button
              onClick={(e) => {
                e.stopPropagation(); // prevent double navigation
                handleNavigate(user);
              }}
            >
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NavigateExample;
