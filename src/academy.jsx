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
import { topics, course, base, bank } from "./course";
import { state as db, persist } from "./learning";
import { Reader } from "./study";

import { Home, Catalogue, Collection, Progress } from "./dashboard";
import { Practice, PracticeHome, Exam, Flashcards } from "./practice";
import { twk41 } from "./twk41";
import { patterns } from "./tryout";
import { Patterns } from "./pattern-page";
import { TkpGuide } from "./TkpGuide";
const tkpMenu = [
  ["", House, "Beranda"],
  ["materi", BookOpen, "Materi & Cheat Sheet"],
  ["latihan", ListChecks, "Latihan"],
  ["salah", History, "Tinjau kembali"],
  ["progres", ChartNoAxesCombined, "Progres"],
];
const menu = [
  ["", House, "Beranda"],
  ["materi", BookOpen, "Materi"],

  ["kartu", Layers, "Flashcard"],
  ["latihan", ListChecks, "Latihan"],
  ["salah", History, "Buku Kesalahan"],
  ["koleksi", Bookmark, "Koleksi"],
  ["progres", ChartNoAxesCombined, "Progres"],
];
function Page({ id, stage, index, focus, setFocus, entries }) {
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
            exit={() => (location.hash = "#tkp")}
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
            exit={() => (location.hash = "#twk/latihan")}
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
            exit={() => (location.hash = base + "/" + stage)}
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
  return <Home />;
}
export function Academy({ path: [id = "", stage], entries }) {
  const [dark, setDark] = useState(db.dark),
    [focus, setFocus] = useState(false);
  const active = useRef(null);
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
    function exit(e) {
      if (
        e.key === "Escape" ||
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
            <a
              key={url}
              ref={current === url ? active : null}
              href={base + (url ? "/" + url : "")}
              aria-current={current === url ? "page" : undefined}
            >
              <Icon />
              {name}
            </a>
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
