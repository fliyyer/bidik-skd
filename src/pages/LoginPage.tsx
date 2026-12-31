import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import type { User } from "firebase/auth";
import { useLayoutEffect } from "react";
import { SignInForm } from "../features/auth/SignInForm";
export function LoginPage({ user }: { user: User | null }) {
  const location = useLocation();
  const legacy = useParams()["*"];
  const from = location.state?.from ?? (legacy ? "/" + legacy : "/");
  const target =
    typeof from === "string" &&
    /^\/(twk|tiu|tkp|tryout|riwayat)(\/|$)/.test(from)
      ? from
      : "/";
  useLayoutEffect(() => {
    document.title = "BidikSKD • Masuk";
    window.scrollTo(0, 0);
  }, []);
  if (user) return <Navigate to={target} replace />;
  return (
    <main className="wrap login-page">
      <Link className="brand" to="/">
        <img src="/bidik.svg" alt="" />
        Bidik<b>SKD</b>
      </Link>
      <SignInForm
        context={
          target.startsWith("/tryout")
            ? "tryout"
            : target.startsWith("/riwayat")
              ? "riwayat"
              : ""
        }
      />
      <Link className="login-back" to="/">
        Kembali ke beranda
      </Link>
    </main>
  );
}
