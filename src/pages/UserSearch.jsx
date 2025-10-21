import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const UserSearch = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (username.trim()) {
      navigate(`/profile/${username}`);
    }
  };

  return (
    <div>
      <h1>Search User</h1>
      <input
        type="text"
        placeholder="Enter username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleSearch}>View Profile</button>
    </div>
  );
};

export default UserSearch;
