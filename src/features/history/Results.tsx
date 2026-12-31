import { ChartPie, Info } from "lucide-react";
import { evaluate, special } from "../../lib/score";
export function Results({
  scores,
  type,
  guide,
}: {
  scores: (number | null)[];
  type: string;
  guide: () => void;
}) {
  const { total, rows, status } = evaluate(scores, type);
  const tone =
    scores.includes(null) || type === "3"
      ? ""
      : rows.some((r) => r.diff != null && r.diff < 0)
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
                  <div style={{ width: (100 * (value ?? 0)) / max + "%" }} />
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
