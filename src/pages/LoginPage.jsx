import React, { useState } from "react";
import PageWrapper from "../components/PageWrapper";

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({});

  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [otpValid, setOtpValid] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [validatingOtp, setValidatingOtp] = useState(false);

  const noPaste = (e) => e.preventDefault();

  const usernameValid = username.trim().length > 0;
  const passwordValid = password.trim().length > 0;

  // Enable generate OTP only if username & password are valid
  const canGenerateOtp = usernameValid && passwordValid && !otpSent;

  // Enable Login only after OTP validated
  const canLogin = otpValid;

  // Generate OTP simulation
  const generateOtp = () => {
    setOtpSent(true);
    setOtpInput("");
    setOtpValid(false);
    setOtpError("");
    alert("OTP sent to your registered mobile");
  };

  // Validate OTP with 2 sec delay + loader
  const validateOtp = () => {
    setValidatingOtp(true);
    setOtpError("");
    setTimeout(() => {
      if (otpInput === "9800") {
        setOtpValid(true);
        setOtpError("");
        alert("OTP validated successfully!");
      } else {
        setOtpValid(false);
        setOtpError("Invalid OTP. Please try again.");
      }
      setValidatingOtp(false);
    }, 2000);
  };

  // Final login handler
  const trySubmit = (e) => {
    e.preventDefault();
    setTouched({ username: true, password: true });

    if (!usernameValid || !passwordValid) {
      alert("Please enter valid username and password.");
      return;
    }

    if (!otpValid) {
      alert("Please validate OTP before login.");
      return;
    }

    // Your hardcoded username/password check (optional, or trust OTP)
    if (username === "Sanath" && password === "Sanath@symphonihr") {
      onLogin(username);
    } else {
      alert("Invalid username or password.");
    }
  };

  const err = {
    username: touched.username && !usernameValid,
    password: touched.password && !passwordValid,
  };

  return (
    <PageWrapper
      title="Welcome to Symphoni HR"
      subtitle="Please sign in to continue to your application."
    >
      <form onSubmit={trySubmit} noValidate>
        <label>Username</label>
        <input
          className={err.username ? "input-error" : ""}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, username: true }))}
          onPaste={noPaste}
          autoFocus
          disabled={otpSent && otpValid} // disable editing if OTP validated
        />
        {err.username && <div className="error-text">Username is required.</div>}

        <label>Password</label>
        <input
          className={err.password ? "input-error" : ""}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          onPaste={noPaste}
          disabled={otpSent && otpValid} // disable editing if OTP validated
        />
        {err.password && <div className="error-text">Password is required.</div>}

        <div className="btn-row" style={{ gap: 10, marginTop: 10 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={generateOtp}
            disabled={!canGenerateOtp}
          >
            {otpSent ? "OTP Sent" : "Generate OTP"}
          </button>
        </div>

        {otpSent && (
          <>
            <label style={{ marginTop: 20 }}>
              Enter OTP
              <input
                type="text"
                maxLength={4}
                value={otpInput}
                onChange={(e) => {
                  const val = e.target.value.trim();
                  if (/^\d{0,4}$/.test(val)) {
                    setOtpInput(val);
                    setOtpValid(false);
                    setOtpError("");
                  }
                }}
                style={{ marginLeft: 10, width: 80, letterSpacing: "0.3em" }}
                disabled={validatingOtp || otpValid}
                autoFocus
              />
            </label>

            <div className="btn-row" style={{ gap: 10, marginTop: 10 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={validateOtp}
                disabled={otpInput.length !== 4 || validatingOtp || otpValid}
                style={{ minWidth: 120, position: "relative" }}
              >
                {validatingOtp ? (
                  <span
                    className="loader"
                    style={{
                      border: "2px solid #f3f3f3",
                      borderTop: "2px solid #3498db",
                      borderRadius: "50%",
                      width: 14,
                      height: 14,
                      animation: "spin 1s linear infinite",
                      display: "inline-block",
                      verticalAlign: "middle",
                    }}
                  />
                ) : (
                  "Validate OTP"
                )}
              </button>
            </div>
            {otpError && (
              <div className="error-text" style={{ marginTop: 8 }}>
                {otpError}
              </div>
            )}
          </>
        )}

        <div className="btn-row" style={{ marginTop: 20 }}>
          <button className="btn btn-primary" type="submit" disabled={!canLogin}>
            Login
          </button>
        </div>
      </form>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg);}
          100% { transform: rotate(360deg);}
        }
      `}</style>
    </PageWrapper>
  );
}
