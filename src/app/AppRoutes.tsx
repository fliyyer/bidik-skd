import {
  Navigate,
  Route,
  Routes,
  useParams,
  useLocation,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "../lib/firebase";
import { setLearningAccount } from "../features/learning/learning";
import { patterns } from "../features/tiu/patterns";
import { topics as tiuTopics } from "../features/tiu/tiu";
import { LoginPage } from "../pages/LoginPage";
import { AppLayout } from "./AppLayout";
import { LoadingState } from "../components/LoadingState";
const studyCodes = ["twk", "tiu", "tkp"] as const;
function LegacyPattern() {
  const { ref } = useParams();
  const old = patterns.find((q) => q.ref === Number(ref));
  return (
    <Navigate
      replace
      to={
        old
          ? "/tiu/" + tiuTopics[old.topic].id + "/contoh-" + old.ref
          : "/tiu/materi"
      }
    />
  );
}

function LegacyStrategy() {
  const { topic } = useParams();
  return <Navigate replace to={"/tiu/" + topic} />;
}

export function AppRoutes() {
  const { hash, search } = useLocation();
  const [user, setUser] = useState<User | null | undefined>(
    auth ? undefined : null,
  );
  useEffect(() => {
    if (!auth) return;
    function updateUser(next: User | null) {
      setLearningAccount(next?.uid);
      setUser(next);
    }
    return onAuthStateChanged(auth, updateUser, () => updateUser(null));
  }, []);
  if (user === undefined)
    return (
      <LoadingState
        variant="fullscreen"
        title="Memeriksa sesi masuk…"
        description="Menyiapkan akun dan progres belajarmu."
      />
    );
  // Old bookmarks can also be opened while the app is already running.
  if (
    /^#(beranda|twk|tiu|tkp|masuk|riwayat|tryout|evaluasi)(\/|$)/.test(hash)
  ) {
    return <Navigate replace to={{ pathname: "/" + hash.slice(1), search }} />;
  }
  return (
    <Routes>
      <Route path="/masuk/*" element={<LoginPage user={user} />} />
      <Route path="/" element={<AppLayout code="beranda" user={user} />} />
      <Route
        path="/beranda/:section"
        element={<AppLayout code="beranda" user={user} />}
      />
      <Route
        path="/riwayat/:attemptId?"
        element={<AppLayout code="riwayat" user={user} />}
      />
      <Route
        path="/tryout/:number/leaderboard"
        element={<AppLayout code="leaderboard" user={user} />}
      />
      <Route
        path="/tryout/:number/:reviewId?"
        element={<AppLayout code="tryout" user={user} />}
      />
      <Route path="/tryout" element={<Navigate replace to="/tryout/1" />} />
      <Route
        path="/evaluasi/paket-1"
        element={<Navigate replace to="/riwayat" />}
      />
      <Route
        path="/tkp/latihan/part-41"
        element={<Navigate replace to="/tkp/latihan/lengkap" />}
      />
      <Route path="/tiu/trik/:ref?" element={<LegacyPattern />} />
      <Route path="/tiu/:topic/strategi" element={<LegacyStrategy />} />
      {studyCodes.map((code) => (
        <Route
          key={code}
          path={"/" + code + "/*"}
          element={<AppLayout code={code} user={user} />}
        />
      ))}
      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes>
  );
}
