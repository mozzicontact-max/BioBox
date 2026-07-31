"use client";

import { useState } from "react";

type FormState = {
  email: string;
  firstName: string;
  lastName: string;
  phoneCountryCode: string;
  phoneNumber: string;
};

const initialState: FormState = {
  email: "",
  firstName: "",
  lastName: "",
  phoneCountryCode: "+229",
  phoneNumber: "",
};

export default function CreditPurchaseForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data?.step === "payment" && data?.payment?.checkout_url) {
        window.location.href = data.payment.checkout_url;
        return;
      }

      if (data?.step === "already_purchased" || data?.step === "completed") {
        setMessage(data.message ?? "Achat déjà effectué.");
      } else {
        setError(data?.message ?? "Une erreur est survenue. Réessaie.");
      }
    } catch {
      setError("Impossible de contacter le serveur. Réessaie.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <input
        type="email"
        name="email"
        placeholder="Email"
        required
        value={form.email}
        onChange={handleChange}
        className="form-input"
      />
      <div className="form-row-split">
        <input
          type="text"
          name="firstName"
          placeholder="Prénom"
          required
          value={form.firstName}
          onChange={handleChange}
          className="form-input"
        />
        <input
          type="text"
          name="lastName"
          placeholder="Nom"
          required
          value={form.lastName}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <div className="form-row-split">
        <input
          type="text"
          name="phoneCountryCode"
          placeholder="+229"
          required
          value={form.phoneCountryCode}
          onChange={handleChange}
          className="form-input form-input-small"
        />
        <input
          type="tel"
          name="phoneNumber"
          placeholder="Numéro de téléphone"
          required
          value={form.phoneNumber}
          onChange={handleChange}
          className="form-input"
        />
      </div>
      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Redirection..." : "Acheter des crédits"}
      </button>
      {message && <p className="form-message">{message}</p>}
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
