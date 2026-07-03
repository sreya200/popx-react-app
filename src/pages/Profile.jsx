import { useEffect, useState } from "react";
import "../styles/Profile.css";

function Profile() {

  const [user, setUser] = useState({});

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    if (data) {
      setUser(data);
    }
  }, []);

  return (
    <div className="container">

      <div className="profile-card">

        <h2>Account Settings</h2>

        <div className="profile-info">

          <img
            src="https://i.pravatar.cc/100"
            alt="Profile"
            className="profile-image"
          />

          <div>

            <h3>{user.fullName}</h3>

            <p>{user.email}</p>

            <p>{user.company}</p>

            <p>
              Agency :
              {" "}
              {user.agency}
            </p>

          </div>

        </div>

        <hr />

        <p className="description">
          Lorem Ipsum Dolor Sit Amet,
          Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod
          Tempor Invidunt Ut Labore
          Et Dolore Magna Aliquyam Erat,
          Sed Diam.
        </p>

      </div>

    </div>
  );
}

export default Profile;