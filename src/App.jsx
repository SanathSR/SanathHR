import React, { useState } from "react";
import Header from "./components/Header";
import ProgressBar from "./components/ProgressBar";

import LoginPage from "./pages/LoginPage";
import BasicDetails from "./pages/BasicDetails";
import EducationDetails from "./pages/EducationDetails";
import ExperienceDetails from "./pages/ExperienceDetails";
import Consents from "./pages/Consents";

function App() {
  const [step, setStep] = useState(0);
  const [user, setUser] = useState(null);
  const totalSteps = 4; // after login

  // Form data state for each step
  const [basicDetails, setBasicDetails] = useState(null);
  const [educationDetails, setEducationDetails] = useState(null);
  const [experienceDetails, setExperienceDetails] = useState(null);
  const [consents, setConsents] = useState(null); // optional if you want to store consent info

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const handleLogin = (username) => {
    setUser({ username });
    setStep(1);
  };
  const handleLogout = () => {
    setUser(null);
    setStep(0);
    setBasicDetails(null);
    setEducationDetails(null);
    setExperienceDetails(null);
    setConsents(null);
  };

  return (
    <div>
      <Header user={user} onLogout={handleLogout} />

      {user && step > 0 && (
        <div className="container mt-3">
          <ProgressBar step={step} totalSteps={totalSteps} />
        </div>
      )}

      {step === 0 && <LoginPage onLogin={handleLogin} />}

      {step === 1 && (
        <BasicDetails
          initialData={basicDetails}
          onNext={(data) => {
            setBasicDetails(data);
            handleNext();
          }}
        />
      )}

      {step === 2 && (
        <EducationDetails
          initialData={educationDetails}
          onBack={handleBack}
          onNext={(data) => {
            setEducationDetails(data);
            handleNext();
          }}
        />
      )}

      {step === 3 && (
        <ExperienceDetails
          initialData={experienceDetails}
          onBack={handleBack}
          onNext={(data) => {
            setExperienceDetails(data);
            handleNext();
          }}
        />
      )}

      {step === 4 && (
        <Consents
          initialData={consents}
          onBack={handleBack}
          onFinish={(data) => {
            setConsents(data);
            alert("Application completed! Thank you.");
            // Optionally reset or submit all collected data here
          }}
        />
      )}

      <footer className="site-footer">
        © {new Date().getFullYear()} Symphoni HR. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
