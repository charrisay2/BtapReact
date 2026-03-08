import { useState } from "react";

const ProfileVisibility = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <h2>Profile</h2>

      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide Profile" : "Show Profile"}
      </button>

      {isVisible && (
        <div>
          <p>Name: Nguyen Van A</p>
          <p>Job: Frontend Developer</p>
          <p>Bio: Passionate about building UI systems</p>
        </div>
      )}
    </div>
  );
};

export default ProfileVisibility;