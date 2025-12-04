import { useState } from "react";
import './CSS/Login.css';

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Email:', email);
    console.log('Password:', password);
  };

  return (
    <div className="login-container">
      <img src="/image-login.jpg" alt="Background" />
      
      <div className="login-field">
        <h2 className="login-title">Login</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="field-group">
            <label className="field-label">Email</label>
            <div className="field-select">
              <i className="bi bi-envelope-fill"></i>
              <input 
                className="form-control" 
                type="email" 
                placeholder="Masukan Email Anda" 
                aria-label="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">Password</label>
            <div className="field-select">
              <i className="bi bi-lock-fill"></i>
              <input 
                className="form-control" 
                type="password" 
                placeholder="Masukan Password" 
                aria-label="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-login">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;