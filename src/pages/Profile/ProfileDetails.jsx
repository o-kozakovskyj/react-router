import React from "react";
import { useParams, useSearchParams } from "react-router-dom";

const ProfileDetails = () => {
  const { username } = useParams(); // from /profile/:username
  const [searchParams] = useSearchParams();
  const age = searchParams.get("age"); // from ?age=25

  return (
    <div>
      <h2> User Details</h2>
      <ul>
        <li>Email: user@example.com</li>
        <li>Location: Kyiv, Ukraine</li>
        <li>Member since: 2022</li>
      </ul>
    </div>
  );
};

export default ProfileDetails;
