import { Link, useLocation } from "react-router-dom";
import {
  Brain,
  History,
  House,
  Landmark,
  LogIn,
  LogOut,
  Users,
} from "lucide-react";

import type { User } from "firebase/auth";
const links = [
  ["beranda", "Beranda", House],
  ["riwayat", "Riwayat", History],
  ["twk", "TWK", Landmark],
  ["tiu", "TIU", Brain],
  ["tkp", "TKP", Users],
] as const;

export function Navbar({
  code,
  user,
  logout,
}: {
  code: string;
  user: User | null;
  logout: () => void;
}) {
  const location = useLocation();
  const accountName = user?.displayName || user?.email || "Akun";
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="brand" to="/">
          <img src="/bidik.svg" alt="" />
          Bidik<b>SKD</b>
        </Link>
        <nav aria-label="Navigasi utama">
          {links.map(([id, label, Icon]) => (
            <Link
              key={id}
              aria-current={code === id ? "page" : undefined}
              to={id === "beranda" ? "/" : "/" + id}
            >
              <Icon aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="account-actions">
          {user && (
            <div className="nav-account">
              <span className="nav-avatar" aria-hidden="true">
                {Array.from(accountName)[0].toLocaleUpperCase("id")}
              </span>
              <span className="nav-account-name" title={accountName}>
                {accountName}
              </span>
              <button
                type="button"
                onClick={logout}
                aria-label="Keluar"
                title="Keluar"
              >
                <LogOut aria-hidden="true" />
              </button>
            </div>
          )}
          {user === null && (
            <Link
              className="nav-sign-in"
              to="/masuk"
              state={{ from: location.pathname }}
            >
              <LogIn aria-hidden="true" /> Masuk
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
