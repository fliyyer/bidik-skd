import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "./firebase";

const errors = {
  "auth/invalid-credential": "Email atau kata sandi salah.",
  "auth/email-already-in-use": "Email ini sudah terdaftar. Silakan masuk.",
  "auth/weak-password": "Gunakan kata sandi minimal 6 karakter.",
  "auth/invalid-email": "Masukkan alamat email yang valid.",
  "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi nanti.",
  "auth/network-request-failed": "Koneksi bermasalah. Coba lagi.",
};

export function SignIn() {
  const [mode, setMode] = useState("login");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const register = mode === "register";
  const reset = mode === "reset";
  const label = reset
    ? "Reset kata sandi"
    : register
      ? "Daftar akun"
      : "Masuk ke BidikSKD";

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = form.get("email").trim();
    const password = form.get("password");
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (reset) {
        await sendPasswordResetEmail(auth, email);
        setMessage("Jika email terdaftar, tautan reset akan dikirim.");
      } else if (register) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      if (reset && err.code === "auth/user-not-found") {
        setMessage("Jika email terdaftar, tautan reset akan dikirim.");
      } else {
        setError(errors[err.code] || "Permintaan gagal. Silakan coba lagi.");
      }
    } finally {
      setBusy(false);
    }
  }

  function switchMode(next) {
    setMode(next);
    setError("");
    setMessage("");
  }

  return (
    <section className="auth-card">
      <h1>{label}</h1>
      <p>Gunakan akunmu untuk mengerjakan tryout dan membuka riwayat.</p>
      {!auth ? (
        <p role="alert">Konfigurasi Firebase belum tersedia.</p>
      ) : (
        <>
          <form onSubmit={submit}>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            {!reset && (
              <label>
                Kata sandi
                <input
                  key={mode}
                  name="password"
                  type="password"
                  autoComplete={register ? "new-password" : "current-password"}
                  minLength={register ? 6 : undefined}
                  required
                />
              </label>
            )}
            {error && <p role="alert">{error}</p>}
            {message && <p role="status">{message}</p>}
            <button className="home-cta" disabled={busy}>
              {busy ? "Mohon tunggu…" : label}
            </button>
          </form>
          <div className="auth-links">
            {mode !== "login" && (
              <button
                type="button"
                disabled={busy}
                onClick={() => switchMode("login")}
              >
                Kembali masuk
              </button>
            )}
            {mode === "login" && (
              <>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => switchMode("register")}
                >
                  Buat akun
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => switchMode("reset")}
                >
                  Lupa kata sandi
                </button>
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
}
