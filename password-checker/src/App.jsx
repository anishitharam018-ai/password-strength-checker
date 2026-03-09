import { useState } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  const strengthLabel = () => {
    if (score <= 1) return "Weak";
    if (score === 2 || score === 3) return "Medium";
    if (score === 4) return "Strong";
    if (score === 5) return "Excellent";
  };

  const getColor = () => {
    if (score <= 1) return "#ff4d4d";
    if (score <= 3) return "#ffa500";
    return "#19a974";
  };

  return (
    <div className="main">
      <h1>Password Strength Checker</h1>
      <p className="subtitle">Check how secure your password is</p>

      <div className="card">
        <div className="inputBox">
          <input
            type={show ? "text" : "password"}
            placeholder="Enter a password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span className="eye" onClick={() => setShow(!show)}>
            {show ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
                <line
                  x1="2"
                  y1="2"
                  x2="22"
                  y2="22"
                  strokeLinecap="round"
                ></line>
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            )}
          </span>
        </div>

        {password && (
          <>
            <div className="strengthHeader">
              <span>STRENGTH</span>
              <span className="label">{strengthLabel()}</span>
            </div>

            <div className="bars">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="bar"
                  style={{
                    background: i <= score ? getColor() : "#ddd",
                  }}
                />
              ))}
            </div>

            <ul className="checks">
              <li className={checks.length ? "valid" : ""}>
                At least 8 characters
              </li>
              <li className={checks.upper ? "valid" : ""}>Uppercase letter</li>
              <li className={checks.lower ? "valid" : ""}>Lowercase letter</li>
              <li className={checks.number ? "valid" : ""}>Number</li>
              <li className={checks.special ? "valid" : ""}>
                Special character
              </li>
            </ul>
          </>
        )}
      </div>

      <p className="note">Your password is never stored or transmitted.</p>
    </div>
  );
}

export default App;
