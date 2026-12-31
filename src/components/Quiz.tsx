import type { QuizQuestion, QuizItem, Answers } from "../types/domain";
import { Link } from "react-router-dom";
import { useState, useRef, useLayoutEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  LayoutGrid,
  Check,
  X,
} from "lucide-react";
import parse from "html-react-parser";
import { topics, base, course } from "../features/learning/course";
import { tests, pointsFor } from "../lib/score";
import { practiceMaterial } from "../features/tryout/material";
import { walkthrough } from "../features/tiu/patterns";

const letters = "ABCDE";
export function Question({
  q,
  order = [0, 1, 2, 3, 4],
  pick,
  review,
  onPick,
  number,
  tools,
  points,
  lesson = false,
  children,
}: {
  q: QuizQuestion;
  order?: number[];
  pick?: number | null;
  review?: boolean;
  onPick?: (n: number) => void;
  number?: number;
  tools?: React.ReactNode;
  points?: boolean;
  lesson?: boolean;
  children?: React.ReactNode;
}) {
  const [visible, show] = useState(true);
  const correct = pick === q.key,
    answer = letters[order.indexOf(q.key)];
  const combined = q.section != null;
  const topic = q.topic == null ? null : topics[q.topic];
  const link =
    topic &&
    base +
      "/" +
      topic.id +
      (course.code === "tiu"
        ? q.ref && q.ref < 100
          ? "/contoh-" + q.ref
          : ""
        : "/strategi");
  return (
    <div className="quizPaper">
      <div className="panel quizCard">
        <div className="quizTop">
          <div className="quiz-heading">
            {q.weights && !combined && number && (
              <span>Soal Nomor {number}</span>
            )}
            <b>
              {number && (!q.weights || combined)
                ? "Soal Nomor " + number + " (PG)"
                : q.weights
                  ? q.title
                  : topic?.title}
            </b>
            {number && (
              <span className="quiz-material">
                {"material" in q
                  ? q.material
                  : practiceMaterial(course.code, q.topic, q.ref)}
              </span>
            )}
          </div>
          <div className="quizTools">
            {tools}
            {review && (
              <button
                className="explainToggle"
                aria-expanded={visible}
                onClick={() => show(!visible)}
              >
                {visible ? "Tutup pembahasan" : "Lihat pembahasan"}
              </button>
            )}
          </div>
        </div>
        <div className="sheet question" data-ref={q.ref || 0}>
          <h3>{parse(q.text)}</h3>
          <div className="answers">
            {order.map((n, j) => (
              <div
                key={n}
                className={
                  "option " +
                  (review
                    ? n === q.key
                      ? "correct"
                      : n === pick
                        ? "incorrect"
                        : ""
                    : n === pick
                      ? "chosen"
                      : "")
                }
              >
                <button
                  data-choice={lesson ? n : undefined}
                  data-answer={n}
                  aria-pressed={n === pick}
                  disabled={review}
                  onClick={() => onPick?.(n)}
                >
                  <b>{letters[j]}</b>
                  <span>{parse(q.options[n][0])}</span>
                  {review && q.weights && (
                    <small className="ml-auto shrink-0 font-bold">
                      {q.weights![n]}/5
                    </small>
                  )}
                  {review && !q.weights && n === q.key && (
                    <Check aria-label="Jawaban benar" />
                  )}
                  {review && !q.weights && n === pick && !correct && (
                    <X aria-label="Pilihan salah" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      {review && visible && (
        <section className="panel explanation" aria-live="polite">
          <h3>Pembahasan{number ? " Nomor " + number : ""}</h3>
          <div className="verdict">
            <div>
              Jawaban kamu{" "}
              <b>{pick == null ? "Kosong" : letters[order.indexOf(pick)]}</b>{" "}
              <strong className={correct ? "right" : "wrong"}>
                {q.weights
                  ? pointsFor(q, pick) + " poin"
                  : pick == null
                    ? "Dilewati"
                    : correct
                      ? "Benar"
                      : "Salah"}
                {points && !q.weights && (correct ? " · +10 XP" : " · +2 XP")}
              </strong>
            </div>
            <b>
              {q.weights ? "Pilihan 5 poin" : "Kunci jawaban"} {answer}
            </b>
          </div>
          {combined ? (
            <p>{parse(q.explanation ?? "")}</p>
          ) : q.weights ? (
            <>
              <h4>{topic?.title}</h4>
              <div className="questionTip">
                <strong>Cara cepat</strong>
                <p>{q.tip}</p>
              </div>
              <h4>Perbandingan pilihan</h4>
              {order
                .slice()
                .sort((a, b) => q.weights![b] - q.weights![a])
                .map((n) => (
                  <p data-weight={q.weights![n]} key={n}>
                    <b className="text-(color:--blue)">
                      {letters[order.indexOf(n)]} · {q.weights![n]} poin
                      {n === pick ? " · Pilihanmu" : ""}
                    </b>
                    <br />
                    {q.options[n][1]}
                  </p>
                ))}
              {topic && (
                <Link
                  className="action"
                  to={"/tkp/materi/" + topic.id}
                  target="_blank"
                  rel="noopener"
                >
                  Trik 5 poin · {topic?.title} ↗
                </Link>
              )}
            </>
          ) : (
            <>
              <h4>Pembahasan soal</h4>
              <p>{parse(q.options[q.key][1])}</p>
              {parse(walkthrough(q) || "")}
              {q.tip && (
                <div className="questionTip">
                  <strong>Cara cepat</strong>
                  <p>{q.tip}</p>
                </div>
              )}
              <details>
                <summary>Kenapa pilihan lain kurang tepat?</summary>
                {order.map(
                  (n, j) =>
                    n !== q.key && (
                      <p key={n}>
                        <b>{letters[j]}.</b> {parse(q.options[n][1])}
                      </p>
                    ),
                )}
              </details>
              {topic && link && (
                <Link className="action" to={link}>
                  Pelajari {topic?.title} →
                </Link>
              )}
            </>
          )}
        </section>
      )}
      {children}
    </div>
  );
}

export function QuizLayout({
  list,
  pos,
  move,
  picks,
  review,
  practice = false,
  choose,
  bar,
  footer,
  children,
  selection,
}: {
  list: QuizItem[];
  pos: number;
  move: (n: number) => void;
  picks: Answers;
  review?: boolean;
  practice?: boolean;
  choose: (n: number) => void;
  bar: React.ReactNode;
  footer: React.ReactNode;
  children?: React.ReactNode;
  selection?: number | null;
}) {
  const [open, setOpen] = useState(false),
    [flags, setFlags] = useState<Record<string, boolean>>({});
  const { q, order } = list[pos];
  const flag = flags[q.id];
  const combined = q.section != null;
  const showCases = !combined && !!q.weights;
  const map = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!showCases && !combined) return;
    const container = map.current;
    if (!container) return;
    const current = container.querySelector<HTMLElement>(
      '[aria-current="step"]',
    );
    if (current && container.clientHeight) {
      container.scrollTop =
        current.offsetTop - (container.clientHeight - current.offsetHeight) / 2;
    }
  }, [q, open, showCases, combined]);
  function go(j: number) {
    setOpen(false);
    move(j);
  }
  const done = practice ? picks[q.id] != null : review;
  return (
    <div className="quizLayout">
      <div className="quizSidebar">
        <div className="panel typeBox">
          <b>Tipe Soal</b>
          <span>{tests[q.section ?? course.index][1]}</span>
          {showCases && q.topic != null && <b>{topics[q.topic].title}</b>}
          {bar}
        </div>
        <div className="panel quizMap">
          <b>{showCases ? "Daftar kasus" : "Daftar Soal"}</b>
          <button
            className="openMap"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <LayoutGrid />
            {open ? "Tutup daftar" : "Pilih soal"}
          </button>
          <div
            ref={map}
            className={
              "answerMap " +
              (showCases ? "caseMap " : "") +
              (open ? "expanded" : "")
            }
          >
            {list.map(({ q: item, order: opts, number }, j) => {
              const n = picks[item.id],
                letter = n == null ? "" : letters[opts.indexOf(n)],
                status =
                  n == null
                    ? ""
                    : review || practice
                      ? n === item.key
                        ? "good"
                        : "bad"
                      : "filled";
              return (
                <button
                  key={item.id}
                  data-no={j}
                  onClick={() => go(j)}
                  aria-label={`${showCases ? item.title : "Soal " + (number ?? j + 1)}, ${letter || "belum dijawab"}${item.weights && (practice || review) && n != null ? ", " + item.weights[n] + " poin" : status === "good" ? ", benar" : status === "bad" ? ", salah" : ""}${flags[item.id] ? ", ditandai" : ""}`}
                  aria-current={pos === j ? "step" : undefined}
                  className={status}
                >
                  {showCases ? (
                    <>
                      <span>{item.title}</span>
                      {letter && (
                        <small>
                          {letter}
                          {(review || practice) &&
                            n != null &&
                            item.weights &&
                            " · " + item.weights[n] + " pt"}
                        </small>
                      )}
                    </>
                  ) : (
                    <>
                      {number ?? j + 1}
                      <sup>{letter}</sup>
                      {(status === "good" || status === "bad") && (
                        <span className="statusMark" aria-hidden="true">
                          {status === "good" ? "✓" : "×"}
                        </span>
                      )}
                    </>
                  )}
                  {flags[item.id] && <Flag />}
                </button>
              );
            })}
          </div>
        </div>
        {footer}
      </div>
      <Question
        key={q.id}
        {...{ q, order }}
        pick={selection ?? picks[q.id]}
        review={done}
        points={practice}
        number={list[pos].number ?? pos + 1}
        onPick={choose}
        tools={
          <>
            <button
              aria-label="Soal sebelumnya"
              disabled={!pos}
              onClick={() => go(pos - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              aria-label="Soal berikutnya"
              disabled={pos === list.length - 1}
              onClick={() => go(pos + 1)}
            >
              <ChevronRight />
            </button>
            <button
              aria-label="Tandai soal"
              aria-pressed={!!flag}
              onClick={() => setFlags({ ...flags, [q.id]: !flag })}
            >
              <Flag />
            </button>
          </>
        }
      >
        {children}
      </Question>
    </div>
  );
}
