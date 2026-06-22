import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Field({ icon: Icon, label, type = "text", value, onChange, placeholder, autoComplete, name }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (show ? "text" : "password") : type;

  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-white/70">{label}</span>
      <div className="group relative flex items-center">
        {Icon && (
          <Icon
            size={18}
            className="pointer-events-none absolute left-4 text-white/40 transition group-focus-within:text-electric"
          />
        )}
        <input
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`w-full rounded-2xl border border-white/10 bg-white/5 py-3 text-white placeholder-white/30 outline-none transition focus:border-electric/60 focus:bg-white/10 focus:ring-2 focus:ring-electric/20 ${
            Icon ? "pl-12" : "pl-4"
          } ${isPassword ? "pr-12" : "pr-4"}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-4 text-white/40 transition hover:text-white"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </label>
  );
}
