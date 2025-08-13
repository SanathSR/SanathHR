import React, { useState, useEffect } from "react";
import PageWrapper from "../components/PageWrapper";

const qualificationOptions = [
  { value: "matric", label: "Matric" },
  { value: "Senior Secondary", label: "Senior Secondary" },
  { value: "Undergraduate", label: "Undergraduate" },
  { value: "PG", label: "Postgraduate" },
];

export default function EducationDetails({ initialData = [], onNext, onBack }) {
  const [entries, setEntries] = useState(initialData || []);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({
    qualification: "",
    university: "",
    stream: "",
    yearOfPassing: "",
    percentage: "",
  });
  const [touched, setTouched] = useState({});
  const [modalErrors, setModalErrors] = useState({});

  useEffect(() => {
    setEntries(initialData || []);
  }, [initialData]);

  const noPaste = (e) => e.preventDefault();

  // Modal validation
  const validateModal = () => {
    const errors = {};
    if (!modalData.qualification) errors.qualification = "Qualification is required.";
    if (!modalData.university.trim()) errors.university = "University / Institution is required.";
    if (!modalData.stream.trim()) errors.stream = "Stream is required.";
    if (!modalData.yearOfPassing.trim()) {
      errors.yearOfPassing = "Year of passing is required.";
    } else if (!/^\d{4}$/.test(modalData.yearOfPassing)) {
      errors.yearOfPassing = "Enter a valid 4-digit year.";
    }
    if (!modalData.percentage.trim()) {
      errors.percentage = "Percentage / GPA is required.";
    }
    // No numeric validation here as requested
    setModalErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const openModal = () => {
    setModalData({
      qualification: "",
      university: "",
      stream: "",
      yearOfPassing: "",
      percentage: "",
    });
    setModalErrors({});
    setTouched({});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleModalChange = (key, value) => {
    setModalData((d) => ({ ...d, [key]: value }));
  };

  const handleModalBlur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    validateModal();
  };

  const addEntry = () => {
    if (validateModal()) {
      setEntries((prev) => [...prev, modalData]);
      setShowModal(false);
    }
  };

  const deleteEntry = (index) => {
    setEntries((prev) => prev.filter((_, i) => i !== index));
  };

  // Validate required qualifications before Next
  const canProceed = () => {
    const required = ["matric", "Senior Secondary", "Undergraduate"];
    // Check if entries contain all required qualifications
    const qualificationsPresent = entries.map((e) => e.qualification.toLowerCase());
    return required.every((rq) => qualificationsPresent.includes(rq.toLowerCase()));
  };

  const handleNextClick = () => {
    if (!canProceed()) {
      alert(
        "Please add entries for Matric, Senior Secondary, and Undergraduate qualifications before proceeding."
      );
      return;
    }
    onNext(entries);
  };

  return (
    <PageWrapper title="Education Details">
      <button className="btn btn-primary" type="button" onClick={openModal}>
        Add Education
      </button>

      {entries.length === 0 ? (
        <p>No education entries added yet.</p>
      ) : (
        <table
          style={{
            width: "100%",
            marginTop: 20,
            borderCollapse: "collapse",
            fontSize: "0.9rem",
          }}
        >
          <thead>
            <tr style={{ borderBottom: "2px solid #ccc" }}>
              <th style={{ textAlign: "left", padding: "8px" }}>Qualification</th>
              <th style={{ textAlign: "left", padding: "8px" }}>University / Institution</th>
              <th style={{ textAlign: "left", padding: "8px" }}>Stream</th>
              <th style={{ textAlign: "left", padding: "8px" }}>Year of Passing</th>
              <th style={{ textAlign: "left", padding: "8px" }}>Percentage / GPA</th>
              <th style={{ textAlign: "center", padding: "8px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "8px" }}>
                  {qualificationOptions.find((q) => q.value === entry.qualification)?.label ||
                    entry.qualification}
                </td>
                <td style={{ padding: "8px" }}>{entry.university}</td>
                <td style={{ padding: "8px" }}>{entry.stream}</td>
                <td style={{ padding: "8px" }}>{entry.yearOfPassing}</td>
                <td style={{ padding: "8px" }}>{entry.percentage}</td>
                <td style={{ padding: "8px", textAlign: "center" }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => deleteEntry(i)}
                    style={{ fontSize: "0.8rem", padding: "4px 8px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="btn-row" style={{ marginTop: 20 }}>
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back
        </button>
        <button type="button" className="btn btn-primary" onClick={handleNextClick} disabled={entries.length === 0}>
          Next
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={closeModal}
        >
          <div
            style={{
              background: "white",
              padding: 20,
              borderRadius: 8,
              width: "90%",
              maxWidth: 400,
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Add Education Entry</h3>

            <label>
              Qualification
              <select
                value={modalData.qualification}
                onChange={(e) => handleModalChange("qualification", e.target.value)}
                onBlur={() => handleModalBlur("qualification")}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor: touched.qualification && modalErrors.qualification ? "red" : "#d1d5db",
                  marginTop: 4,
                }}
              >
                <option value="">-- Select --</option>
                {qualificationOptions.map((q) => (
                  <option key={q.value} value={q.value}>
                    {q.label}
                  </option>
                ))}
              </select>
            </label>
            {touched.qualification && modalErrors.qualification && (
              <div className="error-text">{modalErrors.qualification}</div>
            )}

            <label>
              University / Institution
              <input
                type="text"
                value={modalData.university}
                onChange={(e) => handleModalChange("university", e.target.value)}
                onBlur={() => handleModalBlur("university")}
                onPaste={noPaste}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor: touched.university && modalErrors.university ? "red" : "#d1d5db",
                  marginTop: 4,
                  marginBottom: 12,
                }}
              />
            </label>
            {touched.university && modalErrors.university && (
              <div className="error-text">{modalErrors.university}</div>
            )}

            <label>
              Stream
              <input
                type="text"
                value={modalData.stream}
                onChange={(e) => handleModalChange("stream", e.target.value)}
                onBlur={() => handleModalBlur("stream")}
                onPaste={noPaste}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor: touched.stream && modalErrors.stream ? "red" : "#d1d5db",
                  marginTop: 4,
                  marginBottom: 12,
                }}
              />
            </label>
            {touched.stream && modalErrors.stream && (
              <div className="error-text">{modalErrors.stream}</div>
            )}

            <label>
              Year of Passing
              <input
                type="text"
                maxLength={4}
                value={modalData.yearOfPassing}
                onChange={(e) =>
                  handleModalChange("yearOfPassing", e.target.value.replace(/\D/g, ""))
                }
                onBlur={() => handleModalBlur("yearOfPassing")}
                onPaste={noPaste}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor:
                    touched.yearOfPassing && modalErrors.yearOfPassing ? "red" : "#d1d5db",
                  marginTop: 4,
                  marginBottom: 12,
                }}
              />
            </label>
            {touched.yearOfPassing && modalErrors.yearOfPassing && (
              <div className="error-text">{modalErrors.yearOfPassing}</div>
            )}

            <label>
              Percentage / GPA
              <input
                type="text"
                value={modalData.percentage}
                onChange={(e) => handleModalChange("percentage", e.target.value)}
                onBlur={() => handleModalBlur("percentage")}
                onPaste={noPaste}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor: touched.percentage && modalErrors.percentage ? "red" : "#d1d5db",
                  marginTop: 4,
                  marginBottom: 12,
                }}
              />
            </label>
            {touched.percentage && modalErrors.percentage && (
              <div className="error-text">{modalErrors.percentage}</div>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button className="btn btn-secondary" onClick={closeModal} type="button">
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={addEntry}
                type="button"
                disabled={Object.keys(modalErrors).length > 0}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  );
}
