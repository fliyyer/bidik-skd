import {
  Flag,
  ClipboardCheck,
  ShieldCheck,
  Star,
  ScrollText,
  Landmark,
  UsersRound,
  BookOpenCheck,
  Languages,
  Brain,
  Lightbulb,
  ListChecks,
  Plus,
  Layers,
  ChartNoAxesCombined,
  BookOpen,
  History,
  MonitorCheck,
  BriefcaseBusiness,
  Network,
  HandHeart,
} from "lucide-react";
import { topics } from "./course";
import type { Topic } from "../../types/domain";
const icons: Record<string, typeof Flag> = {
  Flag,
  ClipboardCheck,
  ShieldCheck,
  Star,
  ScrollText,
  Landmark,
  UsersRound,
  BookOpenCheck,
  Languages,
  Brain,
  Lightbulb,
  ListChecks,
  Plus,
  Layers,
  ChartNoAxesCombined,
  BookOpen,
  History,
  MonitorCheck,
  BriefcaseBusiness,
  Network,
  HandHeart,
};
export function TopicIcon({ topic }: { topic: Topic }) {
  const Icon = icons[topic.icon];
  return (
    <span
      className="topicIcon grid place-items-center"
      style={{ "--tint": topic.light, "--shade": topic.color }}
    >
      <Icon />
    </span>
  );
}
export function TopicOptions() {
  return (
    <>
      <option value="">Semua materi</option>
      {topics.map((t, i) => (
        <option key={t.id} value={i}>
          {t.title}
        </option>
      ))}
    </>
  );
}
export const dateLabel = (d: string) =>
  new Date(d + "T12:00").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
