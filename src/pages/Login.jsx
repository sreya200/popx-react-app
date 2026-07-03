import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please create an account first.");
      navigate("/register");
      return;
    }

    if (email === user.email && password === user.password) {
      navigate("/profile");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (

    <div className="container">

      <div className="login-card">

        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="input-group">
          <label>Email Address*</label>

          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password*</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />
        </div>

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>

      </div>

    </div>

  );
}

export default Login;