import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import AuthLayout from "../components/AuthLayout.jsx";
import Field from "../components/ui/Field.jsx";
import Alert from "../components/ui/Alert.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const res = login({ ...form, remember });
      setLoading(false);
      if (res.ok) navigate(from, { replace: true });
      else setError(res.error);
    }, 600);
  }

  return (
    <AuthLayout
      title="Welcome back 👋"
      subtitle="Log in to enter your SportVerse dashboard."
      footer={
        <>
          New here?{" "}
          <Link to="/signup" className="font-semibold text-electric hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Alert>{error}</Alert>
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
          placeholder="••••••••"
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-white/65">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-white/5 accent-electric"
            />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-electric hover:underline">
            Forgot password?
          </Link>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full text-base disabled:opacity-60">
          {loading ? "Signing in…" : (<><LogIn size={18} /> Log in</>)}
        </button>
      </form>

      <p className="mt-6 rounded-2xl glass p-3 text-center text-xs text-white/50">
        Demo accounts are stored securely in your browser. Sign up once, then log in anytime.
      </p>
    </AuthLayout>
  );
}
