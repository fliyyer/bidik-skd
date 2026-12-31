import type {
  QuestionData,
  Answers,
  Flashcard,
  ExamSession,
} from "../../types/domain";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { twk41 } from "../twk/twk41";
import { patterns } from "../tiu/patterns";
import {
  state as db,
  shuffle,
  record,
  persist,
  finishExam,
  reward,
  schedule,
} from "../learning/learning";
import { QuizLayout, Question } from "../../components/Quiz";
import { levels } from "../twk/bank";
import { cards, topics, bank, byId, course, base } from "../learning/course";
import { scoreFor } from "../../lib/score";

import { TopicOptions, dateLabel } from "../learning/TopicControls";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import {
  Layers,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  History,
  ListChecks,
  Clock,
  ChevronRight,
} from "lucide-react";
import parse from "html-react-parser";
const reviewLabel = () =>
  course.code === "tkp" ? "Tinjau kembali" : "Buku Kesalahan";
const scoreSummary = (score: number) =>
  score >= course.min
    ? "Mencapai ambang umum"
    : course.min - score + " poin lagi ke ambang umum";
const choices = () => shuffle([0, 1, 2, 3, 4]);
export const due = (c: Flashcard, now = Date.now()) =>
  (db.cards[c.id]?.due || 0) <= now;
