import React, { useState } from "react";
import PageWrapper from "../components/PageWrapper";

export default function Consents({ initialData, onBack }) {
  const [consents, setConsents] = useState({
    termsAccepted: initialData?.termsAccepted || false,
    privacyAccepted: initialData?.privacyAccepted || false,
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [otpValid, setOtpValid] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [validatingOtp, setValidatingOtp] = useState(false);

  const toggleConsent = (key) => {
    setConsents((c) => ({ ...c, [key]: !c[key] }));
  };

  const allAccepted = consents.termsAccepted && consents.privacyAccepted;

  const generateOtp = () => {
    setOtpSent(true);
    setOtpInput("");
    setOtpValid(false);
    setOtpError("");
    alert("OTP sent to your registered mobile");
  };

  const validateOtp = () => {
    setValidatingOtp(true);
    setOtpError("");
    setTimeout(() => {
      if (otpInput === "9800") {
        setOtpValid(true);
        setOtpError("");
      } else {
        setOtpValid(false);
        setOtpError("Invalid OTP. Please try again.");
      }
      setValidatingOtp(false);
    }, 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!allAccepted) {
      alert("Please accept all consents to proceed.");
      return;
    }
    if (!otpValid) {
      alert("Please validate OTP to proceed.");
      return;
    }
    alert("Application completed! Thank you.");
    // Optionally trigger any finish handler here
  };

  return (
    <PageWrapper title="Consents">
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label>
            <input
              type="checkbox"
              checked={consents.termsAccepted}
              onChange={() => toggleConsent("termsAccepted")}
            />{" "}
            I accept the{" "}
            <a href="#terms" onClick={(e) => e.preventDefault()}>
              Terms and Conditions
            </a>
          </label>
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={consents.privacyAccepted}
              onChange={() => toggleConsent("privacyAccepted")}
            />{" "}
            I have read the{" "}
            <a href="#privacy" onClick={(e) => e.preventDefault()}>
              Privacy Policy
            </a>
          </label>
        </div>

        <div style={{ marginTop: 20 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={generateOtp}
            disabled={!allAccepted}
          >
            Generate OTP
          </button>
        </div>

        {otpSent && (
          <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 10 }}>
            <label>
              Enter OTP:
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
                disabled={validatingOtp}
              />
            </label>

            <button
              type="button"
              className="btn btn-primary"
              onClick={validateOtp}
              disabled={otpInput.length !== 4 || validatingOtp}
              style={{ minWidth: 100, position: "relative" }}
            >
              {validatingOtp ? (
                <span className="loader" style={{
                  border: "2px solid #f3f3f3",
                  borderTop: "2px solid #3498db",
                  borderRadius: "50%",
                  width: 14,
                  height: 14,
                  animation: "spin 1s linear infinite",
                  display: "inline-block",
                  verticalAlign: "middle",
                }} />
              ) : (
                "Validate OTP"
              )}
            </button>
          </div>
        )}

        {otpError && <div className="error-text" style={{ marginTop: 8 }}>{otpError}</div>}

        <div className="btn-row" style={{ marginTop: 30 }}>
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            Back
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!allAccepted || !otpValid}
          >
            Finish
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
