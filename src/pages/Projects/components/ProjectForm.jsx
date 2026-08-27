import { useEffect, useState } from "react";

import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";

const initialForm = {
  name: "",
  description: "",
  status: "active",
  dueDate: "",
};

function ProjectForm({
  project,
  onSubmit,
  onCancel,
  loading = false,
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (project) {
      setForm({
        name: project.name || "",
        description: project.description || "",
        status: project.status || "active",
        dueDate: project.dueDate || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [project]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <Input
        id="project-name"
        name="name"
        label="Nom du projet"
        placeholder="Ex: TaskFlow Pro"
        value={form.name}
        onChange={handleChange}
        required
      />

      <div>
        <label
          htmlFor="project-description"
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          Description
        </label>

        <textarea
          id="project-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          placeholder="Décrivez brièvement le projet..."
          className="
            w-full resize-none rounded-lg
            border border-slate-300
            bg-white px-3.5 py-2.5
            text-sm
            outline-none
            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-100
          "
        />
      </div>

      <Select
        id="project-status"
        name="status"
        label="Statut"
        value={form.status}
        onChange={handleChange}
        options={[
          {
            value: "active",
            label: "Actif",
          },
          {
            value: "completed",
            label: "Terminé",
          },
          {
            value: "archived",
            label: "Archivé",
          },
        ]}
      />

      <Input
        id="project-due-date"
        name="dueDate"
        type="date"
        label="Date limite"
        value={form.dueDate}
        onChange={handleChange}
      />

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={loading}
        >
          Annuler
        </Button>

        <Button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Enregistrement..."
            : project
            ? "Modifier le projet"
            : "Créer le projet"}
        </Button>
      </div>
    </form>
  );
}

export default ProjectForm;