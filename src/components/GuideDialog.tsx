import type { RefObject } from "react";
import { X } from "lucide-react";
import { tests, groups, special } from "../lib/score";
export function GuideDialog({
  dialog,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
}) {
  return (
    <dialog ref={dialog} aria-labelledby="skd-guide-title">
      <button
        id="close"
        aria-label="Tutup"
        onClick={() => dialog.current?.close()}
      >
        <X />
      </button>
      <h2 id="skd-guide-title">Panduan SKD CPNS 2026</h2>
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
        Memenuhi ambang batas belum menjamin lanjut ke SKB. Peringkat dan jumlah
        kebutuhan juga menentukan.
      </p>
      <a
        href="https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=23"
        target="_blank"
        rel="noopener"
      >
        Baca KepmenPANRB No. 674 Tahun 2026 ↗
      </a>
    </dialog>
  );
}