function Deck({ topic }: { topic: string }) {
  const pool = cards.filter((c) => !topic || c.topic === Number(topic)),
    ready = pool.filter((c) => due(c));
  function choose(extra: boolean, previous?: string) {
    return shuffle(extra ? pool : pool.filter((c) => due(c))).sort(
      (a, b) =>
        Number(a.id === previous) - Number(b.id === previous) ||
        (db.cards[a.id]?.due ?? Infinity) - (db.cards[b.id]?.due ?? Infinity),
    )[0];
  }
  const [card, setCard] = useState(() => choose(false)),
    [flipped, flip] = useState(false);
  const t = card && topics[card.topic];
  function rate(rank: number) {
    const current = db.cards[card.id];
    db.cards[card.id] = schedule(due(card) ? current : null, rank);
    if (!current || current.due <= Date.now()) reward(3);
    persist();
    flip(false);
    setCard(choose(!ready.length, card.id));
  }
  return (
    <div className="panel deck">
      <div id="deckInfo" className="split">
        <b>
          {pool.filter((c) => db.cards[c.id]?.rank === 2).length} dari{" "}
          {pool.length} sudah hafal
        </b>
        <span>{ready.length} siap diulas</span>
      </div>
      <div id="flip">
        {card ? (
          <button
            className="flipCard"
            style={{ "--tint": t.light, "--shade": t.color }}
            onClick={() => flip(!flipped)}
          >
            <span>
              <Layers /> {t.title}
            </span>
            <strong>{parse(flipped ? card.back : card.front)}</strong>
            {flipped && <span>{parse(card.body)}</span>}
            <small>
              <RotateCcw /> {flipped ? "Lihat pertanyaan" : "Balik kartu"}
            </small>
          </button>
        ) : (
          <>
            <h2>Sesi selesai</h2>
            <p>
              Ulasan berikutnya{" "}
              {new Date(
                Math.min(...pool.map((c) => db.cards[c.id].due)),
              ).toLocaleString("id-ID", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
              .
            </p>
            <button onClick={() => setCard(choose(true))}>
              Latihan tambahan
            </button>
          </>
        )}
      </div>
      <div id="ratings">
        {card &&
          (flipped ? (
            ["Belum hafal", "Ragu", "Sudah hafal"].map((name, k) => (
              <button key={name} data-rank={k} onClick={() => rate(k)}>
                {name}
              </button>
            ))
          ) : (
            <p>Coba jawab dari ingatan sebelum membalik kartu.</p>
          ))}
      </div>
    </div>
  );
}
export function Flashcards() {
  const [topic, setTopic] = useState("");
  return (
    <>
      <div className="heading">
        <h1>Flashcard {course.name}</h1>
        <select
          aria-label="Materi flashcard"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <TopicOptions />
        </select>
      </div>
      <Deck key={topic} topic={topic} />
      <p className="caption">
        Kartu yang belum hafal kembali setelah 1 menit, kartu ragu setelah 10
        menit. Kartu yang sudah hafal diulang setelah 1, 2, 4 hari, hingga 30
        hari.
      </p>
    </>
  );
}
export function Practice({
  items,
  exit,
  pattern = false,
}: {
  items: QuestionData[];
  exit: () => void;
  pattern?: boolean;
}) {
  const location = useLocation();
  const [list] = useState(() =>
    (pattern ? items : shuffle(items)).map((q) => ({
      q,
      order:
        pattern || q.weights || (q.ref != null && q.ref >= 46 && q.ref <= 52)
          ? [0, 1, 2, 3, 4]
          : choices(),
      number: pattern && !q.weights ? q.ref : undefined,
    })),
  );
  const [index, move] = useState(0),
    [picks, setPicks] = useState<Answers>({});
  const hits = list.filter(({ q }) => picks[q.id] === q.key).length;
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (ref.current) ref.current.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }, [index]);
  if (index === list.length) {
    const total = scoreFor(items, picks);
    return (
      <div className="panel practice">
        <h1>
          {course.code === "tkp"
            ? "Skor " + total + " / " + list.length * 5
            : hits + " dari " + list.length + " benar"}
        </h1>
        <p>
          {course.code === "tkp" ? (
            <>
              {items.length === course.count && scoreSummary(total) + " · "}
              {hits} pilihan berbobot 5. Ulangi pilihan lainnya di Tinjau
              kembali.
            </>
          ) : (
            <>
              + {hits * 10 + (list.length - hits) * 2} XP · Jawaban yang belum
              tepat tersimpan di Buku Kesalahan.
            </>
          )}
        </p>
        <div className="actions">
          <Link
            to={pattern ? location.pathname : base + "/latihan"}
            id="again"
            onClick={(e) => {
              if (pattern || location.pathname === base + "/latihan") {
                e.preventDefault();
                exit();
              }
            }}
          >
            {pattern ? "Kembali" : "Latihan lagi"}
          </Link>
          <Link
            className="primary"
            to={base + "/salah"}
            onClick={() => {
              if (location.pathname === base + "/salah") exit();
            }}
          >
            {reviewLabel()}
          </Link>
        </div>
      </div>
    );
  }
  const { q } = list[index];
  function choose(n: number) {
    if (picks[q.id] != null) return;
    record(q.id, n);
    persist();
    setPicks({ ...picks, [q.id]: n });
  }
  const remaining = list.findIndex(({ q }) => picks[q.id] == null);
  const next =
    index < list.length - 1
      ? index + 1
      : remaining < 0
        ? list.length
        : remaining;
  const complete = remaining < 0;
  return (
    <div ref={ref} className="practice session">
      <div className="split">
        <button id="exitPractice" onClick={exit}>
          <ArrowLeft /> Keluar
        </button>
        {!q.weights && (
          <b>
            {index + 1} / {list.length}
          </b>
        )}
      </div>
      <QuizLayout
        {...{ list, picks, move, choose }}
        pos={index}
        practice
        bar={
          <small>
            {Object.keys(picks).length} dari {list.length} dijawab
          </small>
        }
        footer={
          complete && (
            <button className="primary" onClick={() => move(list.length)}>
              Lihat hasil
            </button>
          )
        }
      >
        <div className="pager">
          <button disabled={!index} onClick={() => move(index - 1)}>
            Sebelumnya
          </button>
          <button
            className="primary"
            id="nextQ"
            disabled={next === index}
            onClick={() => move(next)}
          >
            {next === list.length
              ? "Lihat hasil"
              : next < index
                ? "Soal kosong"
                : "Soal berikutnya"}
            <ArrowRight />
          </button>
        </div>
      </QuizLayout>
    </div>
  );
}
function Mistakes({ start }: { start: (list: QuestionData[]) => void }) {
  const list = Object.keys(db.mistakes)
    .map((id) => byId[id])
    .filter(Boolean);
  return (
    <>
      <div className="heading">
        <h1>{reviewLabel()}</h1>
        {!!list.length && (
          <button className="primary" id="replay" onClick={() => start(list)}>
            Ulangi semua ({list.length})
          </button>
        )}
      </div>
      <div className="panel">
        {list.length ? (
          list.map((q, i) => (
            <details key={q.id}>
              <summary>
                {topics[q.topic].title} · {q.text.split("<")[0].slice(0, 92)}…
              </summary>
              {db.mistakes[q.id].pick == null ? "Dikosongkan" : ""}
              <Question q={q} pick={db.mistakes[q.id].pick} review />
              <button data-repeat={i} onClick={() => start([q])}>
                Ulangi soal ini
              </button>
            </details>
          ))
        ) : (
          <>
            <h2>Belum ada soal yang perlu diulang</h2>
            <p>
              {course.code === "tkp"
                ? "Pilihan di bawah 5 poin dan jawaban kosong muncul di sini. Raih 5 poin untuk mengeluarkan soal dari daftar."
                : "Soal yang salah atau dilewati saat simulasi akan muncul di sini. Jawab benar untuk mengeluarkannya."}
            </p>
            <Link className="action" to={base + "/latihan"}>
              Mulai latihan →
            </Link>
          </>
        )}
      </div>
    </>
  );
}
export function PracticeHome({ errors = false }) {
  const navigate = useNavigate();
  const [items, start] = useState<QuestionData[]>(),
    [topic, setTopic] = useState(""),
    [level, setLevel] = useState(""),
    [examMode, setExamMode] = useState("paket"),
    [duration, setDuration] = useState(30);
  if (items) return <Practice items={items} exit={() => start(undefined)} />;
  if (errors) return <Mistakes start={start} />;
  const list = bank.filter(
    (q) =>
      (!topic || q.topic === Number(topic)) &&
      (!level || q.level === Number(level)),
  );
  function startExam() {
    const ids = (
      examMode === "acak"
        ? shuffle(bank)
        : course.code === "tiu"
          ? patterns
          : course.code === "tkp"
            ? bank
            : twk41
    )
      .slice(0, course.count)
      .map((q) => q.id);
    db.exam = {
      ids,
      orders: ids.map(() =>
        examMode === "paket" ? [0, 1, 2, 3, 4] : choices(),
      ),
      picks: {},
      pos: 0,
      end: Date.now() + duration * 60000,
    };
    persist();
    navigate(base + "/ujian");
  }
  return (
    <>
      <div className="heading">
        <h1>Latihan {course.name}</h1>
        <Link to={base + "/salah"}>
          <History /> {reviewLabel()} ({Object.keys(db.mistakes).length})
        </Link>
      </div>
      {course.code === "tiu" && (
        <Link className="labLink" to="/tiu/pola">
          Latihan terarah · 35 pola tryout <ArrowRight />
        </Link>
      )}
      {course.code === "tkp" && (
        <Link
          className="labLink flex items-center justify-between gap-3"
          to="/tkp/latihan/lengkap"
        >
          <span>
            <b className="block">Latihan lengkap TKP</b>Latihan berurutan dengan
            bobot dan pembahasan setiap pilihan.
          </span>
          <ArrowRight />
        </Link>
      )}
      {course.code === "twk" && (
        <Link
          className="labLink flex items-center justify-between gap-3"
          to="/twk/latihan/part-41"
        >
          <span>
            <b className="block">Part 41 · 30 soal TWK</b>Latihan tanpa timer
            dengan pembahasan dan cara cepat setiap soal.
          </span>
          <ArrowRight className="shrink-0" />
        </Link>
      )}
      <div className="dual grid">
        <div className="panel">
          <h2>
            <ListChecks /> Bank soal
          </h2>
          <p>Dapatkan pembahasan setiap opsi setelah menjawab.</p>
          <label>
            Materi
            <select
              id="filterTopic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <TopicOptions />
            </select>
          </label>
          {course.code !== "tkp" && (
            <label>
              Tingkat kesulitan
              <select
                id="filterLevel"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option value="">Semua tingkat</option>
                {levels.map((l, i) => (
                  <option key={l} value={i}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
          )}
          <button
            className="primary"
            id="random"
            disabled={!list.length}
            onClick={() => start(list)}
          >
            Latihan acak · {list.length} soal
          </button>
        </div>
        <div className="panel">
          <h2>
            <Clock /> Simulasi {course.name}
          </h2>
          <p>
            {course.count} soal sesuai kisi-kisi · Maksimal {course.max} poin.
            Pembahasan terbuka setelah selesai. Waktu latihan terus berjalan
            saat halaman ditutup.
          </p>
          {db.exam ? (
            <Link className="primary" to={base + "/ujian"}>
              Lanjutkan simulasi
            </Link>
          ) : (
            <>
              {course.code === "twk" && (
                <label>
                  Paket simulasi
                  <select
                    value={examMode}
                    onChange={(e) => setExamMode(e.target.value)}
                  >
                    <option value="paket">Part 41 · TWK</option>
                    <option value="acak">Acak dari bank soal</option>
                  </select>
                </label>
              )}
              <label>
                Durasi latihan
                <select
                  id="duration"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                >
                  {[20, 30, 45, 60].map((n) => (
                    <option key={n} value={n}>
                      {n} menit
                    </option>
                  ))}
                </select>
              </label>
              <button className="primary" id="startExam" onClick={startExam}>
                Mulai simulasi
              </button>
            </>
          )}
          <small>
            Durasi ini pilihan latihan mandiri, bukan batas resmi per tes.
          </small>
        </div>
      </div>
      <div className="panel sessions">
        <h2>Riwayat simulasi</h2>
        {db.runs.length ? (
          db.runs.map((r, n) => (
            <Link key={n} to={base + "/hasil/" + n}>
              {dateLabel(r.date)} · {r.score}/{course.max} <ChevronRight />
            </Link>
          ))
        ) : (
          <p>Hasil simulasi pertamamu akan muncul di sini.</p>
        )}
      </div>
    </>
  );
}
function finish(exam: ExamSession, navigate: ReturnType<typeof useNavigate>) {
  if (db.exam === exam) {
    finishExam();
    navigate(base + "/hasil/0", { replace: true });
  }
}
function Timer({ exam }: { exam: ExamSession }) {
  const navigate = useNavigate();
  const remaining = () =>
    Math.max(0, Math.ceil((exam.end - Date.now()) / 1000));
  const [seconds, setSeconds] = useState(remaining);
  useEffect(() => {
    const timer = setInterval(() => {
      const n = remaining();
      if (!n) finish(exam, navigate);
      setSeconds(n);
    }, 500);
    return () => clearInterval(timer);
  }, [exam]);
  return (
    <>
      <Clock />
      <span id="clock">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
      </span>
    </>
  );
}
export function Exam({ run }: { run?: string }) {
  const navigate = useNavigate();
  const review = run !== undefined;
  const [session] = useState(() => (review ? db.runs[Number(run)] : db.exam));
  const [pos, setPos] = useState(review ? 0 : (session?.pos ?? 0)),
    [picks, setPicks] = useState(session?.picks ?? {});
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!session) navigate(base + "/latihan", { replace: true });
    else ref.current?.scrollIntoView();
  }, [pos, session, navigate]);
  if (!session) return null;
  const exam = session;
  const q = byId[exam.ids[pos]],
    count = Object.keys(picks).length,
    hits = (exam.score ?? 0) / 5;
  function move(j: number) {
    if (!review) {
      exam.pos = j;
      persist();
    }
    setPos(j);
  }
  function confirmFinish() {
    if (
      confirm(
        "Akhiri simulasi? " +
          (exam.ids.length - count) +
          " soal belum dijawab.",
      )
    )
      finish(exam, navigate);
  }
  function choose(n: number) {
    if (Date.now() >= exam.end) return finish(exam, navigate);
    exam.picks = { ...picks, [q.id]: n };
    setPicks(exam.picks);
    persist();
  }
  const list = exam.ids.map((id, j) => ({
    q: byId[id],
    order: exam.orders[j],
    number: course.code === "tiu" ? byId[id].ref : undefined,
  }));
  return (
    <div ref={ref} className="examLayout session">
      <QuizLayout
        {...{ list, picks, move, choose, review, pos }}
        bar={
          <>
            <h2>
              {review ? (
                "Skor " + exam.score + " / " + course.max
              ) : (
                <Timer exam={exam} />
              )}
            </h2>
            <small>
              {review
                ? course.code === "tkp"
                  ? scoreSummary(exam.score ?? 0) +
                    " · " +
                    (exam.ids.length - count) +
                    " kosong"
                  : `${hits} benar · ${count - hits} salah · ${exam.ids.length - count} kosong`
                : `${count} dari ${exam.ids.length} dijawab`}
            </small>
          </>
        }
        footer={
          review ? (
            <Link className="action" to={base + "/latihan"}>
              Kembali ke latihan
            </Link>
          ) : (
            <button id="finish" onClick={confirmFinish}>
              Akhiri simulasi
            </button>
          )
        }
      >
        <div className="pager">
          <button id="prev" disabled={!pos} onClick={() => move(pos - 1)}>
            Sebelumnya
          </button>
          <button
            id="forward"
            className="primary"
            onClick={() =>
              pos < exam.ids.length - 1
                ? move(pos + 1)
                : review
                  ? navigate(base + "/latihan")
                  : confirmFinish()
            }
          >
            {pos === exam.ids.length - 1
              ? review
                ? "Tutup"
                : "Selesai"
              : "Berikutnya"}
          </button>
        </div>
      </QuizLayout>
    </div>
  );
}
