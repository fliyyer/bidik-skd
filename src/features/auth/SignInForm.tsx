import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesCombined,
  Eye,
  EyeOff,
  History,
  ListChecks,
} from "lucide-react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth as firebaseAuth } from "../../lib/firebase";
import { InlineSpinner } from "../../components/LoadingState";

const errors: Record<string, string> = {
  "auth/invalid-credential": "Email atau kata sandi salah.",
  "auth/email-already-in-use": "Email ini sudah terdaftar. Silakan masuk.",
  "auth/weak-password": "Gunakan kata sandi minimal 6 karakter.",
  "auth/invalid-email": "Masukkan alamat email yang valid.",
  "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi nanti.",
  "auth/network-request-failed": "Koneksi bermasalah. Coba lagi.",
  "auth/popup-blocked":
    "Izinkan jendela pop-up di browser, lalu coba masuk dengan Google lagi.",
  "auth/popup-closed-by-user":
    "Jendela masuk Google ditutup. Coba lagi untuk melanjutkan.",
  "auth/account-exists-with-different-credential":
    "Email ini sudah terdaftar. Masuk dengan metode yang kamu gunakan saat mendaftar.",
  "auth/operation-not-allowed": "Metode masuk ini belum tersedia.",
  "auth/unauthorized-domain": "Metode masuk ini belum tersedia di domain ini.",
};

const descriptions = {
  tryout: "Masuk untuk mulai atau melanjutkan tryout.",
  riwayat: "Masuk untuk melihat hasil dan pembahasan tryout.",
};

export function SignInForm({
  context,
}: {
  context: keyof typeof descriptions | "";
}) {
  const auth = firebaseAuth;
  const [mode, setMode] = useState("login");
  const [busy, setBusy] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const register = mode === "register";
  const reset = mode === "reset";
  const label = reset
    ? "Reset kata sandi"
    : register
      ? "Daftar akun"
      : "Masuk ke BidikSKD";

  async function authenticate(
    method: "google" | "email",
    action: () => Promise<unknown>,
  ) {
    setBusy(method);
    setError("");
    setMessage("");
    try {
      await action();
    } catch (err) {
      const code =
        err instanceof Error && "code" in err ? String(err.code) : "";
      if (reset && code === "auth/user-not-found") {
        setMessage("Jika email terdaftar, tautan reset akan dikirim.");
      } else {
        setError(errors[code] || "Permintaan gagal. Silakan coba lagi.");
      }
    } finally {
      setBusy("");
    }
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    if (!auth) return;
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    void authenticate("email", async () => {
      if (reset) {
        await sendPasswordResetEmail(auth, email);
        setMessage("Jika email terdaftar, tautan reset akan dikirim.");
      } else if (register) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    });
  }

  function switchMode(next: "login" | "register" | "reset") {
    setMode(next);
    setShowPassword(false);
    setError("");
    setMessage("");
  }

  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <div className="auth-summary">
        <p className="home-kicker">Persiapan SKD CPNS</p>
        <h2>Belajar sesuai ritmemu.</h2>
        <ul>
          <li>
            <ChartNoAxesCombined aria-hidden="true" /> Simpan progres belajar
          </li>
          <li>
            <ListChecks aria-hidden="true" /> Kerjakan simulasi SKD
          </li>
          <li>
            <History aria-hidden="true" /> Tinjau hasil dan pembahasan
          </li>
        </ul>
      </div>
      <div className="auth-content">
        <h1 id="auth-title">{label}</h1>
        <p className="auth-description">
          {reset
            ? "Kami akan mengirim tautan reset ke alamat emailmu."
            : register
              ? "Buat akun untuk menyimpan progres belajarmu."
              : (context && descriptions[context]) ||
                "Gunakan akunmu untuk menyimpan dan melanjutkan progres belajar."}
        </p>
        {!auth ? (
          <p className="auth-feedback" role="alert">
            Layanan masuk belum tersedia.
          </p>
        ) : (
          <>
            {!reset && (
              <>
                <button
                  className="auth-google"
                  type="button"
                  disabled={!!busy}
                  onClick={() =>
                    authenticate("google", () =>
                      signInWithPopup(auth, new GoogleAuthProvider()),
                    )
                  }
                >
                  {busy === "google" ? (
                    <InlineSpinner />
                  ) : (
                    <img
                      src="/google-sign-in.png"
                      width="18"
                      height="18"
                      alt=""
                    />
                  )}
                  {busy === "google"
                    ? "Membuka Google…"
                    : "Lanjutkan dengan Google"}
                </button>
                <div className="auth-divider">atau gunakan email</div>
              </>
            )}
            <form onSubmit={submit}>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
              {!reset && (
                <div className="auth-password">
                  <div className="auth-label-row">
                    <label htmlFor="auth-password">Kata sandi</label>
                    {!register && (
                      <button
                        className="auth-link"
                        type="button"
                        disabled={!!busy}
                        onClick={() => switchMode("reset")}
                      >
                        Lupa kata sandi?
                      </button>
                    )}
                  </div>
                  <div className="auth-password-field">
                    <input
                      key={mode}
                      id="auth-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={
                        register ? "new-password" : "current-password"
                      }
                      minLength={register ? 6 : undefined}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword
                          ? "Sembunyikan kata sandi"
                          : "Tampilkan kata sandi"
                      }
                    >
                      {showPassword ? (
                        <EyeOff aria-hidden="true" />
                      ) : (
                        <Eye aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              )}
              {error && (
                <p className="auth-feedback" role="alert">
                  {error}
                </p>
              )}
              {message && (
                <p className="auth-feedback" role="status">
                  {message}
                </p>
              )}
              <button className="auth-submit" disabled={!!busy}>
                {busy === "email" && <InlineSpinner />}
                {busy === "email"
                  ? "Mohon tunggu…"
                  : reset
                    ? "Kirim tautan reset"
                    : register
                      ? "Daftar"
                      : "Masuk"}
                {busy !== "email" && <ArrowRight aria-hidden="true" />}
              </button>
            </form>
            <div className="auth-footer">
              {mode === "login" && <span>Belum punya akun?</span>}
              <button
                className="auth-link"
                type="button"
                disabled={!!busy}
                onClick={() =>
                  switchMode(mode === "login" ? "register" : "login")
                }
              >
                {mode === "login" ? (
                  "Buat akun"
                ) : (
                  <>
                    <ArrowLeft aria-hidden="true" /> Kembali masuk
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
