import { Link, useNavigate } from "react-router-dom";
import { useLayoutEffect, useState, useRef } from "react";
import {
  House,
  BookOpen,
  Layers,
  ListChecks,
  History,
  Bookmark,
  ChartNoAxesCombined,
  Sun,
  Moon,
} from "lucide-react";
import { topics, course, base, bank } from "../features/learning/course";
import { state as db, persist } from "../features/learning/learning";
import { Reader } from "../features/learning/Reader";

import {
  Dashboard,
  Catalogue,
  Collection,
  Progress,
} from "../features/learning/Dashboard";
import {
  Practice,
  PracticeHome,
  Exam,
  Flashcards,
} from "../features/practice/Practice";
import { twk41 } from "../features/twk/twk41";
import { patterns } from "../features/tiu/patterns";
import { Patterns } from "../features/practice/Patterns";
import { TkpGuide } from "../features/tkp/TkpGuide";
import type { Attempt, ReaderProps } from "../types/domain";
const tkpMenu = [
  ["", House, "Beranda"],
  ["materi", BookOpen, "Materi & Cheat Sheet"],
  ["latihan", ListChecks, "Latihan"],
  ["salah", History, "Tinjau kembali"],
  ["progres", ChartNoAxesCombined, "Progres"],
] as const;
const menu = [
  ["", House, "Beranda"],
  ["materi", BookOpen, "Materi"],

  ["kartu", Layers, "Flashcard"],
  ["latihan", ListChecks, "Latihan"],
  ["salah", History, "Buku Kesalahan"],
  ["koleksi", Bookmark, "Koleksi"],
  ["progres", ChartNoAxesCombined, "Progres"],
] as const;
function Page({
  id,
  stage,
  index,
  focus,
  setFocus,
  entries,
}: ReaderProps & { id: string; entries: Attempt[] }) {
  const navigate = useNavigate();
  if (course.code === "tkp") {
    if (id === "materi" || index >= 0)
      return <TkpGuide stage={index >= 0 ? id : stage} />;
    if (id === "latihan") {
      const topic = topics.findIndex((t) => t.id === stage);
      if (stage === "lengkap" || topic >= 0)
        return (
          <Practice
            pattern
            items={topic < 0 ? bank : bank.filter((q) => q.topic === topic)}
            exit={() => navigate("/tkp")}
          />
        );
    }
  }
  if (index >= 0)
    return (
      <Reader index={index} stage={stage} focus={focus} setFocus={setFocus} />
    );
  switch (id) {
    case "materi":
      return <Catalogue />;
    case "kartu":
      return <Flashcards />;
    case "progres":
      return <Progress entries={entries} />;
    case "koleksi":
      return <Collection />;
    case "latihan": {
      if (course.code === "twk" && stage === "part-41")
        return (
          <Practice
            pattern
            items={twk41}
            exit={() => navigate("/twk/latihan")}
          />
        );
      const topic = topics.findIndex((t) => t.id === stage);
      if (topic >= 0)
        return (
          <Practice
            pattern={course.code === "tiu"}
            items={(course.code === "tiu" ? patterns : bank).filter(
              (q) => q.topic === topic,
            )}
            exit={() => navigate(base + "/" + stage)}
          />
        );
      return <PracticeHome />;
    }
    case "salah":
      return <PracticeHome errors={id === "salah"} />;
    case "ujian":
    case "hasil":
      return <Exam run={id === "hasil" ? stage || "0" : undefined} />;
    case "pola":
      if (course.code === "tiu") return <Patterns group={stage} />;
      break;
  }
  return <Dashboard />;
}
export function AcademyPage({
  path: [id = "", stage],
  entries,
}: {
  path: string[];
  entries: Attempt[];
}) {
  const [dark, setDark] = useState(db.dark),
    [focus, setFocus] = useState(false);
  const active = useRef<HTMLAnchorElement>(null);
  const index = topics.findIndex((t) => t.id === id);
  const current =
    index >= 0
      ? "materi"
      : ["ujian", "hasil", "pola"].includes(id)
        ? "latihan"
        : id;
  useLayoutEffect(() => {
    document.body.classList.toggle("night", dark);
    return () => document.body.classList.remove("night");
  }, [dark]);
  useLayoutEffect(() => {
    active.current?.scrollIntoView({ inline: "nearest", block: "nearest" });
    if (index < 0) setFocus(false);
  }, [id, stage, index]);
  useLayoutEffect(() => {
    if (!focus) return;
    document.body.classList.add("focusMode");
    function exit(e: Event) {
      if (
        (e instanceof KeyboardEvent && e.key === "Escape") ||
        (e.type === "fullscreenchange" && !document.fullscreenElement)
      )
        setFocus(false);
    }
    document.addEventListener("keydown", exit);
    document.addEventListener("fullscreenchange", exit);
    document.documentElement.requestFullscreen?.().catch(() => {});
    return () => {
      document.body.classList.remove("focusMode");
      document.removeEventListener("keydown", exit);
      document.removeEventListener("fullscreenchange", exit);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [focus]);
  const label = dark ? "Mode terang" : "Mode gelap";
  return (
    <>
      <div className="subbar flex items-center" data-course={course.code}>
        <div className="links flex overflow-x-auto">
          {(course.code === "tkp" ? tkpMenu : menu).map(([url, Icon, name]) => (
            <Link
              key={url}
              ref={current === url ? active : null}
              to={base + (url ? "/" + url : "")}
              aria-current={current === url ? "page" : undefined}
            >
              <Icon />
              {name}
            </Link>
          ))}
        </div>
        <button
          id="theme"
          title={label}
          aria-label={label}
          onClick={() => {
            db.dark = !dark;
            setDark(!dark);
            persist();
          }}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
      </div>
      <div id="canvas">
        <Page
          key={JSON.stringify([id, stage])}
          {...{ id, stage, index, focus, setFocus, entries }}
        />
      </div>
    </>
  );
}
