import { Link } from "react-router-dom";
import { Trophy, Layers, ChartNoAxesCombined } from "lucide-react";
import type { Attempt } from "../../types/domain";

export const total = (attempt: Attempt) =>
  attempt.scores.reduce((sum, n) => sum + n, 0);
export function dateLabel(item: Attempt) {
  return new Date(item.completedAt ?? item.date + "T12:00:00").toLocaleString(
    "id-ID",
    { dateStyle: "medium", timeStyle: item.completedAt ? "short" : undefined },
  );
}
export function HistoryOverview({
  entries,
  selected,
}: {
  entries: Attempt[];
  selected: Attempt;
}) {
  const sum = entries.reduce((n, item) => n + total(item), 0);
  const best = entries.reduce((n, item) => Math.max(n, total(item)), 0);
  const recent = entries.slice(0, 8).reverse();
  return (
    <section className="history-overview" aria-label="Ringkasan semua paket">
      <dl className="history-stats">
        <div>
          <dt>
            <Layers />
            Pengerjaan
          </dt>
          <dd>{entries.length}</dd>
        </div>
        <div>
          <dt>
            <Trophy />
            Tertinggi
          </dt>
          <dd>{best}</dd>
        </div>
        <div>
          <dt>
            <ChartNoAxesCombined />
            Rata-rata
          </dt>
          <dd>{Math.round(sum / entries.length)}</dd>
        </div>
      </dl>
      {recent.length > 1 && (
        <div className="history-chart">
          <h2>Tren nilai</h2>
          <p>{recent.length} pengerjaan terakhir, dari kiri ke kanan</p>
          <div>
            {recent.map((item) => (
              <Link
                key={item.id}
                to={"/riwayat/" + item.id}
                aria-current={item.id === selected.id ? "page" : undefined}
                title={item.name + " · " + dateLabel(item)}
                aria-label={
                  item.name +
                  ", " +
                  dateLabel(item) +
                  ", " +
                  total(item) +
                  " poin"
                }
              >
                {total(item)}
                <span
                  style={{ height: Math.max(3, (total(item) * 46) / 550) }}
                />
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
