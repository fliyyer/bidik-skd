import { ChevronLeft, ChevronRight } from "lucide-react";
export function Pagination({
  page,
  count,
  onChange,
}: {
  page: number;
  count: number;
  onChange: (page: number) => void;
}) {
  if (count <= 1) return null;
  return (
    <div className="list-pager">
      <button
        disabled={!page}
        aria-label="Halaman sebelumnya"
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft />
      </button>
      <span aria-live="polite">
        {page + 1} / {count}
      </span>
      <button
        disabled={page >= count - 1}
        aria-label="Halaman berikutnya"
        onClick={() => onChange(page + 1)}
      >
        <ChevronRight />
      </button>
    </div>
  );
}
