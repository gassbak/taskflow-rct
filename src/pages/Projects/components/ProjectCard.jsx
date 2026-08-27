import {
  Calendar,
  MoreVertical,
  Users,
} from "lucide-react";

import Badge from "../../../components/ui/Badge";
import ProgressBar from "../../../components/ui/ProgressBar";

function ProjectCard({
  project,
  onEdit,
  onDelete,
  onArchive,
}) {
  const progress = project.progress || 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-slate-900">
            {project.name}
          </h3>

          {project.description && (
            <p className="mt-1 line-clamp-2 text-sm text-slate-500">
              {project.description}
            </p>
          )}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Status */}
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge
          variant={
            project.status === "completed"
              ? "green"
              : project.status === "archived"
              ? "default"
              : "blue"
          }
        >
          {project.status === "completed"
            ? "Terminé"
            : project.status === "archived"
            ? "Archivé"
            : "Actif"}
        </Badge>
      </div>

      {/* Progress */}
      <div className="mt-5">
        <ProgressBar
          value={progress}
          label="Progression"
        />
      </div>

      {/* Informations */}
      <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-500">
        {project.membersCount !== undefined && (
          <div className="flex items-center gap-1.5">
            <Users size={15} />
            <span>
              {project.membersCount} membre
              {project.membersCount > 1 ? "s" : ""}
            </span>
          </div>
        )}

        {project.dueDate && (
          <div className="flex items-center gap-1.5">
            <Calendar size={15} />
            <span>{project.dueDate}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => onEdit(project)}
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          Modifier
        </button>

        <span className="text-slate-300">•</span>

        <button
          type="button"
          onClick={() => onArchive(project)}
          className="text-sm font-medium text-slate-600 hover:text-slate-800"
        >
          Archiver
        </button>

        <span className="text-slate-300">•</span>

        <button
          type="button"
          onClick={() => onDelete(project)}
          className="text-sm font-medium text-red-600 hover:text-red-700"
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;