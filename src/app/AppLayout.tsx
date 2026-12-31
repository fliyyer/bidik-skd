import { useLayoutEffect, useRef, useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { signOut, type User } from "firebase/auth";
import { auth } from "../lib/firebase";
import {
  activate,
  state as db,
  finishExam,
} from "../features/learning/learning";
import { getPackage } from "../features/tryout/packages";
import { useAttemptHistory } from "../features/history/useAttemptHistory";
import { AcademyPage } from "../pages/AcademyPage";
import { HomePage } from "../pages/HomePage";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { GuideDialog } from "../components/GuideDialog";
import { LoadingState } from "../components/LoadingState";
import { HistoryPage } from "../pages/HistoryPage";
import { LeaderboardPage } from "../pages/LeaderboardPage";
import { TryOutPage } from "../pages/TryOutPage";
import type { Course } from "../types/domain";
type StudyCode = Course["code"];
type PageCode = StudyCode | "beranda" | "riwayat" | "tryout" | "leaderboard";
export function AppLayout({
  code,
  user,
}: {
  code: PageCode;
  user: User | null;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const path = params["*"]?.split("/") ?? [];
  const study = code === "twk" || code === "tiu" || code === "tkp";
  const leaderboard = code === "leaderboard";
  const pack =
    code === "tryout" || leaderboard ? getPackage(params.number) : undefined;
  const [activeCourse, setActiveCourse] = useState<StudyCode>();
  const previous = useRef("");
  useLayoutEffect(() => {
    document.body.classList.toggle("tiu", code === "tiu");
    document.body.classList.toggle("studying", study || code === "tryout");
    document.title =
      "BidikSKD • " +
      (study
        ? "Belajar " + code.toUpperCase()
        : code === "riwayat"
          ? "Riwayat"
          : code === "tryout"
            ? "Paket TryOut " + params.number
            : code === "leaderboard"
              ? "Leaderboard Paket " + params.number
              : "Persiapan SKD CPNS");
    if (study) {
      activate(code);
      if (db.exam && Date.now() >= db.exam.end) {
        finishExam();
        if (params["*"] === "ujian") {
          navigate("/" + code + "/hasil/0", { replace: true });
          return;
        }
      }
    }
    setActiveCourse(study ? code : undefined);
    return () => document.body.classList.remove("tiu", "studying");
  }, [code, study, params.number, params["*"], navigate]);

  useLayoutEffect(() => {
    if (study && activeCourse !== code) return;
    const heading =
      code === "beranda" && document.getElementById(location.pathname.slice(1));
    const example = document.querySelector(".concept[data-selected]");
    const chapter = document.querySelector(".chapter");
    if (
      code === "riwayat" &&
      params.attemptId &&
      previous.current.startsWith("/riwayat")
    ) {
      const detail = document.querySelector<HTMLElement>(".history-detail");
      detail?.focus({ preventScroll: true });
      detail?.scrollIntoView({ block: "start" });
    } else if (heading) {
      heading.focus({ preventScroll: true });
      heading.scrollIntoView();
    } else if (example) example.scrollIntoView();
    else if (
      chapter &&
      previous.current.startsWith("/" + code + "/") &&
      innerWidth <= 1020
    )
      chapter.scrollIntoView();
    else window.scrollTo(0, 0);
    previous.current = location.pathname;
  }, [location.key, activeCourse, code, study]);
  const dialog = useRef<HTMLDialogElement>(null);
  const [accountError, setAccountError] = useState("");
  const uid = user?.uid;
  const guide = () => dialog.current?.showModal();
  const history = code === "riwayat";
  const tryout = code === "tryout";
  const progress = study && path[0] === "progres";
  const reviewId = params.reviewId;
  const needsHistory = history || !!reviewId || progress;
  const { currentHistory, retry, clearHistory } = useAttemptHistory(
    uid,
    needsHistory,
    code,
  );
  const entries = currentHistory?.entries ?? [];
  const attempt = reviewId
    ? entries.find(
        (entry) =>
          entry.id === reviewId &&
          entry.answers &&
          entry.packageNumber === pack?.number,
      )
    : null;

  async function logout() {
    setAccountError("");
    try {
      if (auth) await signOut(auth);
      clearHistory();
      navigate("/", { replace: true });
    } catch {
      setAccountError("Tidak bisa keluar. Coba lagi.");
    }
  }

  if ((tryout || leaderboard) && !pack?.questions)
    return <Navigate to="/" replace />;
  if ((tryout || history || leaderboard) && !user)
    return <Navigate to="/masuk" state={{ from: location.pathname }} replace />;
  return (
    <>
      <Navbar {...{ code, user, logout }} />
      <main className="wrap">
        {leaderboard && pack && uid && (
          <LeaderboardPage
            key={uid + ":" + pack.number}
            pack={pack}
            uid={uid}
          />
        )}
        {accountError && <p role="alert">{accountError}</p>}
        {code === "beranda" && <HomePage uid={uid} guide={guide} />}
        <section hidden={!study && !(tryout && uid)} id="study">
          {study && activeCourse === code && (
            <>
              {user === null && (
                <div className="guest-progress">
                  <p>Progres belajar sebagai tamu bersifat sementara.</p>
                  <Link to="/masuk" state={{ from: location.pathname }}>
                    Masuk untuk menyimpan progres{" "}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              )}
              <AcademyPage
                key={JSON.stringify([code, uid])}
                path={path}
                entries={entries}
              />
            </>
          )}
          {tryout && pack?.questions && uid && (!reviewId || attempt) && (
            <TryOutPage
              key={uid + ":" + (attempt?.id ?? pack.number)}
              pack={pack}
              attempt={attempt}
              uid={uid}
            />
          )}
          {tryout && uid && reviewId && currentHistory && !attempt && (
            <div>
              <p>
                {currentHistory.unavailable
                  ? "Pembahasan belum bisa dimuat."
                  : "Hasil tryout tidak ditemukan untuk akun ini."}
              </p>
              <Link to="/riwayat">Kembali ke Riwayat</Link>
            </div>
          )}
        </section>
        {uid && (history || (tryout && reviewId)) && !currentHistory && (
          <LoadingState
            title="Memuat riwayat…"
            description="Mengambil catatan hasil tryout dan pembahasan."
          />
        )}
        {history && uid && currentHistory && (
          <HistoryPage
            key={uid}
            selectedId={params.attemptId}
            guide={guide}
            entries={entries}
            unavailable={currentHistory.unavailable}
            retry={retry}
          />
        )}
      </main>
      <Footer />
      <GuideDialog dialog={dialog} />
    </>
  );
}
