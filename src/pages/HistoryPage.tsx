import {
  HistoryOverview,
  total,
  dateLabel,
} from "../features/history/HistoryOverview";
import { Pagination } from "../components/Pagination";
import {
  ArrowRight,
  History,
  ChevronRight,
  CalendarDays,
  Trophy,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { Attempt } from "../types/domain";
import { groups } from "../lib/score";
import { Results } from "../features/history/Results";
export function HistoryPage({
  guide,
  selectedId,
  entries,
  unavailable,
  retry,
}: {
  guide: () => void;
  selectedId?: string;
  entries: Attempt[];
  unavailable: boolean;
  retry: () => void;
}) {
  const selected =
    entries.find((entry) => String(entry.id) === selectedId) ?? entries[0];
  const [type, setType] = useState(selected?.type ?? "0");
  return (
    <div className="history-page">
      <section className="history-heading">
        <div>
          <h1>Riwayat TryOut</h1>
          <p>Bandingkan hasil pengerjaan dan lihat ambang batas tiap tes.</p>
        </div>
        {selected && (
          <Link className="home-cta" to="/beranda/paket">
            Pilih paket <ArrowRight />
          </Link>
        )}
      </section>
      {unavailable && (
        <div role="alert" className="history-warning">
          <p>Riwayat belum bisa disinkronkan. Periksa koneksi dan coba lagi.</p>
          <button onClick={retry}>Coba lagi</button>
        </div>
      )}
      {!selected && !unavailable && (
        <section className="history-empty">
          <History />
          <h2>Belum ada hasil TryOut</h2>
          <p>
            Setelah tryout selesai, hasil dan indikatornya akan muncul di sini.
          </p>
          <Link className="home-cta" to="/beranda/paket">
            Pilih paket tryout <ArrowRight />
          </Link>
        </section>
      )}
      {selected && (
        <>
          <HistoryOverview entries={entries} selected={selected} />
          <div className="history-layout">
            <AttemptList entries={entries} selected={selected} />
            <section
              className="history-detail"
              aria-label="Rincian hasil"
              tabIndex={-1}
            >
              <div className="history-selected">
                <h2>{selected.name}</h2>
                <small>
                  <CalendarDays />
                  {dateLabel(selected)}
                </small>
              </div>
              <div className="history-controls">
                <label>
                  Jenis kebutuhan
                  <select
                    value={type}
                    onChange={(event) => setType(event.target.value)}
                  >
                    {groups.map(([name], i) => (
                      <option key={name} value={i}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
                <Link
                  className="board-link"
                  to={
                    "/tryout/" + (selected.packageNumber ?? 1) + "/leaderboard"
                  }
                >
                  <Trophy />
                  Leaderboard
                </Link>
                {selected.answers && (
                  <Link
                    className="home-cta"
                    to={
                      "/tryout/" +
                      (selected.packageNumber ?? 1) +
                      "/" +
                      selected.id
                    }
                  >
                    Pembahasan <ArrowRight />
                  </Link>
                )}
              </div>
              <Results scores={selected.scores} type={type} guide={guide} />
            </section>
          </div>
        </>
      )}
    </div>
  );
}

const size = 6;
function AttemptList({
  entries,
  selected,
}: {
  entries: Attempt[];
  selected: Attempt;
}) {
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(() =>
    Math.floor(entries.indexOf(selected) / size),
  );
  useEffect(() => {
    const index = filtered.indexOf(selected);
    if (index < 0) setFilter("");
    setPage(Math.floor((index < 0 ? entries.indexOf(selected) : index) / size));
  }, [selected]);
  const numbers = [
    ...new Set(entries.map((entry) => entry.packageNumber ?? 1)),
  ].sort((a, b) => a - b);
  const filtered = filter
    ? entries.filter((item) => (item.packageNumber ?? 1) === Number(filter))
    : entries;
  return (
    <section className="history-list">
      <h2>Daftar hasil</h2>
      {numbers.length > 1 && (
        <select
          value={filter}
          aria-label="Filter daftar hasil berdasarkan paket"
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(0);
          }}
        >
          <option value="">Semua paket</option>
          {numbers.map((n) => (
            <option value={n} key={n}>
              Paket TryOut {n}
            </option>
          ))}
        </select>
      )}
      {filtered.slice(page * size, (page + 1) * size).map((item) => (
        <Link
          key={item.id}
          to={"/riwayat/" + item.id}
          aria-current={selected.id === item.id ? "page" : undefined}
          className="history-attempt"
        >
          <span>
            <strong>{item.name}</strong>
            <small>{dateLabel(item)}</small>
          </span>
          <b>{total(item)}</b>
          <ChevronRight />
        </Link>
      ))}
      <Pagination
        page={page}
        count={Math.ceil(filtered.length / size)}
        onChange={setPage}
      />
    </section>
  );
}
