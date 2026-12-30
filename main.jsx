import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import {
  ArrowRight,
  History,
  BookOpen,
  ChartPie,
  Info,
  X,
  Landmark,
  Brain,
  Users,
  House,
  Clock,
  ListChecks,
  LockKeyhole,
} from "lucide-react";
import "./tailwind.css";

import "@fontsource-variable/plus-jakarta-sans";
import { activate, state as db, finishExam } from "./learning";
import { patterns } from "./tryout";
import { topics } from "./course";
import { Academy } from "./academy";
import { tests, groups, evaluate } from "./score";
import { archiveTryOut, read } from "./history";
import { TryOut } from "./TryOut";
import { getPackage, packages, readPackageSession } from "./tryout-packages";
import "./home.css";

const special =
  "Ambang batas mengikuti nilai terendah pelamar olahragawan berprestasi.";
const links = [
  ["beranda", "Beranda", House],
  ["riwayat", "Riwayat", History],
  ["twk", "TWK", Landmark],
  ["tiu", "TIU", Brain],
  ["tkp", "TKP", Users],
];
function Results({ scores, type, guide }) {
  const { total, rows, status } = evaluate(scores, type);
  const tone =
    scores.includes(null) || type === "3"
      ? ""
      : rows.some((r) => r.diff < 0)
        ? "low"
        : "ok";
  return (
    <aside>
      <h2>
        <ChartPie />
        Indikator kelulusan
      </h2>
      <div id="results" aria-live="polite">
        <div className="gauge w-[242px] max-w-full mt-[22px] mb-0 mx-auto relative">
          <svg stroke="#e7edf7" viewBox="0 0 240 132" aria-hidden="true">
            <g stroke="#a5b5ce" strokeWidth="1.6">
              {Array.from({ length: 51 }, (_, i) => (
                <path
                  key={i}
                  d={`M10 120h${i % 5 ? 5 : 9}`}
                  transform={`rotate(${i * 3.6} 120 120)`}
                />
              ))}
            </g>
            <path
              id="arc"
              fill="none"
              strokeWidth="16"
              strokeLinecap="round"
              pathLength="550"
              d="M31 120a89 89 0 0 1 178 0"
            />
            <use
              href="#arc"
              stroke="#2457e8"
              strokeDasharray={total + " 550"}
            />
          </svg>
          <div>
            Total nilai<strong>{total}</strong>dari 550
          </div>
        </div>
        <div className={"status " + tone}>{status}</div>
        <div className="limits">
          <h3>Ambang batas</h3>
          {type === "3" ? (
            <p>{special}</p>
          ) : (
            rows.map(({ name, max, min, value, diff }, i) => (
              <div key={name} className={"meter t" + i}>
                <div>
                  <b>{name}</b>{" "}
                  <span>{min ? "Min. " + min : "Tanpa batas riêng"}</span>
                  <strong
                    className={diff == null ? "" : diff < 0 ? "low" : "ok"}
                  >
                    {diff == null
                      ? ""
                      : diff < 0
                        ? "Kurang " + -diff
                        : "Terpenuhi"}
                  </strong>{" "}
                  {value ?? "–"} / {max}
                </div>
                <div className="track mt-[9px] bg-(color:--bg) rounded-[5px] relative h-[8px]">
                  <div style={{ width: (100 * value) / max + "%" }} />
                  {!!min && <i style={{ left: (100 * min) / max + "%" }} />}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <button id="source" onClick={guide}>
        <Info />
        KepmenPANRB No. 674 Tahun 2026
      </button>
    </aside>
  );
}
const materials = [
  [
    "twk",
    "Wawasan Kebangsaan",
    "Pancasila, konstitusi, sejarah, dan bahasa Indonesia.",
    Landmark,
  ],
  [
    "tiu",
    "Intelegensia Umum",
    "Penalaran verbal, numerik, analitis, dan figural.",
    Brain,
  ],
  [
    "tkp",
    "Karakteristik Pribadi",
    "Strategi memilih respons bernilai 5 poin.",
    Users,
  ],
];

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-intro">
          <p className="home-kicker">Persiapan SKD CPNS</p>
          <h1>
            Latihan SKD dengan
            <br />
            simulasi ujian.
          </h1>
          <p>
            Kerjakan tryout TWK, TIU, dan TKP, lalu tinjau pembahasan dan
            hasilmu di Riwayat.
          </p>
        </div>
      </section>
      <section className="home-packages" aria-labelledby="home-packages-title">
        <h2 id="home-packages-title">Paket TryOut</h2>
        <div className="home-package-grid">
          {packages.map((pack) => {
            const { number, questions, duration } = pack;
            const href = questions ? "#tryout/" + number : null;
            const session = questions ? readPackageSession(pack) : null;
            const ongoing =
              session && !session.completed && session.end > Date.now();
            const answered = ongoing ? Object.keys(session.answers).length : 0;
            const total = questions?.length;
            const counts =
              questions &&
              tests.map(
                (_, section) =>
                  questions.filter((q) => q.section === section).length,
              );
            return (
              <article
                className={`home-package ${href ? "home-package-ready" : "home-package-soon"}`}
                key={number}
              >
                <div className="home-package-top">
                  <span className="home-package-icon">
                    {href ? (
                      <ListChecks aria-hidden="true" />
                    ) : (
                      <LockKeyhole aria-hidden="true" />
                    )}
                  </span>
                  <span className="home-package-status">
                    {href
                      ? ongoing
                        ? "Sedang dikerjakan"
                        : "Tersedia"
                      : "Soon"}
                  </span>
                </div>
                <h3>Paket TO {number}</h3>
                {href ? (
                  <>
                    <div className="home-package-details">
                      <span>
                        <ListChecks /> {total} soal
                      </span>
                      <span>
                        <Clock /> {duration / 60000} menit
                      </span>
                    </div>
                    <dl className="home-breakdown">
                      {counts.map((count, i) => (
                        <div key={tests[i][0]}>
                          <dt>{tests[i][0]}</dt>
                          <dd>{count}</dd>
                        </div>
                      ))}
                    </dl>
                    {ongoing && (
                      <div className="home-progress">
                        <label htmlFor={"home-progress-" + number}>
                          {answered} dari {total} soal tersimpan
                        </label>
                        <progress
                          id={"home-progress-" + number}
                          max={total}
                          value={answered}
                        />
                      </div>
                    )}
                    <a href={href} className="home-cta">
                      {ongoing
                        ? "Lanjutkan TryOut"
                        : "Buka Paket TryOut " + number}{" "}
                      <ArrowRight />
                    </a>
                  </>
                ) : (
                  <p>Paket ini belum tersedia.</p>
                )}
              </article>
            );
          })}
        </div>
      </section>
      <section className="home-materials">
        <h2>Materi & latihan</h2>
        <div className="home-material-grid">
          {materials.map(([id, title, description, Icon]) => (
            <a className="home-material" key={id} href={"#" + id}>
              <span className={"material-icon material-" + id}>
                <Icon />
              </span>
              <div>
                <h3>
                  {id.toUpperCase()} <span>{title}</span>
                </h3>
                <p>{description}</p>
              </div>
              <ArrowRight className="material-arrow" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function Records({ guide, selectedId, entries, unavailable }) {
  const selected =
    entries.find((entry) => String(entry.id) === selectedId) ?? entries[0];
  const [type, setType] = useState(selected?.type ?? "0");
  return (
    <div className="history-page">
      <section className="history-heading">
        <h1>Riwayat TryOut</h1>
        <p>Bandingkan hasil pengerjaan dan lihat ambang batas tiap tes.</p>
      </section>
      {unavailable && (
        <p role="alert">Riwayat tidak dapat dibaca dari penyimpanan browser.</p>
      )}
      {!selected && !unavailable && (
        <section className="history-empty">
          <History />
          <h2>Belum ada hasil TryOut</h2>
          <p>
            Setelah tryout selesai, hasil dan indikatornya akan muncul di sini.
          </p>
          <a className="home-cta" href="#tryout/1">
            Buka Paket TryOut 1 <ArrowRight />
          </a>
        </section>
      )}
      {selected && (
        <div className="history-layout">
          <section className="history-list">
            <h2>Pengerjaan</h2>
            {entries.map((item) => {
              const date = item.completedAt ?? item.date + "T12:00:00";
              const active = selected.id === item.id;
              return (
                <a
                  key={item.id}
                  href={"#riwayat/" + item.id}
                  aria-current={active ? "page" : undefined}
                  className="history-attempt"
                >
                  <span>
                    <strong>{item.name}</strong>
                    <small>
                      {new Date(date).toLocaleString(
                        "id-ID",
                        item.completedAt
                          ? { dateStyle: "medium", timeStyle: "short" }
                          : { dateStyle: "medium" },
                      )}
                    </small>
                  </span>
                  <b>
                    {item.scores.reduce((sum, value) => sum + value, 0)} / 550
                  </b>
                </a>
              );
            })}
          </section>
          <section className="history-detail" aria-label="Rincian hasil">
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
              {selected.answers && (
                <a
                  className="home-cta"
                  href={
                    "#tryout/" +
                    (selected.packageNumber ?? 1) +
                    "/" +
                    selected.id
                  }
                >
                  Pembahasan <ArrowRight />
                </a>
              )}
            </div>
            <Results scores={selected.scores} type={type} guide={guide} />
          </section>
        </div>
      )}
    </div>
  );
}

function App({ code, study, path, entries, unavailable, pack }) {
  const dialog = useRef(null);
  const guide = () => dialog.current.showModal();
  const history = code === "riwayat";
  const tryout = code === "tryout";
  const attempt =
    tryout && path[1]
      ? entries.find((entry) => entry.id === path[1] && entry.answers)
      : null;
  return (
    <>
      <header>
        <div className="wrap">
          <a className="brand" href="#beranda">
            <img src="/bidik.svg" alt="" />
            Bidik<b>SKD</b>
          </a>
          <nav>
            {links.map(([id, label, Icon]) => (
              <a
                key={id}
                className={
                  code === id || (tryout && id === "beranda") ? "active" : ""
                }
                href={"#" + id}
              >
                <Icon />
                {label}
              </a>
            ))}
          </nav>
          <button id="guide" onClick={guide}>
            <BookOpen />
            Panduan SKD
          </button>
        </div>
      </header>
      <main className="wrap">
        {code === "beranda" && <Home />}
        <section hidden={!study && !tryout} id="study">
          {study && <Academy key={code} path={path} />}
          {tryout && (
            <TryOut
              key={attempt?.id ?? pack.number}
              pack={pack}
              attempt={attempt}
            />
          )}
        </section>
        {history && (
          <Records
            key={path[0] ?? "latest"}
            selectedId={path[0]}
            {...{ guide, entries, unavailable }}
          />
        )}
      </main>
      <dialog ref={dialog}>
        <button
          id="close"
          aria-label="Tutup"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <h2>Panduan SKD CPNS 2026</h2>
        <p>
          TWK dan TIU bernilai 5 poin untuk jawaban benar. Setiap pilihan TKP
          bernilai 1–5 poin. Soal kosong bernilai 0. Nilai tryout tersimpan
          otomatis di riwayat setelah sesi selesai.
        </p>
        <h3>Ambang batas per jenis kebutuhan</h3>
        <div id="rules">
          {groups.map(([name, mins]) => (
            <p key={name}>
              <strong>{name}</strong>
              <br />
              {mins.length
                ? mins
                    .map((min, i) =>
                      min ? (tests[i]?.[0] || "Total") + " ≥ " + min : "",
                    )
                    .filter(Boolean)
                    .join(" dan ")
                : special}
            </p>
          ))}
        </div>
        <p>
          Memenuhi ambang batas belum menjamin lanjut ke SKB. Peringkat dan
          jumlah kebutuhan juga menentukan.
        </p>
        <a
          href="https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=23"
          target="_blank"
          rel="noopener"
        >
          Baca KepmenPANRB No. 674 Tahun 2026 ↗
        </a>
      </dialog>
    </>
  );
}

const app = createRoot(document.querySelector("#app"));
function route(event) {
  const [requested, ...path] = location.hash.slice(1).split("/");
  const code =
    requested === "evaluasi" && path[0] === "paket-1"
      ? "riwayat"
      : links.some(([id]) => id === requested) || requested === "tryout"
        ? requested
        : "beranda";
  if (requested === "evaluasi") history.replaceState(null, "", "#" + code);
  const pack = code === "tryout" ? getPackage(path[0] || 1) : null;
  if (code === "tryout" && !pack) {
    location.replace("#beranda");
    return;
  }
  let entries = [];
  let unavailable = false;
  if (code === "riwayat" || code === "tryout") {
    try {
      for (const item of packages) {
        if (item.questions) archiveTryOut(item, readPackageSession(item));
      }
      entries = read().sort(
        (a, b) =>
          (b.completedAt ?? Date.parse(b.date)) -
          (a.completedAt ?? Date.parse(a.date)),
      );
    } catch {
      unavailable = true;
    }
  }
  if (
    code === "tryout" &&
    path[1] &&
    !entries.some(
      (entry) =>
        entry.id === path[1] &&
        entry.answers &&
        (entry.packageNumber ?? 1) === pack.number,
    )
  ) {
    location.replace("#riwayat");
    return;
  }
  const study = ["twk", "tiu", "tkp"].includes(code);
  if (study) {
    activate(code);
    if (code === "tkp" && path[0] === "latihan" && path[1] === "part-41") {
      path[1] = "lengkap";
      history.replaceState(null, "", "#tkp/latihan/lengkap");
    }
    // Keep bookmarks from the old two-page TIU reader usable.
    if (code === "tiu" && (path[0] === "trik" || path[1] === "strategi")) {
      const old =
        path[0] === "trik"
          ? patterns.find((q) => q.ref === Number(path[1]))
          : null;
      const target = old
        ? [topics[old.topic].id, "contoh-" + old.ref]
        : [path[0] === "trik" ? "materi" : path[0]];
      path.splice(0, path.length, ...target);
      history.replaceState(null, "", "#tiu/" + path.join("/"));
    }
    if (db.exam && Date.now() >= db.exam.end) {
      finishExam();
      if (path[0] === "ujian") {
        location.replace("#" + code + "/hasil/0");
        return;
      }
    }
  }
  document.body.classList.toggle("tiu", code === "tiu");
  document.body.classList.toggle("studying", study || code === "tryout");
  flushSync(() =>
    app.render(<App {...{ code, study, path, entries, unavailable, pack }} />),
  );
  document.title =
    "BidikSKD • " +
    (study
      ? "Belajar " + code.toUpperCase()
      : code === "riwayat"
        ? "Riwayat"
        : code === "tryout"
          ? "Paket TryOut " + pack.number
          : "Persiapan SKD CPNS");
  const example = document.querySelector(".concept[data-selected]");
  if (example) {
    example.scrollIntoView({ block: "start" });
    return;
  }
  const chapter = document.querySelector(".chapter");
  if (
    study &&
    event?.oldURL &&
    new URL(event.oldURL).hash.startsWith("#" + code + "/") &&
    chapter &&
    innerWidth <= 1020
  )
    chapter.scrollIntoView();
  else window.scrollTo(0, 0);
}
window.onhashchange = route;
route();
