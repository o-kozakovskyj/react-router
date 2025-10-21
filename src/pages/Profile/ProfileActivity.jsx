import React from "react";
import { useParams, useSearchParams } from "react-router-dom";

const ProfileActivity = () => {
  const { username } = useParams(); // from /profile/:username
  const [searchParams] = useSearchParams();
  const age = searchParams.get("age"); // from ?age=25

  return (
    <div>
      <h2> Recent Activity</h2>
      <ul>
        <li>Liked a post 2 hours ago</li>
        <li>Commented on “React Router Tutorial”</li>
        <li>Updated profile picture yesterday</li>
      </ul>
    </div>
  );
};

export default ProfileActivity;
