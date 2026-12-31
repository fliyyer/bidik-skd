import type { QuestionData, Topic } from "../../types/domain";
import { Link } from "react-router-dom";
import parse from "html-react-parser";
import { lessons, shortcuts } from "./fundamentals";
import { patterns, walkthrough } from "./patterns";

function DataKey() {
  return (
    <section className="dataKey">
      <h3>Cara membaca pilihan kecukupan data</h3>
      <p>
        Gunakan informasi awal saat menguji (1). Sisihkan (1) saat menguji (2).
        Jika keduanya gagal sendiri, baru uji gabungannya.
      </p>
      <dl>
        {[
          ["A", "Hanya (1) cukup"],
          ["B", "Hanya (2) cukup"],
          ["C", "Cukup jika digabung"],
          ["D", "Masing-masing cukup"],
          ["E", "Digabung pun belum cukup"],
        ].map(([key, label]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
      <p>
        Ikuti urutan pilihan pada soal yang kamu hadapi. Jawaban “tidak” yang
        pasti juga berarti cukup.
      </p>
    </section>
  );
}
function CaseStudy({
  q,
  expanded,
  selected,
}: {
  q: QuestionData;
  expanded: boolean;
  selected: boolean;
}) {
  const diagram = walkthrough(q);
  const choices = "ABCDE";
  return (
    <section
      className="concept"
      data-example={q.ref}
      data-selected={selected || undefined}
    >
      <h3>{q.title}</h3>
      <div className="fastRule">{q.tip}</div>
      <div className="sourcePrompt">
        <p>{parse(q.text)}</p>
      </div>
      <ol
        className={"studyChoices " + (q.topic >= 7 ? "figuralChoices" : "")}
        type="A"
      >
        {q.options.map(([choice], i) => (
          <li key={i}>
            <b>{choices[i]}</b>
            {parse(choice)}
          </li>
        ))}
      </ol>
      <details open={expanded}>
        <summary>Lihat pembahasan</summary>
        <div className="reasoning grid grid-cols-1 gap-[0.65em]">
          <strong>Jawaban {choices[q.key]}</strong>
          <p>{parse(q.options[q.key][1])}</p>
          {diagram && <div>{parse(diagram)}</div>}
        </div>
        <p className="limit">
          <b>Mengapa opsi {choices[(q.key + 1) % 5]} gugur?</b>{" "}
          {parse(q.options[(q.key + 1) % 5][1])}
        </p>
      </details>
      <Link to={"/tiu/pola/coba-" + q.ref}>Kerjakan soal ini →</Link>
    </section>
  );
}
export function Fundamental({
  topic: t,
  index,
  example,
}: {
  topic: Topic;
  index: number;
  example?: number;
}) {
  const lessonId = t.id as keyof typeof lessons;
  const { title, intro, map, check } = lessons[lessonId];
  const cases = patterns.filter((q) => q.topic === index);
  return (
    <div
      className="sheet foundation @container"
      style={{ "--ink": t.color, "--wash": t.light }}
    >
      <div className="eyeline">Materi & trik cepat · {t.title}</div>
      <h2>{title}</h2>
      <p>{intro}</p>
      <div className="conceptMap grid grid-cols-1 @[661px]:grid-cols-3 gap-3 my-[1.35em]">
        {map.map(([label, value, desc]) => (
          <div className="rounded-[14px] p-[1em]" key={label}>
            <b>{label}</b>
            <strong>{value}</strong>
            <p>{desc}</p>
          </div>
        ))}
      </div>
      {["cerita", "perbandingan"].includes(t.id) && <DataKey />}
      <h3>Cheat sheet · Kenali pola soal</h3>
      <div className="quickExamples">
        {shortcuts[lessonId].map(([name, rule, question, answer]) => (
          <details key={name}>
            <summary>
              {name}
              <strong>{rule}</strong>
            </summary>
            <p>{question}</p>
            <p>
              <b>Cara cepat</b> · {answer}
            </p>
          </details>
        ))}
      </div>
      <h3>Bedah contoh</h3>
      {cases.map((item, i) => (
        <CaseStudy
          key={item.ref}
          q={item}
          selected={item.ref === example}
          expanded={example ? item.ref === example : i === 0}
        />
      ))}
      <Link className="trainTopic" to={"/tiu/latihan/" + t.id}>
        Latihan semua pola {t.title} →
      </Link>
      <section className="transfer">
        <h3>Kalau syaratnya berubah?</h3>
        <p>{check[0]}</p>
        <details>
          <summary>Cek penalaranmu</summary>
          <p>{check[1]}</p>
        </details>
      </section>
      <details className="recap">
        <summary>Ulangi konsep dasar · {t.title}</summary>
        <p>{t.lead}</p>
        {t.points?.map(([name, text]) => (
          <p key={name}>
            <b>{name}</b> · {text}
          </p>
        ))}
      </details>
    </div>
  );
}
