import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "sportverse.users";
const SESSION_KEY = "sportverse.session";

// NOTE: This is a demo authentication system that persists accounts in the
// browser's localStorage. It is intentionally self-contained so the app runs
// with zero backend setup. For real production auth, swap this for a provider
// like Supabase / Firebase / Auth0.

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
  } catch {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Tiny non-cryptographic hash so we never store the raw password text.
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return `h${h >>> 0}`;
}

function avatarFor(name) {
  const colors = ["2b6bff", "9b5cff", "ff3d77", "ff7a18", "16e0a3"];
  const seed = name.charCodeAt(0) || 65;
  return colors[seed % colors.length];
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  function persistSession(u, remember) {
    setUser(u);
    if (remember) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    } else {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(u));
      localStorage.removeItem(SESSION_KEY);
    }
  }

  function signup({ name, email, password }) {
    const users = loadUsers();
    const key = email.trim().toLowerCase();
    if (!name?.trim()) return { ok: false, error: "Please enter your name." };
    if (!key) return { ok: false, error: "Please enter your email." };
    if (password.length < 6)
      return { ok: false, error: "Password must be at least 6 characters." };
    if (users[key]) return { ok: false, error: "An account with this email already exists." };

    const newUser = {
      name: name.trim(),
      email: key,
      passwordHash: hash(password),
      avatarColor: avatarFor(name.trim()),
      initials: name.trim().slice(0, 2).toUpperCase(),
      joined: new Date().toISOString(),
    };
    users[key] = newUser;
    saveUsers(users);
    const publicUser = { name: newUser.name, email: key, avatarColor: newUser.avatarColor, initials: newUser.initials, joined: newUser.joined };
    persistSession(publicUser, true);
    return { ok: true };
  }

  function login({ email, password, remember }) {
    const users = loadUsers();
    const key = email.trim().toLowerCase();
    const record = users[key];
    if (!record) return { ok: false, error: "No account found with this email." };
    if (record.passwordHash !== hash(password))
      return { ok: false, error: "Incorrect password. Please try again." };
    const publicUser = { name: record.name, email: key, avatarColor: record.avatarColor, initials: record.initials, joined: record.joined };
    persistSession(publicUser, remember);
    return { ok: true };
  }

  function resetPassword({ email, password }) {
    const users = loadUsers();
    const key = email.trim().toLowerCase();
    if (!users[key]) return { ok: false, error: "No account found with this email." };
    if (password.length < 6)
      return { ok: false, error: "Password must be at least 6 characters." };
    users[key].passwordHash = hash(password);
    saveUsers(users);
    return { ok: true };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  // Restore a session that was stored for this tab only.
  useEffect(() => {
    if (!user && ready) {
      try {
        const raw = sessionStorage.getItem(SESSION_KEY);
        if (raw) setUser(JSON.parse(raw));
      } catch {
        /* ignore */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const value = useMemo(
    () => ({ user, ready, signup, login, logout, resetPassword }),
    [user, ready]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
