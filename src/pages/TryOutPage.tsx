import type { Attempt, TryOutSession } from "../types/domain";
import type { ReadyPackage } from "../features/tryout/packages";
import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  packageSessionKey,
  readPackageSession,
} from "../features/tryout/packages";
import { archiveTryOut, withSyncTimeout } from "../features/history/history";
import { ArrowLeft, ArrowRight, Clock, Trophy } from "lucide-react";
import { QuizLayout } from "../components/Quiz";
import "../styles/tryout-layout.css";

const card = "tryout-card";
const primary = "tryout-button tryout-primary";
const button = "tryout-button";

export function TryOutPage({
  pack,
  attempt,
  uid,
}: {
  pack: ReadyPackage;
  attempt?: Attempt | null;
  uid: string;
}) {
  const list = useMemo(
    () =>
      pack.questions.map((question, index) => ({
        q: { ...question, id: index },
        order: [0, 1, 2, 3, 4],
        number: index + 1,
      })),
    [pack],
  );
  const [session, setSession] = useState<TryOutSession | null>(() =>
    attempt
      ? {
          completed: true,
          answers: attempt.answers,
          index: 0,
          end: attempt.completedAt,
        }
      : readPackageSession(pack, uid),
  );
  const [draft, setDraft] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now);
  const [review, setReview] = useState(!!attempt);
  const [error, setError] = useState("");
  const [starting, setStarting] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const index = session?.index ?? 0;
  const remaining = Math.max(
    0,
    Math.ceil(((session?.end ?? now) - now) / 1000),
  );
  const finished = session && (!!session.completed || remaining === 0);
  const selected = draft ?? session?.answers[index];
  const count = Object.keys(session?.answers ?? {}).length;

  function persist(next: TryOutSession) {
    try {
      localStorage.setItem(packageSessionKey(pack, uid), JSON.stringify(next));
      setSession(next);
      setDraft(null);
      setError("");
    } catch {
      setError(
        "Penyimpanan sesi gagal. Periksa izin penyimpanan browser dan coba lagi.",
      );
    }
  }

  useEffect(() => {
    if (!session || session.completed) return;
    if (remaining === 0) {
      persist({
        ...session,
        completed: true,
        completedAt: Math.min(Date.now(), session.end),
      });
      return;
    }
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [session, remaining === 0]);

  async function start() {
    setStarting(true);
    try {
      await withSyncTimeout(archiveTryOut(uid, pack, session));
    } catch {
      setError(
        "Hasil sebelumnya belum tersinkron ke Firebase. Periksa koneksi lalu coba lagi.",
      );
      return;
    } finally {
      setStarting(false);
    }
    const start = Date.now();
    setNow(start);
    setReview(false);
    setConfirm(false);
    persist({
      end: start + pack.duration,
      index: 0,
      answers: {},
      completed: false,
    });
  }

  useEffect(() => {
    if (attempt || !session?.completed) return;
    withSyncTimeout(archiveTryOut(uid, pack, session)).catch(() => {
      setError(
        "Hasil tersimpan di browser. Buka Riwayat untuk mencoba sinkronisasi lagi.",
      );
    });
  }, [attempt, pack, session?.completed, session?.end, uid]);

  function go(target: number, save = false) {
    if (!session) return;
    if (attempt) {
      setSession({ ...session, index: target });
      return;
    }
    if (!finished && Date.now() >= session.end) {
      setNow(Date.now());
      return;
    }
    persist({
      ...session,
      index: target,
      answers: save
        ? { ...session.answers, [index]: selected }
        : session.answers,
    });
  }

  return (
    <section className="tryout-page">
      <Link
        className="tryout-back"
        to={attempt ? "/riwayat/" + attempt.id : "/"}
      >
        <ArrowLeft /> {attempt ? "Riwayat" : "Beranda"}
      </Link>
      <div className={`${card} tryout-overview`}>
        <div>
          <h1>Paket TryOut {pack.number}</h1>
          <p className="tryout-meta">
            {pack.level && pack.level + " · "}30 TWK · 35 TIU · 45 TKP · 100
            menit
          </p>
        </div>
        {(!session || finished) && (
          <Link
            className="board-link"
            to={"/tryout/" + pack.number + "/leaderboard"}
          >
            <Trophy />
            Leaderboard
          </Link>
        )}
        {!session && (
          <button className={primary} onClick={start} disabled={starting}>
            Mulai tryout <ArrowRight />
          </button>
        )}
        {finished && (
          <div className="tryout-result">
            <h2 className="text-lg font-bold">TryOut selesai</h2>
            <div className="tryout-actions mt-3">
              <Link
                to={attempt ? "/riwayat/" + attempt.id : "/riwayat"}
                className={primary}
              >
                Lihat riwayat
              </Link>
              <button className={button} onClick={() => setReview(!review)}>
                {review ? "Tutup pembahasan" : "Tinjau jawaban"}
              </button>
              {!attempt && (
                <button className={button} onClick={start} disabled={starting}>
                  Ulangi paket
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {error && <p role="alert">{error}</p>}
      {session && (!finished || review) && (
        <div className="examLayout session tryout-session">
          <QuizLayout
            list={list}
            picks={session.answers}
            pos={index}
            move={go}
            choose={setDraft}
            selection={selected}
            review={!!finished}
            bar={
              <>
                <h2>
                  {finished ? (
                    "Pembahasan"
                  ) : (
                    <>
                      <Clock />
                      <span id="clock" aria-label="Sisa waktu">
                        {Math.floor(remaining / 60)}:
                        {String(remaining % 60).padStart(2, "0")}
                      </span>
                    </>
                  )}
                </h2>
                <small>
                  {count} dari {list.length} dijawab
                </small>
              </>
            }
            footer={
              finished ? (
                <Link
                  className="action"
                  to={attempt ? "/riwayat/" + attempt.id : "/riwayat"}
                >
                  Lihat riwayat
                </Link>
              ) : (
                <button id="finish" onClick={() => setConfirm(true)}>
                  Akhiri simulasi
                </button>
              )
            }
          >
            <div className="pager">
              <button disabled={index === 0} onClick={() => go(index - 1)}>
                Sebelumnya
              </button>
              {!finished && index < list.length - 1 && (
                <button onClick={() => go(index + 1)}>Lewatkan</button>
              )}
              {finished ? (
                <button
                  className="primary"
                  onClick={() => {
                    if (index === list.length - 1) setReview(false);
                    else go(index + 1);
                  }}
                >
                  {index === list.length - 1 ? "Tutup" : "Berikutnya"}
                </button>
              ) : (
                <button
                  className="primary"
                  disabled={selected == null}
                  onClick={() => go(Math.min(index + 1, list.length - 1), true)}
                >
                  {index === list.length - 1
                    ? "Simpan jawaban"
                    : "Simpan dan lanjutkan"}
                </button>
              )}
            </div>
            {confirm && !finished && (
              <div
                className="panel tryout-confirm"
                role="group"
                aria-label="Konfirmasi akhiri tryout"
              >
                <p>
                  {count} / {list.length} jawaban tersimpan. Akhiri dan lihat
                  hasil?
                </p>
                <div className="tryout-actions">
                  <button
                    className="primary"
                    onClick={() => {
                      persist({
                        ...session,
                        completed: true,
                        completedAt: Math.min(Date.now(), session.end),
                      });
                      setConfirm(false);
                    }}
                  >
                    Akhiri dan lihat hasil
                  </button>
                  <button onClick={() => setConfirm(false)}>
                    Lanjut mengerjakan
                  </button>
                </div>
              </div>
            )}
          </QuizLayout>
        </div>
      )}
    </section>
  );
}
