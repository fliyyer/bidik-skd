import type { Attempt, Topic } from "../../types/domain";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { topics, cards, bank, stages, course, base } from "./course";
import { state as db, day, streak, persist, priority, order } from "./learning";

import { due } from "../practice/Practice";
import { slugs } from "./Lesson";
const xp = () => Object.values(db.days).reduce((sum, x) => sum + x.xp, 0);
const mastered = () =>
  Object.values(db.statuses).filter((x) => x === "done").length;
const practiced = () => topics.filter((_, i) => db.stats[i]?.hits > 0).length;
const topicLink = (topic: Topic) =>
  course.code === "tkp" ? base + "/materi/" + topic.id : base + "/" + topic.id;
const badges = (): [LucideIcon, string, string, boolean][] => [
  [Star, "Langkah awal", "Raih XP pertama", xp() > 0],
  [
    Flame,
    "Konsisten",
    "Belajar 3 hari beruntun",
    streak() >= 3 ||
      Object.keys(db.days).some((d) =>
        [1, 2].every((n) => db.days[day(-n, new Date(d + "T12:00"))]),
      ),
  ],
  course.code === "tkp"
    ? [Brain, "Pilihan tepat", "Raih 5 poin di 3 kategori", practiced() >= 3]
    : [
        Brain,
        "Daya ingat",
        "Hafal 10 kartu",
        Object.values(db.cards).filter((x) => x.rank === 2).length >= 10,
      ],
  [Medal, "Siap uji", "Selesaikan satu simulasi", db.runs.length > 0],
  [
    GraduationCap,
    "Tuntas " + course.name,
    course.code === "tkp"
      ? "Raih 5 poin di semua kategori"
      : "Pahami " + topics.length + " materi",
    (course.code === "tkp" ? practiced() : mastered()) === topics.length,
  ],
];
import { useState } from "react";
import {
  Star,
  Flame,
  Brain,
  Medal,
  GraduationCap,
  Check,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Target,
  Pencil,
  Bookmark,
  Lightbulb,
  Layers,
  ListChecks,
  History,
} from "lucide-react";
import { TopicIcon, dateLabel } from "./TopicControls";
function Summary() {
  return (
    <div className="rewards">
      <span>
        <Flame /> {streak()} hari beruntun
      </span>
      <span>
        <Star /> {xp()} XP
      </span>
    </div>
  );
}
function Awards({ limit = 5 }) {
  return badges()
    .slice(0, limit)
    .map(([Icon, name, sub, on]) => (
      <div key={name} className={"award " + (on ? "won" : "")}>
        <Icon />
        <div>
          <b>{name}</b>
          <small>{sub}</small>
        </div>
        {on && <Check />}
      </div>
    ));
}
function List({
  indices,
  catalogue = false,
}: {
  indices: number[];
  catalogue?: boolean;
}) {
  return indices.map((i) => {
    const t = topics[i],
      r = db.stats[i];
    const why =
      db.statuses[i] === "review"
        ? "Ditandai perlu diulang"
        : !catalogue && priority(i) > 0
          ? "Perlu latihan lagi"
          : db.statuses[i] === "done"
            ? "Sudah dipahami"
            : catalogue
              ? db.last?.i === i
                ? "Terakhir dibuka"
                : t.cue
              : "Pelajari konsep dan strategi";
    if (course.code === "tkp") {
      return (
        <div key={t.id} className="tkp-topic-row">
          <Link className="topicRow" to={topicLink(t)}>
            <TopicIcon topic={t} />
            <span>
              {t.title}
              <small>
                {r
                  ? r.hits + "/" + r.count + " jawaban bernilai 5 poin"
                  : "Materi & trik 5 poin"}
              </small>
            </span>
            <ChevronRight />
          </Link>
          <Link
            className="action"
            to={base + "/latihan/" + t.id}
            aria-label={"Latih " + t.title}
          >
            Latihan
          </Link>
        </div>
      );
    }
    return (
      <Link key={i} className="topicRow" to={base + "/" + t.id}>
        <TopicIcon topic={t} />
        <span>
          {t.title}
          <small>{why}</small>
        </span>
        {!catalogue && (
          <span>{r ? r.hits + "/" + r.count + " benar" : ""}</span>
        )}
        <ChevronRight />
      </Link>
    );
  });
}
function Goal() {
  const [editing, edit] = useState(false);
  const count = db.days[day()]?.count || 0,
    percent = Math.min(100, (count / db.goal) * 100);
  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    db.goal = Number(new FormData(e.currentTarget).get("goal"));
    persist();
    edit(false);
  }
  return (
    <div className="panel goal">
      <div className="split">
        <h2>Target harian</h2>
        <button
          id="changeGoal"
          aria-label="Ubah target"
          onClick={() => edit(!editing)}
        >
          <Pencil />
        </button>
      </div>
      {editing ? (
        <form className="goalRow" onSubmit={save}>
          <label>
            Aktivitas per hari
            <input
              name="goal"
              type="number"
              min="1"
              max="100"
              required
              autoFocus
              defaultValue={db.goal}
            />
          </label>
          <button className="primary">Simpan</button>
        </form>
      ) : (
        <div className="goalRow">
          <div className="ring" style={{ "--amount": percent + "%" }}>
            <strong>{Math.round(percent)}%</strong>
          </div>
          <div>
            <strong>
              {count} / {db.goal} aktivitas
            </strong>
            <small>
              {count >= db.goal
                ? "Target hari ini tercapai!"
                : "Jawab soal atau ulas kartu untuk mencapai target."}
            </small>
          </div>
        </div>
      )}
      <h3>7 hari terakhir</h3>
      <div className="week grid grid-cols-7">
        {Array.from({ length: 7 }, (_, j) => {
          const d = day(j - 6);
          return (
            <div key={d}>
              {
                ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"][
                  new Date(d + "T12:00").getDay()
                ]
              }
              <b
                className={db.days[d] ? "played" : j === 6 ? "today" : ""}
                title={
                  dateLabel(d) + " · " + (db.days[d]?.count || 0) + " aktivitas"
                }
              >
                {db.days[d] ? <Check /> : Number(d.slice(-2))}
              </b>
            </div>
          );
        })}
      </div>
      <Link className="action" to={base + "/progres"}>
        Lihat perkembangan <ArrowRight />
      </Link>
    </div>
  );
}
export function Dashboard() {
  const last = db.last || { i: 0, s: 0 },
    errors = Object.keys(db.mistakes).length;
  const recommended = order()
    .filter((i) => priority(i) || db.statuses[i] !== "done")
    .slice(0, 3);
  const tiu = course.code === "tiu";
  const tkp = course.code === "tkp";
  const topic = topics[last.i] ?? topics[0];
  const shortcuts: [string, LucideIcon, string, string][] = [
    tiu || tkp
      ? [
          "materi",
          Lightbulb,
          "Materi & trik",
          tkp ? "Strategi meraih 5 poin" : "Konsep dan contoh soal",
        ]
      : [
          "kartu",
          Layers,
          "Flashcard",
          cards.filter((c) => due(c)).length + " kartu siap diulas",
        ],
    [
      "latihan",
      ListChecks,
      "Latihan soal",
      bank.length +
        (tkp ? " soal · " + topics.length + " kategori" : " soal · 3 tingkat"),
    ],
    [
      "salah",
      History,
      tkp ? "Tinjau kembali" : "Buku Kesalahan",
      errors ? errors + " soal untuk diulang" : "Belum ada kesalahan",
    ],
  ];
  return (
    <>
      <div className="heading">
        <h1>Ruang belajar {course.name}</h1>
        <Summary />
      </div>
      <div className="homeGrid grid">
        <div>
          <div className="welcome" data-course={course.code}>
            <div>
              {db.exam
                ? "SIMULASI BERLANGSUNG"
                : db.last
                  ? "TERAKHIR DIPELAJARI"
                  : "MATERI PERTAMA"}
            </div>
            <h2>{db.exam ? "Simulasi " + course.name : topic.title}</h2>
            <p>
              {db.exam
                ? Object.keys(db.exam.picks).length +
                  " dari " +
                  course.count +
                  " soal dijawab"
                : tkp
                  ? topic.tip
                  : tiu
                    ? stages[last.s]
                    : stages[last.s] +
                      "　·　Materi " +
                      (last.i + 1) +
                      " dari " +
                      topics.length}
            </p>
            <Link
              className="primary"
              to={
                db.exam
                  ? base + "/ujian"
                  : tkp
                    ? topicLink(topic)
                    : topicLink(topic) + "/" + slugs[last.s]
              }
            >
              {db.exam
                ? "Lanjutkan simulasi"
                : db.last
                  ? "Lanjutkan belajar"
                  : "Mulai belajar"}
              <ArrowRight />
            </Link>
          </div>
          {!tiu && !tkp && (
            <div className="labBanner">
              <div>
                <Target />
                <div>
                  <b>Latihan TWK · Part 41</b>
                  <small>
                    Kasus kebangsaan, konstitusi, sejarah, dan bahasa Indonesia
                  </small>
                </div>
              </div>
              <Link to="/twk/latihan/part-41">
                Mulai 30 soal <ArrowRight className="inline" />
              </Link>
            </div>
          )}
          {tiu && (
            <div className="labBanner">
              <div>
                <Target />
                <div>
                  <b>Pola tryout TIU</b>
                  <small>
                    Argumen, tabel, kecukupan data, susunan, dan figural
                  </small>
                </div>
              </div>
              <Link to="/tiu/pola/paket">Mulai 35 soal</Link>
              <Link to="/tiu/pola">
                Semua pola <ArrowRight />
              </Link>
            </div>
          )}
          {tkp && (
            <div className="labBanner">
              <div>
                <Target />
                <div>
                  <b>Latihan TKP</b>
                  <small>6 kategori dengan pembahasan bobot 1–5 poin</small>
                </div>
              </div>
              <Link to={base + "/latihan/lengkap"}>
                Mulai {bank.length} soal
              </Link>
              <Link to={base + (db.exam ? "/ujian" : "/latihan")}>
                {db.exam ? "Lanjutkan simulasi" : "Simulasi dengan timer"}{" "}
                <ArrowRight />
              </Link>
            </div>
          )}
          <div className="shortcuts">
            {shortcuts.map(([url, Icon, name, sub]) => (
              <Link key={url} to={base + "/" + url}>
                <span>
                  <Icon />
                </span>
                <b>{name}</b>
                <small>{sub}</small>
                <ArrowUpRight />
              </Link>
            ))}
          </div>
          <div className="panel">
            <div className="split">
              <h2>
                {recommended.some((i) => priority(i))
                  ? "Fokus berikutnya"
                  : tkp
                    ? "Belajar per kategori"
                    : "Materi untukmu"}
              </h2>
              <Link className="action" to={base + "/materi"}>
                Semua materi <ChevronRight />
              </Link>
            </div>
            <List
              indices={
                tkp ? order() : recommended.length ? recommended : [0, 1, 2]
              }
            />
          </div>
        </div>
        <div>
          <Goal />
          <div className="panel awards">
            <div className="split">
              <h2>Lencana</h2>
              <span>{badges().filter((b) => b[3]).length} / 5</span>
            </div>
            <Awards limit={3} />
            <Link className="action" to={base + "/progres"}>
              Semua lencana <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
export function Catalogue() {
  return (
    <>
      <div className="heading">
        <h1>Materi {course.name}</h1>
        <span>
          {mastered()} dari {topics.length} materi dipahami
        </span>
      </div>
      <div className="catalogue">
        {course.sections.map(([name, indices]) => (
          <div className="panel" key={name}>
            <h2>{name}</h2>
            <List indices={indices} catalogue />
          </div>
        ))}
      </div>
    </>
  );
}
export function Collection() {
  const items = topics
    .flatMap((t, i) =>
      slugs.map((slug, s) => ({ t, s, key: i + "-" + s, slug })),
    )
    .filter(
      ({ key }) => db.flags[key] || db.notes[key] || db.marks[key]?.length,
    );
  return (
    <>
      <div className="heading">
        <h1>Koleksi belajar</h1>
      </div>
      <div className="panel">
        <h2>Bookmark, catatan, dan sorotan</h2>
        {items.length ? (
          items.map(({ t, s, key, slug }) => (
            <Link
              key={key}
              className="topicRow"
              to={base + "/" + t.id + "/" + slug}
            >
              <TopicIcon topic={t} />
              <span>
                {t.title} · {stages[s]}
                <small>
                  {db.notes[key]}
                  {db.marks[key]?.length
                    ? " · " + db.marks[key].length + " sorotan"
                    : ""}
                </small>
              </span>
              <span>{db.flags[key] && <Bookmark />}</span>
              <ChevronRight />
            </Link>
          ))
        ) : (
          <>
            <p>
              Tandai materi, buat catatan, atau sorot teks di halaman materi
              untuk menyimpannya di sini.
            </p>
            <Link className="action" to={base + "/materi"}>
              Buka materi →
            </Link>
          </>
        )}
      </div>
    </>
  );
}
function Calendar() {
  const [month, setMonth] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });
  const [selected, select] = useState<string | null>(null),
    activity = selected ? db.days[selected] : undefined;
  const first = Object.keys(db.days).sort()[0] || day(),
    period = day(0, month).slice(0, 7);
  function move(offset: number) {
    setMonth(new Date(month.getFullYear(), month.getMonth() + offset, 1));
    select(null);
  }
  return (
    <div className="panel">
      <div className="split">
        <button
          id="earlier"
          aria-label="Bulan lalu"
          disabled={period <= first.slice(0, 7)}
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
        <h2 id="month">
          {month.toLocaleDateString("id-ID", {
            month: "long",
            year: "numeric",
          })}
        </h2>
        <button
          id="later"
          aria-label="Bulan berikutnya"
          disabled={period >= day().slice(0, 7)}
          onClick={() => move(1)}
        >
          <ArrowRight />
        </button>
      </div>
      <div id="calendar" className="grid grid-cols-7">
        {[..."SSRKJSM"].map((x, i) => (
          <span key={i}>{x}</span>
        ))}
        {Array.from(
          {
            length: new Date(
              month.getFullYear(),
              month.getMonth() + 1,
              0,
            ).getDate(),
          },
          (_, j) => {
            const d = day(j, month);
            return (
              <button
                key={d}
                data-date={d}
                disabled={d > day()}
                onClick={() => select(d)}
                style={{
                  gridColumn: !j ? ((month.getDay() + 6) % 7) + 1 : undefined,
                }}
                className={db.days[d] ? "played" : d === day() ? "today" : ""}
              >
                {j + 1}
              </button>
            );
          },
        )}
      </div>
      <small id="activity">
        {selected
          ? dateLabel(selected) +
            " · " +
            (activity?.count || 0) +
            " aktivitas · " +
            (activity?.xp || 0) +
            " XP"
          : "Pilih tanggal untuk melihat aktivitas."}
      </small>
    </div>
  );
}
export function Progress({ entries = [] }: { entries?: Attempt[] }) {
  const series = [
    ...entries.map((r) => ({
      name: r.name,
      date: r.date ?? day(0, new Date(r.completedAt)),
      value: r.scores[course.index],
    })),
    ...[...db.runs].reverse().map((r) => ({
      name: "Simulasi BidikSKD",
      date: r.date,
      value: r.score,
    })),
  ]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-12);
  const [index, select] = useState(series.length - 1),
    r =
      series[
        Math.min(index < 0 ? series.length - 1 : index, series.length - 1)
      ];
  return (
    <>
      <div className="heading">
        <h1>Perkembangan {course.name}</h1>
        <Summary />
      </div>
      <div className="homeGrid grid">
        <div>
          <div className="panel">
            <div className="split">
              <h2>Nilai {course.name}</h2>
              <Link className="action" to="/riwayat">
                Riwayat TryOut <History />
              </Link>
            </div>
            {r ? (
              <>
                <p>
                  Hingga 12 hasil terakhir · Garis putus-putus menunjukkan
                  ambang umum {course.min}.
                </p>
                <div
                  className="plot"
                  style={{ "--limit": (course.min / course.max) * 100 + "%" }}
                >
                  {series.map(({ value, name, date }, j) => (
                    <button
                      key={j}
                      data-point={j}
                      className={index === j ? "selected" : ""}
                      onClick={() => select(j)}
                      style={{ "--h": (value / course.max) * 100 + "%" }}
                      aria-label={name + " " + date + " nilai " + value}
                    >
                      <span>{value}</span>
                      <small>
                        {date.slice(8)}/{date.slice(5, 7)}
                      </small>
                    </button>
                  ))}
                </div>
                <p id="detail" aria-live="polite">
                  {dateLabel(r.date)} · {r.name} · {r.value}/{course.max}
                </p>
              </>
            ) : (
              <p>
                Selesaikan tryout atau simulasi untuk melihat grafik nilai{" "}
                {course.name}.
              </p>
            )}
          </div>
          <div className="panel sessions">
            <h2>Akurasi per materi</h2>
            <p>
              {course.code === "tkp"
                ? "Lihat jumlah jawaban bernilai 5 poin di setiap kategori. Jawaban berulang ikut dihitung."
                : "Urutan prioritas mempertimbangkan kesalahan, kartu yang belum hafal, dan materi yang kamu tandai. Jawaban berulang ikut dihitung."}
            </p>
            <List indices={order()} />
          </div>
        </div>
        <div>
          <Calendar />
          <div className="panel awards">
            <h2>
              Lencana ·{" "}
              {course.code === "tkp"
                ? practiced() +
                  "/" +
                  topics.length +
                  " kategori dengan jawaban 5 poin"
                : mastered() + "/" + topics.length + " materi dipahami"}
            </h2>
            <Awards />
            <p>
              {course.code === "tkp"
                ? "Jawaban 5 poin memberi 10 XP. Pilihan lainnya memberi 2 XP."
                : "Benar +10 XP, salah +2 XP, ulasan kartu terjadwal +3 XP."}{" "}
              Progres disimpan di browser ini.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
