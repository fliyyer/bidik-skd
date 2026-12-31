import type { Topic } from "../../types/domain";
import { lessons, course, stages } from "./course";

import { Question } from "../../components/Quiz";
import { Fundamental } from "../tiu/Fundamental";
import { RotateCcw } from "lucide-react";
import parse from "html-react-parser";
export const slugs = ["dasar", "strategi", "soal"];
export const letters = "ABCDE";
export function Lesson({
  topic: t,
  index: i,
  s,
  print = false,
  pick,
  save,
  example,
}: {
  topic: Topic;
  index: number;
  s: number;
  print?: boolean;
  pick?: number;
  save?: (n?: number) => void;
  example?: number;
}) {
  const l = lessons[t.id],
    tiu = "text" in l;
  if (tiu && s !== 2)
    return <Fundamental index={i} topic={t} example={example} />;
  if (tiu)
    return (
      <Question
        q={l}
        review={Number.isInteger(pick)}
        pick={pick}
        onPick={save}
        lesson
      >
        <div className="feedback">
          {Number.isInteger(pick) && (
            <button onClick={() => save?.()}>
              <RotateCcw />
              Coba lagi
            </button>
          )}
        </div>
      </Question>
    );
  const title = [t.cue, l.focus, "Pilih jawaban paling tepat"][s];
  const intro = [
    t.lead,
    "Gunakan tiga langkah ini untuk membandingkan opsi yang tampak sama kuat.",
    l.case,
  ][s];
  const points = s === 1 ? l.steps : t.points;
  const acronym = ["SATU", "CEK", "", "", "", "", "RUKUN", "BUKTI", ""][i];
  const done = Number.isInteger(pick) || print;
  return (
    <div className="sheet" style={{ "--ink": t.color, "--wash": t.light }}>
      <div className="eyeline">
        {course.name}　/　{String(i + 1).padStart(2, "0")}　·　{t.title}　/　
        {stages[s]}
      </div>
      <h2>{title}</h2>
      <p>{parse(intro ?? "")}</p>
      {s === 2 ? (
        <>
          <h3>{l.ask}</h3>
          {!print && (
            <div className="feedback" aria-live="polite">
              {done && pick != null && (
                <>
                  <strong>
                    {pick === l.key
                      ? "Tepat! Jawaban " + letters[pick]
                      : "Kamu memilih " +
                        letters[pick] +
                        ". Jawaban tepat " +
                        letters[l.key] +
                        "."}
                  </strong>
                  <button onClick={() => save?.()}>
                    <RotateCcw />
                    Coba lagi
                  </button>
                </>
              )}
            </div>
          )}
          <div className="answers">
            {l.options.map(([choice, reason], n) => (
              <div
                key={n}
                className={
                  "option " +
                  (done && n === l.key
                    ? "correct"
                    : pick === n
                      ? "incorrect"
                      : "")
                }
              >
                <button
                  data-choice={n}
                  disabled={done}
                  onClick={() => save?.(n)}
                >
                  <b>{letters[n]}</b>
                  <span>{parse(choice)}</span>
                </button>
                <p hidden={!done}>
                  <strong>{n === l.key ? "Jawaban tepat" : "Eliminasi"}</strong>{" "}
                  · {parse(reason)}
                </p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="steps">
            {points?.map(([name, text], n) => (
              <div key={n}>
                <b>{s === 0 && acronym ? acronym[n] : n + 1}</b>
                <div>
                  <h3>{name.replace(/^(?:\d  |[A-Z] · )/, "")}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
          {s === 0 ? (
            <div className="example">
              <h3>Contoh penerapan</h3>
              <p>{t.question}</p>
              <div className="compare">
                <div>
                  <b>Pengecoh</b>
                  <p>{t.wrong}</p>
                </div>
                <div>
                  <b>Jawaban tepat</b>
                  <p>{t.right}</p>
                </div>
              </div>
              <p>{t.why}</p>
            </div>
          ) : (
            <div className="example">
              <h3>Bedakan dua situasi</h3>
              <div className="compare">
                {[0, 2].map((j) => (
                  <div key={j}>
                    <b>{l.contrast?.[j]}</b>
                    <p>{l.contrast?.[j + 1]}</p>
                  </div>
                ))}
              </div>
              <p>
                <strong>Waspadai jebakan ini.</strong> {l.trap}
              </p>
            </div>
          )}
        </>
      )}
      {print && (
        <div className="credit">
          BidikSKD　·　Catatan belajar TWK 2026　·　Latihan mandiri
        </div>
      )}
    </div>
  );
}
