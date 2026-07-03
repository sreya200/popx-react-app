import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [agency, setAgency] = useState("Yes");

  const handleRegister = () => {
    if (!fullName || !phone || !email || !password) {
      alert("Please fill all required fields.");
      return;
    }

    const user = {
      fullName,
      phone,
      email,
      password,
      company,
      agency,
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Account Created Successfully!");
    navigate("/login");
  };

  return (
    <div className="container">
      <div className="register-card">
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <div className="input-group">
          <label>Full Name*</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Phone Number*</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Email Address*</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password*</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Company Name</label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <p className="agency-title">
          Are you an Agency?<span className="required">*</span>
        </p>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="agency"
              value="Yes"
              checked={agency === "Yes"}
              onChange={(e) => setAgency(e.target.value)}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
              value="No"
              checked={agency === "No"}
              onChange={(e) => setAgency(e.target.value)}
            />
            No
          </label>
        </div>

        <button className="register-btn" onClick={handleRegister}>
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Register;