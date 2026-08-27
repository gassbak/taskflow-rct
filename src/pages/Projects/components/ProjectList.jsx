import EmptyState from "../../../components/ui/EmptyState";
import ProjectCard from "./ProjectCard";

function ProjectList({
  projects,
  onEdit,
  onDelete,
  onArchive,
}) {
  if (!projects.length) {
    return (
      <EmptyState
        title="Aucun projet"
        description="Aucun projet ne correspond aux critères actuels."
      />
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard
          key={project._id || project.id}
          project={project}
          onEdit={onEdit}
          onDelete={onDelete}
          onArchive={onArchive}
        />
      ))}
    </div>
  );
}

export default ProjectList;