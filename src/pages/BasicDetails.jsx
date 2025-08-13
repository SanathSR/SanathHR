import React, { useState, useEffect } from "react";
import PageWrapper from "../components/PageWrapper";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{10}$/; // Simple 10-digit check

const genders = ["Male", "Female", "Other"];
const nationalities = [
  "Indian",
  "American",
  "British",
  "Canadian",
  "Australian",
  "Other",
];

export default function BasicDetails({ initialData, onNext }) {
  const [form, setForm] = useState(
    initialData || {
      firstName: "",
      middleName: "",
      lastName: "",
      fatherName: "",
      motherName: "",
      gender: "",
      nationality: "",
      email: "",
      phone: "",
    }
  );
  const [touched, setTouched] = useState({});

  useEffect(() => {
    setForm(
      initialData || {
        firstName: "",
        middleName: "",
        lastName: "",
        fatherName: "",
        motherName: "",
        gender: "",
        nationality: "",
        email: "",
        phone: "",
      }
    );
  }, [initialData]);

  const noPaste = (e) => e.preventDefault();

  const errors = {
    firstName: !form.firstName.trim() ? "First name is required." : "",
    lastName: !form.lastName.trim() ? "Last name is required." : "",
    fatherName: !form.fatherName.trim() ? "Father's name is required." : "",
    motherName: !form.motherName.trim() ? "Mother's name is required." : "",
    gender: !form.gender ? "Please select gender." : "",
    nationality: !form.nationality ? "Please select nationality." : "",
    email: !form.email.trim()
      ? "Email is required."
      : !emailRegex.test(form.email)
      ? "Enter a valid email."
      : "",
    phone: !form.phone.trim()
      ? "Phone is required."
      : !phoneRegex.test(form.phone)
      ? "Enter 10-digit phone."
      : "",
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const submit = (e) => {
    e.preventDefault();
    setTouched({
      firstName: true,
      middleName: true,
      lastName: true,
      fatherName: true,
      motherName: true,
      gender: true,
      nationality: true,
      email: true,
      phone: true,
    });
    if (!hasErrors) onNext(form);
  };

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <PageWrapper title="Basic Details">
      <form onSubmit={submit} noValidate>
        <label>First Name</label>
        <input
          className={touched.firstName && errors.firstName ? "input-error" : ""}
          value={form.firstName}
          onChange={(e) => set("firstName", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
          onPaste={noPaste}
          placeholder="e.g., Priya"
        />
        {touched.firstName && errors.firstName && (
          <div className="error-text">{errors.firstName}</div>
        )}

        <label>Middle Name (optional)</label>
        <input
          value={form.middleName}
          onChange={(e) => set("middleName", e.target.value)}
          onPaste={noPaste}
          placeholder="e.g., K."
        />

        <label>Last Name</label>
        <input
          className={touched.lastName && errors.lastName ? "input-error" : ""}
          value={form.lastName}
          onChange={(e) => set("lastName", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
          onPaste={noPaste}
          placeholder="e.g., Sharma"
        />
        {touched.lastName && errors.lastName && (
          <div className="error-text">{errors.lastName}</div>
        )}

        <label>Father's Name</label>
        <input
          className={touched.fatherName && errors.fatherName ? "input-error" : ""}
          value={form.fatherName}
          onChange={(e) => set("fatherName", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, fatherName: true }))}
          onPaste={noPaste}
          placeholder="e.g., Rajesh Sharma"
        />
        {touched.fatherName && errors.fatherName && (
          <div className="error-text">{errors.fatherName}</div>
        )}

        <label>Mother's Name</label>
        <input
          className={touched.motherName && errors.motherName ? "input-error" : ""}
          value={form.motherName}
          onChange={(e) => set("motherName", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, motherName: true }))}
          onPaste={noPaste}
          placeholder="e.g., Sunita Sharma"
        />
        {touched.motherName && errors.motherName && (
          <div className="error-text">{errors.motherName}</div>
        )}

        <label>Gender</label>
        <select
          className={touched.gender && errors.gender ? "input-error" : ""}
          value={form.gender}
          onChange={(e) => set("gender", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, gender: true }))}
        >
          <option value="">-- Select Gender --</option>
          {genders.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        {touched.gender && errors.gender && (
          <div className="error-text">{errors.gender}</div>
        )}

        <label>Nationality</label>
        <select
          className={touched.nationality && errors.nationality ? "input-error" : ""}
          value={form.nationality}
          onChange={(e) => set("nationality", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, nationality: true }))}
        >
          <option value="">-- Select Nationality --</option>
          {nationalities.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        {touched.nationality && errors.nationality && (
          <div className="error-text">{errors.nationality}</div>
        )}

        <label>Email</label>
        <input
          className={touched.email && errors.email ? "input-error" : ""}
          type="email"
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          onPaste={noPaste}
          placeholder="name@company.com"
        />
        {touched.email && errors.email && (
          <div className="error-text">{errors.email}</div>
        )}

        <label>Phone (10 digits)</label>
        <input
          className={touched.phone && errors.phone ? "input-error" : ""}
          type="tel"
          value={form.phone}
          onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))}
          onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
          onPaste={noPaste}
          placeholder="9876543210"
        />
        {touched.phone && errors.phone && (
          <div className="error-text">{errors.phone}</div>
        )}

        <div className="btn-row">
          <button className="btn btn-primary" type="submit" disabled={hasErrors}>
            Next
          </button>
        </div>
      </form>
    </PageWrapper>
  );
}
