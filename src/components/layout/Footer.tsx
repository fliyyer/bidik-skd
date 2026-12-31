import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-brand">
          <img src="/bidik.svg" width="28" height="28" alt="" />
          <strong>BidikSKD</strong> © {new Date().getFullYear()}
        </div>
        <div className="footer-links">
          <Link to="/beranda/materi">Materi &amp; latihan</Link>
          <Link to="/beranda/paket">Paket tryout</Link>
          <Link to="/riwayat">Riwayat hasil</Link>
        </div>
        <button
          type="button"
          onClick={() => {
            document
              .querySelector<HTMLElement>(".site-header .brand")
              ?.focus({ preventScroll: true });
            window.scrollTo(0, 0);
          }}
        >
          Kembali ke atas <ArrowUp aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
