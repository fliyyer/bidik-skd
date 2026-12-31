import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Medal,
  RefreshCw,
  Trophy,
  Users,
} from "lucide-react";
import { db } from "../lib/firebase";
import {
  packages,
  readPackageSession,
  type ReadyPackage,
} from "../features/tryout/packages";
import { archiveTryOut, withSyncTimeout } from "../features/history/history";
import {
  leaveBoard,
  publishBest,
  readBoard,
  type Board,
} from "../features/leaderboard/store";
import { Pagination } from "../components/Pagination";
import { InlineSpinner, LoadingState } from "../components/LoadingState";
import "../styles/leaderboard.css";

const pageSize = 10;
export function LeaderboardPage({
  pack,
  uid,
}: {
  pack: ReadyPackage;
  uid: string;
}) {
  const navigate = useNavigate();
  const [data, setData] = useState<Board>();
  const [refresh, setRefresh] = useState(0);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const number = pack.number;
  const start = "/tryout/" + number;
  useEffect(() => {
    let active = true;
    async function load() {
      if (!db) throw Error();
      await archiveTryOut(uid, pack, readPackageSession(pack, uid));
      return readBoard(db, number, uid);
    }
    setError("");
    setBusy(true);
    withSyncTimeout(load())
      .then((board) => {
        if (active) {
          setData(board);
          setPage(0);
        }
      })
      .catch(() => {
        if (active)
          setError(
            "Peringkat belum bisa dimuat. Periksa koneksi lalu muat ulang.",
          );
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, [number, pack, uid, refresh]);

  async function changeParticipation() {
    if (!db || !data || busy) return;
    setBusy(true);
    setError("");
    try {
      if (data.mine) await withSyncTimeout(leaveBoard(db, number, uid));
      else if (data.best)
        await withSyncTimeout(publishBest(db, number, uid, data.best, true));
      setData(undefined);
      setRefresh((n) => n + 1);
    } catch {
      setError(
        "Perubahan belum terkonfirmasi. Muat ulang untuk memeriksa statusmu.",
      );
      setBusy(false);
    }
  }
  return (
    <div className="leaderboard">
      <Link className="board-back" to="/beranda/paket">
        <ArrowLeft />
        Semua paket
      </Link>
      <div className="board-title">
        <h1>Leaderboard</h1>
        <select
          aria-label="Pilih paket tryout"
          value={number}
          onChange={(event) =>
            navigate("/tryout/" + event.target.value + "/leaderboard")
          }
        >
          {packages.map(
            (p) =>
              p.questions && (
                <option key={p.number} value={p.number}>
                  Paket TryOut {p.number}
                </option>
              ),
          )}
        </select>
      </div>
      {error && (
        <div className="history-warning" role="alert">
          {error}
          <button disabled={busy} onClick={() => setRefresh((n) => n + 1)}>
            Muat ulang
          </button>
        </div>
      )}
      {busy && !data && (
        <LoadingState
          title="Memuat peringkat…"
          description="Menghitung posisi dan skor terbaik peserta."
        />
      )}
      {data && (
        <>
          <section className="board-summary">
            <div className="board-personal">
              <Trophy aria-hidden="true" />
              <div>
                <h2>
                  {data.mine
                    ? "Peringkatmu #" + data.position
                    : "Paket TryOut " + number}
                </h2>
                <p>
                  {data.best ? (
                    <>
                      Skor terbaikmu <strong>{data.best.total} / 550</strong>
                    </>
                  ) : (
                    "Selesaikan tryout untuk mencatat skor pertamamu."
                  )}
                </p>
              </div>
            </div>
            <div className="board-opt">
              <p>
                {data.mine
                  ? "Skor terbaikmu diperbarui otomatis. Keluar dari peringkat tidak menghapus riwayatmu."
                  : "Jika ikut, peserta yang login dapat melihat nama samaran dan skor terbaikmu di paket ini."}
              </p>
              {data.best ? (
                <button
                  className={data.mine ? "" : "home-cta"}
                  disabled={busy}
                  onClick={changeParticipation}
                >
                  {busy && <InlineSpinner />}
                  {data.mine ? "Keluar dari peringkat" : "Ikut peringkat"}
                </button>
              ) : (
                <Link className="home-cta" to={start}>
                  Buka paket <ArrowRight />
                </Link>
              )}
            </div>
          </section>
          <section className="board-panel" aria-label="Peringkat peserta">
            <div className="board-heading">
              <div>
                <h2>
                  <Users /> {data.count} peserta
                </h2>
                <p>
                  50 skor terbaik per paket. Total sama mendapat peringkat yang
                  sama.
                </p>
              </div>
              <button
                aria-label="Muat ulang peringkat"
                disabled={busy}
                onClick={() => setRefresh((n) => n + 1)}
              >
                <RefreshCw className={busy ? "loading-spin-icon" : undefined} />
              </button>
            </div>
            {data.players.length === 0 ? (
              <div className="board-empty">
                <Medal />
                <h2>Belum ada peserta</h2>
                <p>Jadilah yang pertama membagikan skor di paket ini.</p>
              </div>
            ) : (
              <>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Posisi</th>
                      <th scope="col">Peserta</th>
                      <th scope="col">TWK</th>
                      <th scope="col">TIU</th>
                      <th scope="col">TKP</th>
                      <th scope="col">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.players
                      .slice(page * pageSize, (page + 1) * pageSize)
                      .map((p) => (
                        <tr
                          key={p.id}
                          className={p.id === data.id ? "board-me" : ""}
                        >
                          <td>
                            <span className="board-rank" data-rank={p.rank}>
                              {p.rank <= 3 && <Medal aria-hidden="true" />}
                              {p.rank}
                            </span>
                          </td>
                          <th scope="row">
                            {p.id === data.id ? "Kamu" : "Peserta"}{" "}
                            <span>{p.id.slice(0, 6)}</span>
                          </th>
                          {p.scores.map((score, i) => (
                            <td key={i}>{score}</td>
                          ))}
                          <td>{p.total}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
                <Pagination
                  page={page}
                  count={Math.ceil(data.players.length / pageSize)}
                  onChange={(p) => {
                    setPage(p);
                    document.querySelector(".board-panel")?.scrollIntoView();
                  }}
                />
              </>
            )}
          </section>
          {data.best && (
            <Link className="board-back" to={start}>
              Kembali ke Paket {number}
              <ArrowRight />
            </Link>
          )}
        </>
      )}
    </div>
  );
}
