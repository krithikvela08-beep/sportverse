import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, UserPlus } from "lucide-react";
import AuthLayout from "../components/AuthLayout.jsx";
import Field from "../components/ui/Field.jsx";
import Alert from "../components/ui/Alert.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function strengthOf(pw) {
  let score = 0;
  if (pw.length >= 6) score += 1;
  if (pw.length >= 10) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return Math.min(score, 4);
}

const strengthMeta = [
  { label: "Too short", color: "#ff3d77" },
  { label: "Weak", color: "#ff7a18" },
  { label: "Okay", color: "#ffd166" },
  { label: "Strong", color: "#16e0a3" },
  { label: "Very strong", color: "#2b6bff" },
];

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!agree) {
      setError("Please accept the Terms to continue.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = signup(form);
      setLoading(false);
      if (res.ok) navigate("/dashboard", { replace: true });
      else setError(res.error);
    }, 600);
  }

  const s = strengthOf(form.password);

  return (
    <AuthLayout
      title="Create your account ✨"
      subtitle="Join SportVerse free and unlock the full experience."
      footer={
        <>
          Already a member?{" "}
          <Link to="/login" className="font-semibold text-electric hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Alert>{error}</Alert>
        <Field
          icon={User}
          label="Full name"
          name="name"
          value={form.name}
          onChange={update("name")}
          placeholder="Alex Morgan"
          autoComplete="name"
        />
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
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={update("password")}
          placeholder="At least 6 characters"
          autoComplete="new-password"
        />

        {form.password && (
          <div>
            <div className="flex gap-1">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-1.5 flex-1 rounded-full transition-all"
                  style={{
                    background: i < s ? strengthMeta[s].color : "rgba(255,255,255,0.1)",
                  }}
                />
              ))}
            </div>
            <p className="mt-1 text-xs" style={{ color: strengthMeta[s].color }}>
              {strengthMeta[s].label}
            </p>
          </div>
        )}

        <label className="flex cursor-pointer items-start gap-2 text-sm text-white/65">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-white/5 accent-electric"
          />
          I agree to the <span className="text-electric">Terms</span> &{" "}
          <span className="text-electric">Privacy Policy</span>.
        </label>

        <button type="submit" disabled={loading} className="btn-primary w-full text-base disabled:opacity-60">
          {loading ? "Creating account…" : (<><UserPlus size={18} /> Create account</>)}
        </button>
      </form>
    </AuthLayout>
  );
}
