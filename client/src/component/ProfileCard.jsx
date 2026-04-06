// components/ProfileCard.js
import React from "react";

const ProfileCard = () => {
  return (
    <div className="card">
      <h3>John Doe</h3>
      <p>NIN: ****1234</p>
      <p>Status: Verified</p>
      <button>Update Profile</button>
    </div>
  );
};

export default ProfileCard;