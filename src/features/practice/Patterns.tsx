import { Link, useNavigate } from "react-router-dom";
import { useState, useLayoutEffect, useRef } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { patterns, patternGroups, focusRefs } from "../tiu/patterns";
import { Practice } from "./Practice";
import { state } from "../learning/learning";
export function Patterns({ group = "semua" }) {
  const navigate = useNavigate();
  const direct = patterns.find((q) => group === "coba-" + q.ref);
  const [items, setItems] = useState(
    direct ? [direct] : group === "paket" ? patterns : null,
  );
  const y = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (!items && y.current != null) window.scrollTo(0, y.current);
  }, [items]);
  function start(list: typeof patterns) {
    y.current = window.scrollY;
    setItems(list);
  }
  function exit() {
    if (group === "paket") navigate("/tiu/pola");
    else if (direct) navigate("/tiu/pola/" + direct.ref);
    else setItems(null);
  }
  if (items) return <Practice items={items} exit={exit} pattern />;
  const selected = patternGroups.find(([, ids]) => ids.includes(Number(group)));
  const refs = group === "fokus" ? focusRefs : selected?.[1];
  const list = patterns.filter((q) => !refs || refs.includes(q.ref));
  const filters: string[][] = [
    ["Semua", "semua"],
    ["Prioritas", "fokus"],
    ...patternGroups.map(([name, ids]) => [name, String(ids[0])]),
  ];
  return (
    <>
      <div className="heading">
        <h1>Pola tryout TIU</h1>
        <Link to="/tiu/latihan">
          Bank soal <ArrowRight />
        </Link>
      </div>
      <div className="labHero">
        <div>
          <h2>
            {group === "fokus"
              ? "Ulangi 9 pola prioritas"
              : selected?.[0] || "Paket lengkap · 35 soal TIU"}
          </h2>
          <p>
            {group === "fokus"
              ? "Ulangi penalaran verbal, perhitungan, susunan, dan pola gambar."
              : selected
                ? "Baca cara cepat atau langsung uji pemahamanmu."
                : "Latihan berurutan dengan soal dan ilustrasi baru. Pembahasan tersedia setelah kamu menjawab."}
          </p>
        </div>
        <button className="primary" id="drill" onClick={() => start(list)}>
          Latih {list.length} soal <ArrowRight />
        </button>
      </div>
      <div className="labFilters flex flex-wrap">
        {filters.map(([name, id]) => (
          <Link
            key={id}
            to={"/tiu/pola/" + id}
            aria-current={
              group === id || id === String(selected?.[1][0])
                ? "page"
                : undefined
            }
          >
            {name}
          </Link>
        ))}
      </div>
      {patternGroups.map(([name, ids]) => {
        const subset = list.filter((q) => ids.includes(q.ref));
        if (!subset.length) return null;
        return (
          <section key={name} className="panel patternGroup">
            <h2>{name}</h2>
            {name === "Kecukupan data" && (
              <div className="decision">
                <strong>
                  Uji (1) sendiri → uji (2) sendiri → baru gabungkan
                </strong>
                <p>
                  Jika hanya satu yang cukup, pilih pernyataan itu. Jika
                  keduanya cukup sendiri, pilih “masing-masing”. Jika keduanya
                  belum cukup sendiri, cek apakah gabungannya memberi jawaban
                  pasti. Untuk pertanyaan ya atau tidak, hasil “tidak” yang
                  pasti juga cukup.
                </p>
                <small>Baca makna opsi sebelum memilih huruf.</small>
              </div>
            )}
            {subset.map((q) => (
              <div key={q.id} className="labRow">
                <div>
                  <span>Pola</span>
                  <b>
                    {q.title}
                    {state.mistakes[q.id] ? " · Ulangi" : ""}
                  </b>
                  <button data-lab={q.ref} onClick={() => start([q])}>
                    Coba soal <ChevronRight />
                  </button>
                </div>
                <p>{q.tip}</p>
              </div>
            ))}
          </section>
        );
      })}
    </>
  );
}
