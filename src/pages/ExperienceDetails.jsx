import React, { useState, useEffect } from "react";
import PageWrapper from "../components/PageWrapper";

const experienceTypes = [
  { value: "internship", label: "Internship" },
  { value: "fulltime", label: "Full-time" },
];

export default function ExperienceDetails({ initialData = [], onNext, onBack }) {
  const [entries, setEntries] = useState(initialData || []);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({
    type: "",
    company: "",
    role: "",
    start: "",
    end: "",
    current: false,
    description: "",
  });
  const [touched, setTouched] = useState({});
  const [modalErrors, setModalErrors] = useState({});

  useEffect(() => {
    setEntries(initialData || []);
  }, [initialData]);

  const noPaste = (e) => e.preventDefault();

  // Modal validation function
  const validateModal = () => {
    const errors = {};
    if (!modalData.type) errors.type = "Experience type is required.";
    if (!modalData.company.trim()) errors.company = "Company is required.";
    if (!modalData.role.trim()) errors.role = "Role / Designation is required.";
    if (!modalData.start) errors.start = "Start date is required.";

    // End date is required only if current is false
    if (!modalData.current && !modalData.end) {
      errors.end = "End date is required or check 'I currently work here'.";
    }

    if (!modalData.description.trim())
      errors.description = "Role responsibility / description is required.";

    setModalErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const openModal = () => {
    setModalData({
      type: "",
      company: "",
      role: "",
      start: "",
      end: "",
      current: false,
      description: "",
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

    // If user checks 'current', clear end date
    if (key === "current" && value === true) {
      setModalData((d) => ({ ...d, end: "" }));
    }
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

  const handleNextClick = () => {
    if (entries.length === 0) {
      alert("Please add at least one experience entry before proceeding.");
      return;
    }
    onNext(entries);
  };

  return (
    <PageWrapper title="Experience Details" fullWidth>
      <button className="btn btn-primary" type="button" onClick={openModal}>
        Add Experience
      </button>

      {entries.length === 0 ? (
        <p>No experience entries added yet.</p>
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
              <th style={{ textAlign: "left", padding: "8px" }}>Type</th>
              <th style={{ textAlign: "left", padding: "8px" }}>Company</th>
              <th style={{ textAlign: "left", padding: "8px" }}>Role / Designation</th>
              <th style={{ textAlign: "left", padding: "8px" }}>Start Date</th>
              <th style={{ textAlign: "left", padding: "8px" }}>End Date</th>
              <th style={{ textAlign: "left", padding: "8px" }}>Description</th>
              <th style={{ textAlign: "center", padding: "8px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "8px" }}>
                  {experienceTypes.find((t) => t.value === entry.type)?.label || entry.type}
                </td>
                <td style={{ padding: "8px" }}>{entry.company}</td>
                <td style={{ padding: "8px" }}>{entry.role}</td>
                <td style={{ padding: "8px" }}>{entry.start}</td>
                <td style={{ padding: "8px" }}>{entry.current ? "Present" : entry.end}</td>
                <td style={{ padding: "8px" }}>{entry.description}</td>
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
              maxWidth: 500,
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Add Experience Entry</h3>

            <label>
              Type
              <select
                value={modalData.type}
                onChange={(e) => handleModalChange("type", e.target.value)}
                onBlur={() => handleModalBlur("type")}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor: touched.type && modalErrors.type ? "red" : "#d1d5db",
                  marginTop: 4,
                  marginBottom: 12,
                }}
              >
                <option value="">-- Select --</option>
                {experienceTypes.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
            {touched.type && modalErrors.type && (
              <div className="error-text">{modalErrors.type}</div>
            )}

            <label>
              Company
              <input
                type="text"
                value={modalData.company}
                onChange={(e) => handleModalChange("company", e.target.value)}
                onBlur={() => handleModalBlur("company")}
                onPaste={noPaste}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor: touched.company && modalErrors.company ? "red" : "#d1d5db",
                  marginTop: 4,
                  marginBottom: 12,
                }}
              />
            </label>
            {touched.company && modalErrors.company && (
              <div className="error-text">{modalErrors.company}</div>
            )}

            <label>
              Role / Designation
              <input
                type="text"
                value={modalData.role}
                onChange={(e) => handleModalChange("role", e.target.value)}
                onBlur={() => handleModalBlur("role")}
                onPaste={noPaste}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor: touched.role && modalErrors.role ? "red" : "#d1d5db",
                  marginTop: 4,
                  marginBottom: 12,
                }}
              />
            </label>
            {touched.role && modalErrors.role && (
              <div className="error-text">{modalErrors.role}</div>
            )}

            <label>
              Start Date
              <input
                type="date"
                value={modalData.start}
                onChange={(e) => handleModalChange("start", e.target.value)}
                onBlur={() => handleModalBlur("start")}
                onPaste={noPaste}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor: touched.start && modalErrors.start ? "red" : "#d1d5db",
                  marginTop: 4,
                  marginBottom: 12,
                }}
              />
            </label>
            {touched.start && modalErrors.start && (
              <div className="error-text">{modalErrors.start}</div>
            )}

            <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <input
                type="checkbox"
                checked={modalData.current}
                onChange={(e) => handleModalChange("current", e.target.checked)}
              />
              I currently work here
            </label>

            {!modalData.current && (
              <>
                <label>
                  End Date
                  <input
                    type="date"
                    value={modalData.end}
                    onChange={(e) => handleModalChange("end", e.target.value)}
                    onBlur={() => handleModalBlur("end")}
                    onPaste={noPaste}
                    style={{
                      width: "100%",
                      padding: 8,
                      borderRadius: 6,
                      borderColor: touched.end && modalErrors.end ? "red" : "#d1d5db",
                      marginTop: 4,
                      marginBottom: 12,
                    }}
                  />
                </label>
                {touched.end && modalErrors.end && (
                  <div className="error-text">{modalErrors.end}</div>
                )}
              </>
            )}

            <label>
              Role responsibility / Description
              <textarea
                rows={6}
                value={modalData.description}
                onChange={(e) => handleModalChange("description", e.target.value)}
                onBlur={() => handleModalBlur("description")}
                onPaste={noPaste}
                style={{
                  width: "100%",
                  padding: 8,
                  borderRadius: 6,
                  borderColor: touched.description && modalErrors.description ? "red" : "#d1d5db",
                  marginTop: 4,
                  marginBottom: 12,
                  resize: "vertical",
                }}
              />
            </label>
            {touched.description && modalErrors.description && (
              <div className="error-text">{modalErrors.description}</div>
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
