import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Brain,
  Clock,
  Landmark,
  ListChecks,
  Users,
} from "lucide-react";
import { tests } from "../lib/score";
import { getCatalog, PackageCatalog } from "../features/tryout/PackageCatalog";
import { packages } from "../features/tryout/packages";

const materials = [
  [
    "twk",
    "Tes Wawasan Kebangsaan",
    "Pancasila, konstitusi, sejarah, dan bahasa Indonesia.",
    Landmark,
  ],
  [
    "tiu",
    "Tes Intelegensia Umum",
    "Penalaran verbal, numerik, analitis, dan figural.",
    Brain,
  ],
  [
    "tkp",
    "Tes Karakteristik Pribadi",
    "Strategi memilih respons bernilai 5 poin.",
    Users,
  ],
] as const;

const available = packages.filter((pack) => pack.questions !== undefined);
const format = available[0];
const sections = tests.map(([name], index) => ({
  name,
  count: format.questions.filter((question) => question.section === index)
    .length,
}));

export function HomePage({ uid, guide }: { uid?: string; guide: () => void }) {
  const items = getCatalog(uid);
  const resume = items.find((item) => item.status === "Berlangsung");
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-intro">
          <p className="home-kicker">Persiapan SKD CPNS</p>
          <h1 id="home-title">
            Lebih siap <span>menghadapi SKD.</span>
          </h1>
          <p className="home-lede">
            Latih TWK, TIU, dan TKP sesuai kebutuhanmu. Coba simulasi ujian,
            lalu pelajari pembahasannya di Riwayat.
          </p>
          <div className="home-actions">
            <Link
              className="home-cta"
              to={resume ? "/tryout/" + resume.pack.number : "/beranda/paket"}
            >
              {resume
                ? "Lanjutkan Paket " + resume.pack.number
                : "Pilih paket tryout"}
              {resume ? (
                <ArrowRight aria-hidden="true" />
              ) : (
                <ArrowDown aria-hidden="true" />
              )}
            </Link>
            <Link className="home-secondary" to="/beranda/materi">
              Jelajahi materi <ArrowDown aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="home-format">
          <h2 className="sr-only">Format simulasi</h2>
          <div className="home-format-stats">
            <p>
              <ListChecks aria-hidden="true" />
              <strong>{format.questions.length}</strong> soal
            </p>
            <p>
              <Clock aria-hidden="true" />
              <strong>{format.duration / 60000}</strong> menit
            </p>
          </div>
          <dl className="home-format-parts">
            {sections.map(({ name, count }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{count} soal</dd>
              </div>
            ))}
          </dl>
          <button
            className="home-guide"
            type="button"
            onClick={guide}
            aria-haspopup="dialog"
          >
            <BookOpen aria-hidden="true" /> Panduan SKD{" "}
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      <PackageCatalog items={items} guest={!uid} />
      <section className="home-materials" aria-labelledby="beranda/materi">
        <div className="home-section-heading">
          <h2 id="beranda/materi" tabIndex={-1}>
            Materi &amp; latihan
          </h2>
          <p>Pilih tes yang ingin kamu dalami.</p>
        </div>
        <div className="home-material-grid">
          {materials.map(([id, title, description, Icon]) => (
            <Link className="home-material" key={id} to={"/" + id}>
              <span className={"material-icon material-" + id}>
                <Icon aria-hidden="true" />
              </span>
              <div>
                <h3>
                  {id.toUpperCase()} <span>{title}</span>
                </h3>
                <p>{description}</p>
              </div>
              <ArrowRight className="material-arrow" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
