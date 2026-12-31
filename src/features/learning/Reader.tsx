import type { ReaderProps } from "../../types/domain";
import { Link, useNavigate } from "react-router-dom";
import { Fragment, useState, useLayoutEffect, useRef, useReducer } from "react";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Lightbulb,
  ListChecks,
  Check,
  Bookmark,
  NotebookPen,
  Highlighter,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { topics, course, base, lessons, stages } from "./course";
import { state as db, record, persist } from "./learning";
import { Lesson, slugs } from "./Lesson";
const icons = [BookOpen, Lightbulb, ListChecks];
function link(i: number, s = 0) {
  return base + "/" + topics[i].id + (s ? "/" + slugs[s] : "");
}
const num = (n: number) => String(n).padStart(2, "0");
export function Reader({ index: i, stage, focus, setFocus }: ReaderProps) {
  const navigate = useNavigate();
  const tiu = course.code === "tiu";
  const s = Math.max(0, slugs.indexOf(stage ?? "")),
    key = i + "-" + s,
    t = topics[i];
  const answers = db.answers;
  const [marking, setMarking] = useState(false),
    [note, setNote] = useState(false);
  const chapter = useRef<HTMLDivElement>(null),
    noteField = useRef<HTMLTextAreaElement>(null),
    scroll = useRef(false);
  const [, refresh] = useReducer((n) => n + 1, 0);
  const update = () => {
    persist();
    refresh();
  };
  useLayoutEffect(() => {
    db.last = { i, s };
    persist();
  }, [i, s]);
  useLayoutEffect(() => {
    if (note) noteField.current?.focus();
  }, [note]);
  useLayoutEffect(() => {
    if (focus) chapter.current?.scrollIntoView();
  }, [focus]);
  const targets = () =>
    Array.from(
      chapter.current?.querySelectorAll<HTMLElement>(".sheet p,.sheet h3") ??
        [],
    );
  useLayoutEffect(() => {
    targets().forEach((el, n) => {
      el.tabIndex = marking ? 0 : -1;
      el.classList.toggle("highlighted", !!db.marks[key]?.includes(n));
    });
    if (scroll.current) {
      scroll.current = false;
      const reset = answers[t.id] === undefined;
      chapter.current
        ?.querySelector(reset ? ".answers" : tiu ? ".explanation" : ".feedback")
        ?.scrollIntoView({ block: "start" });
      if (reset)
        chapter.current
          ?.querySelector<HTMLButtonElement>(".option button")
          ?.focus({ preventScroll: true });
    }
  });
  function mark(event: React.MouseEvent | React.KeyboardEvent) {
    if (!(event.target instanceof HTMLElement)) return;
    if (!marking) return;
    const element = event.target.closest<HTMLElement>("p,h3");
    if (!element) return;
    const n = targets().indexOf(element);
    if (n < 0) return;
    const list = db.marks[key] || [];
    db.marks[key] = list.includes(n)
      ? list.filter((j) => j !== n)
      : [...list, n];
    update();
  }
  function save(n?: number) {
    if (n === undefined) {
      delete answers[t.id];
    } else {
      answers[t.id] = n;
      record(t.id, n);
    }
    scroll.current = true;
    update();
  }
  const groups = Object.fromEntries(
    course.sections.map(([name, idx]) => [idx[0], name]),
  );
  const answered = topics.filter((x) => Number.isInteger(answers[x.id]));
  const correct = answered.filter((x) => answers[x.id] === lessons[x.id].key);
  const mastered = topics.filter((_, j) => db.statuses[j] === "done").length;
  const progress = tiu ? (
    <>
      {mastered} dari {topics.length} materi dipahami
      <progress value={mastered} max={topics.length} />
    </>
  ) : (
    <>
      {answered.length} dari {topics.length} soal dijawab · {correct.length}{" "}
      benar
      <progress value={answered.length} max={topics.length} />
    </>
  );
  return (
    <div className={"library " + (marking ? "marking" : "")}>
      <div className="toc">
        <h2>Materi {course.name}</h2>
        <div className="progress">{progress}</div>
        {topics.map((x, j) => {
          const pass = tiu ? db.statuses[j] === "done" : correct.includes(x),
            done = tiu ? !!db.statuses[j] : answered.includes(x);
          return (
            <Fragment key={x.id}>
              {groups[j] && <h3>{groups[j]}</h3>}
              <Link to={link(j, s)} aria-current={i === j ? "page" : undefined}>
                {!tiu && <span>{num(j + 1)}</span>}
                {x.title}
                <em
                  aria-label={
                    done
                      ? pass
                        ? tiu
                          ? "Sudah paham"
                          : "Benar"
                        : "Ulangi"
                      : undefined
                  }
                >
                  {done && (pass ? <Check /> : "↻")}
                </em>
              </Link>
            </Fragment>
          );
        })}
      </div>
      <div className="reader min-w-0">
        <select
          aria-label="Pilih materi"
          value={link(i, s)}
          onChange={(e) => navigate(e.target.value)}
        >
          {topics.map((x, j) => (
            <option key={x.id} value={link(j, s)}>
              {!tiu && num(j + 1) + " · "}
              {x.title}
            </option>
          ))}
        </select>
        <div className="landscape">
          <div>
            {tiu
              ? "TIU · " +
                course.sections.find(([, ids]) => ids.includes(i))?.[0]
              : "CHEAT SHEET TWK / " +
                num(i + 1) +
                " DARI " +
                num(topics.length)}
          </div>
          <h1>{t.title}</h1>
          <p>
            {course.count} soal {course.name} · Ambang umum {course.min} poin ·{" "}
            {course.min / 5} benar
          </p>
        </div>
        <div className="mobileProgress progress">{progress}</div>
        <div
          ref={chapter}
          className="chapter"
          style={{ "--reading-size": db.size + "px" }}
          onClick={mark}
          onKeyDown={(e) => {
            if (e.key === "Enter") mark(e);
          }}
        >
          <div className="stagebar">
            {stages.map((name, k) => {
              if (tiu && k === 1) return null;
              const Icon = icons[k];
              return (
                <Link
                  key={name}
                  to={tiu && k === 2 ? base + "/latihan/" + t.id : link(i, k)}
                  aria-current={s === k ? "page" : undefined}
                >
                  <Icon />
                  {name}
                </Link>
              );
            })}
          </div>
          <div className="readingTools flex flex-wrap">
            <button
              id="saveMark"
              aria-label="Bookmark materi"
              aria-pressed={!!db.flags[key]}
              onClick={() => {
                db.flags[key] = !db.flags[key];
                update();
              }}
            >
              <Bookmark />
              <span>Bookmark</span>
            </button>
            <button
              id="noteButton"
              className={db.notes[key] ? "hasNote" : ""}
              aria-pressed={note}
              onClick={() => setNote(!note)}
            >
              <NotebookPen />
              Catatan
            </button>
            <button
              id="highlight"
              aria-pressed={marking}
              onClick={() => setMarking(!marking)}
            >
              <Highlighter />
              Sorot
            </button>
            <button
              id="smaller"
              aria-label="Perkecil teks"
              disabled={db.size <= 14}
              onClick={() => {
                db.size -= 2;
                update();
              }}
            >
              A−
            </button>
            <button
              id="larger"
              aria-label="Perbesar teks"
              disabled={db.size >= 26}
              onClick={() => {
                db.size += 2;
                update();
              }}
            >
              A+
            </button>
            <button
              id="focus"
              aria-pressed={focus}
              onClick={() => setFocus(!focus)}
            >
              {focus ? (
                <>
                  <Minimize2 />
                  Keluar fokus
                </>
              ) : (
                <>
                  <Maximize2 />
                  Fokus
                </>
              )}
            </button>
          </div>
          <div hidden={!note} id="notepad">
            <label>
              Catatan pribadi
              <textarea
                ref={noteField}
                rows={4}
                placeholder="Tulis hal yang ingin kamu ingat…"
                value={db.notes[key] || ""}
                onChange={(e) => {
                  db.notes[key] = e.target.value;
                  update();
                }}
              />
            </label>
            <small>Otomatis tersimpan di browser ini.</small>
          </div>
          <p hidden={!marking} id="hint">
            Pilih paragraf untuk memberi sorotan kuning. Pilih lagi untuk
            menghapusnya. Tekan Sorot untuk selesai.
          </p>
          <Lesson
            example={Number(stage?.replace("contoh-", ""))}
            topic={t}
            index={i}
            s={s}
            pick={answers[t.id]}
            save={save}
          />
          <div className="mastery">
            <b>Pemahaman materi</b>
            {[
              ["review", "Perlu diulang"],
              ["done", "Sudah paham"],
            ].map(([status, name]) => (
              <button
                key={status}
                data-status={status}
                aria-pressed={db.statuses[i] === status}
                onClick={() => {
                  db.statuses[i] = db.statuses[i] === status ? "" : status;
                  update();
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="pager">
            {!!(s || i) && (
              <Link
                to={s ? link(i, tiu ? 0 : s - 1) : link(i - 1, tiu ? 0 : 2)}
              >
                <ChevronLeft />
                Sebelumnya
              </Link>
            )}
            <Link
              to={
                s < 2 && !tiu ? link(i, s + 1) : link((i + 1) % topics.length)
              }
            >
              {s < 2 && !tiu
                ? stages[s + 1]
                : i === topics.length - 1
                  ? "Ke awal"
                  : "Materi berikutnya"}
              <ChevronRight />
            </Link>
          </div>
        </div>
        <div className="foot">
          Kisi-Kisi SKD CPNS 2026, hlm. {course.page} · Kiat dan soal latihan
          disusun oleh BidikSKD.
        </div>
      </div>
    </div>
  );
}
