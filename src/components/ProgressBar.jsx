import React from "react";

export default function ProgressBar({ step, totalSteps }) {
  const progress = Math.round(((step - 1) / (totalSteps - 1)) * 100);

  return (
    <div className="progress-container">
      <div className="progress">
        <div
          className="progress-bar"
          role="progressbar"
          style={{ width: `${progress}%` }}
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
      </div>
      <p className="progress-text">
        Step {step} of {totalSteps}
      </p>
    </div>
  );
}
