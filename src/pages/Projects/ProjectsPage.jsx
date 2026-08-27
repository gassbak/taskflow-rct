import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";

import PageHeader from "../../components/common/PageHeader";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";

import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";

import ProjectFilters from "./components/ProjectFilters";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";

// import { projectService } from "./projectService";

function ProjectsPage() {
  const [projects, setProjects] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState(null);

  const [isDeleteOpen, setIsDeleteOpen] =
    useState(false);

  const [projectToDelete, setProjectToDelete] =
    useState(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [isDeleting, setIsDeleting] =
    useState(false);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await projectService.getAll();

      /*
       * Selon la structure de ton backend,
       * response peut être :
       *
       * []
       *
       * ou :
       *
       * { data: [] }
       *
       * ou :
       *
       * { projects: [] }
       */

      const data =
        Array.isArray(response)
          ? response
          : response?.data ||
            response?.projects ||
            [];

      setProjects(data);
    } catch (err) {
      setError(
        err.message ||
          "Impossible de récupérer les projets."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        !status ||
        project.status === status;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [projects, search, status]);

  const handleCreate = () => {
    setSelectedProject(null);
    setIsFormOpen(true);
  };

  const handleEdit = (project) => {
    setSelectedProject(project);
    setIsFormOpen(true);
  };

  const handleSubmit = async (data) => {
    try {
      setIsSubmitting(true);

      if (selectedProject) {
        const id =
          selectedProject._id ||
          selectedProject.id;

        await projectService.update(
          id,
          data
        );
      } else {
        await projectService.create(data);
      }

      setIsFormOpen(false);
      setSelectedProject(null);

      await loadProjects();
    } catch (err) {
      setError(
        err.message ||
          "Impossible d'enregistrer le projet."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRequest = (project) => {
    setProjectToDelete(project);
    setIsDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (!projectToDelete) {
      return;
    }

    try {
      setIsDeleting(true);

      const id =
        projectToDelete._id ||
        projectToDelete.id;

      await projectService.delete(id);

      setIsDeleteOpen(false);
      setProjectToDelete(null);

      await loadProjects();
    } catch (err) {
      setError(
        err.message ||
          "Impossible de supprimer le projet."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const handleArchive = async (project) => {
    try {
      const id =
        project._id ||
        project.id;

      await projectService.archive(id);

      await loadProjects();
    } catch (err) {
      setError(
        err.message ||
          "Impossible d'archiver le projet."
      );
    }
  };

  const resetFilters = () => {
    setSearch("");
    setStatus("");
  };

  return (
    <div>
      <PageHeader
        title="Projets"
        description="Créez, gérez et suivez vos projets."
        action={
          <Button onClick={handleCreate}>
            <Plus size={18} className="mr-2" />
            Nouveau projet
          </Button>
        }
      />

      <div className="space-y-5">
        <ProjectFilters
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          onReset={resetFilters}
        />

        {loading ? (
          <LoadingState message="Chargement des projets..." />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={loadProjects}
          />
        ) : (
          <ProjectList
            projects={filteredProjects}
            onEdit={handleEdit}
            onDelete={handleDeleteRequest}
            onArchive={handleArchive}
          />
        )}
      </div>

      {/* Formulaire */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          if (!isSubmitting) {
            setIsFormOpen(false);
            setSelectedProject(null);
          }
        }}
        title={
          selectedProject
            ? "Modifier le projet"
            : "Nouveau projet"
        }
        size="md"
      >
        <ProjectForm
          project={selectedProject}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsFormOpen(false);
            setSelectedProject(null);
          }}
          loading={isSubmitting}
        />
      </Modal>

      {/* Confirmation suppression */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => {
          if (!isDeleting) {
            setIsDeleteOpen(false);
            setProjectToDelete(null);
          }
        }}
        onConfirm={handleDelete}
        loading={isDeleting}
        message={
          projectToDelete
            ? `Voulez-vous vraiment supprimer le projet « ${projectToDelete.name} » ? Cette action est irréversible.`
            : "Voulez-vous vraiment supprimer ce projet ?"
        }
      />
    </div>
  );
}

export default ProjectsPage;