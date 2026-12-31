import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock,
  ListChecks,
  LockKeyhole,
  Search,
  Trophy,
} from "lucide-react";
import { packages, readPackageSession } from "./packages";
import { Pagination } from "../../components/Pagination";

export function getCatalog(uid?: string) {
  const now = Date.now();
  return packages
    .map((pack) => {
      const session = pack.questions ? readPackageSession(pack, uid) : null;
      const status = !pack.questions
        ? "Segera hadir"
        : !session
          ? "Tersedia"
          : session.completed || session.end <= now
            ? "Selesai"
            : "Berlangsung";
      return { pack, status, session };
    })
    .sort(
      (a, b) =>
        Number(b.status === "Berlangsung") - Number(a.status === "Berlangsung"),
    );
}
type Item = ReturnType<typeof getCatalog>[number];
function PackageCard({ item }: { item: Item }) {
  const { pack, status, session } = item;
  const active = status === "Berlangsung";
  const answered = Object.keys(session?.answers ?? {}).length;
  const action = active
    ? "Lanjutkan"
    : status === "Selesai"
      ? "Lihat hasil"
      : "Buka";
  return (
    <article
      className={
        "package-card " + (!pack.questions ? "coming" : active ? "ongoing" : "")
      }
    >
      <div className="package-cover">
        <span>{status}</span>
        <h3>Paket TryOut {pack.number}</h3>
      </div>
      <div className="package-body">
        {pack.questions ? (
          <>
            <div className="package-meta">
              <ListChecks />
              {pack.questions.length} soal <Clock />
              {pack.duration / 60000} menit
              {pack.level && (
                <strong className="package-level">{pack.level}</strong>
              )}
            </div>
            {active && (
              <div className="package-progress">
                {answered} dari {pack.questions.length} soal dijawab
                <progress
                  aria-label="Soal dijawab"
                  value={answered}
                  max={pack.questions.length}
                />
              </div>
            )}
            <div className="package-actions">
              <Link
                className="home-cta"
                aria-label={action + " Paket TryOut " + pack.number}
                to={"/tryout/" + pack.number}
              >
                {action === "Buka" ? "Buka paket" : action}
                <ArrowRight />
              </Link>
              <Link
                className="board-link"
                to={"/tryout/" + pack.number + "/leaderboard"}
                aria-label={"Leaderboard Paket TryOut " + pack.number}
              >
                <Trophy />
                Leaderboard
              </Link>
            </div>
          </>
        ) : (
          <>
            <p>Soal sedang disiapkan.</p>
            <span className="package-locked">
              <LockKeyhole />
              Belum tersedia
            </span>
          </>
        )}
      </div>
    </article>
  );
}
const size = 6;
export function PackageCatalog({
  items,
  guest,
}: {
  items: Item[];
  guest: boolean;
}) {
  const [query, search] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const term = query
    .trim()
    .toLowerCase()
    .replace(/^(paket\s*)?(tryout\s*)?/, "");
  const filtered = items.filter(
    ({ pack, status }) =>
      (!filter || status === filter) && String(pack.number).includes(term),
  );
  const current = Math.min(
    page,
    Math.max(0, Math.ceil(filtered.length / size) - 1),
  );
  return (
    <section className="home-packages" aria-labelledby="beranda/paket">
      <div className="catalog-heading">
        <div className="home-section-heading">
          <h2 id="beranda/paket" tabIndex={-1}>
            Paket TryOut
          </h2>
          <p>
            {guest
              ? "Masuk untuk mengerjakan paket dan menyimpan hasil."
              : "Status paket mengikuti sesi di perangkat ini."}
          </p>
        </div>
        {(items.length > size || !guest) && (
          <div className="catalog-tools">
            {items.length > size && (
              <label>
                <Search />
                <input
                  type="search"
                  aria-label="Cari paket"
                  placeholder="Cari nomor paket"
                  value={query}
                  onChange={(e) => {
                    search(e.target.value);
                    setPage(0);
                  }}
                />
              </label>
            )}
            <select
              aria-label="Status paket"
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(0);
              }}
            >
              <option value="">Semua status</option>
              {[...new Set(items.map((i) => i.status))].map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>
        )}
      </div>
      <div className="package-grid">
        {filtered.slice(current * size, (current + 1) * size).map((item) => (
          <PackageCard key={item.pack.number} item={item} />
        ))}
      </div>
      {!filtered.length && (
        <p role="status">Paket tidak ditemukan. Coba nomor atau status lain.</p>
      )}
      <Pagination
        page={current}
        count={Math.ceil(filtered.length / size)}
        onChange={(next) => {
          setPage(next);
          document.getElementById("beranda/paket")?.focus();
        }}
      />
    </section>
  );
}
