import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, KeyRound } from "lucide-react";
import AuthLayout from "../components/AuthLayout.jsx";
import Field from "../components/ui/Field.jsx";
import Alert from "../components/ui/Alert.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = resetPassword({ email: form.email, password: form.password });
      setLoading(false);
      if (res.ok) {
        setSuccess("Password updated! Redirecting to login…");
        setTimeout(() => navigate("/login"), 1400);
      } else {
        setError(res.error);
      }
    }, 600);
  }

  return (
    <AuthLayout
      title="Reset your password 🔐"
      subtitle="Enter your email and choose a new password."
      footer={
        <>
          Remembered it?{" "}
          <Link to="/login" className="font-semibold text-electric hover:underline">
            Back to login
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Alert>{error}</Alert>
        <Alert type="success">{success}</Alert>
        <Field
          icon={Mail}
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <Field
          icon={Lock}
          label="New password"
          type="password"
          name="password"
          value={form.password}
          onChange={update("password")}
          placeholder="At least 6 characters"
          autoComplete="new-password"
        />
        <Field
          icon={Lock}
          label="Confirm new password"
          type="password"
          name="confirm"
          value={form.confirm}
          onChange={update("confirm")}
          placeholder="Re-enter password"
          autoComplete="new-password"
        />
        <button type="submit" disabled={loading} className="btn-primary w-full text-base disabled:opacity-60">
          {loading ? "Updating…" : (<><KeyRound size={18} /> Reset password</>)}
        </button>
      </form>
    </AuthLayout>
  );
}
