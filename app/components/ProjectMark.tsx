import { Activity, Layers3, ChartNoAxesCombined } from "lucide-react";
import { projects } from "../constants/projects";

const icons = {
  activity: Activity,
  layers: Layers3,
  chart: ChartNoAxesCombined,
};

export const ProjectMark = ({ project }: { project: (typeof projects)[number] }) => {
  const Icon = icons[project.icon];
  return (
    <span
      className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 sm:size-16"
      style={{ color: project.color }}
      aria-hidden="true"
    >
      <Icon className="size-8 sm:size-9" strokeWidth={2.8} />
    </span>
  );
};
