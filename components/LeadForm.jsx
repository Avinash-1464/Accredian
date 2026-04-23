// components/LeadForm.jsx
"use client";
import { useState } from "react";

export default function LeadForm() {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/lead", {
      method: "POST",
      body: JSON.stringify(form),
    });

    alert("Submitted!");
  };

  return (
    <section className="py-16 text-center">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          placeholder="Name"
          className="border p-2"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          className="border p-2"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <button className="bg-blue-600 text-white px-4 py-2">
          Submit
        </button>
      </form>
    </section>
  );
}