import { Search, X } from "lucide-react";

import Select from "../../../components/ui/Select";

function ProjectFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  onReset,
}) {
  const statusOptions = [
    {
      value: "active",
      label: "Actifs",
    },
    {
      value: "completed",
      label: "Terminés",
    },
    {
      value: "archived",
      label: "Archivés",
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="grid gap-4 md:grid-cols-[1fr_220px_auto]">
        {/* Search */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Rechercher un projet..."
            className="
              h-10 w-full rounded-lg
              border border-slate-300
              bg-white
              pl-10 pr-4
              text-sm
              outline-none
              focus:border-blue-500
              focus:ring-2
              focus:ring-blue-100
            "
          />
        </div>

        {/* Status */}
        <Select
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value)
          }
          options={statusOptions}
          placeholder="Tous les statuts"
        />

        {/* Reset */}
        <button
          type="button"
          onClick={onReset}
          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <X size={16} />
          Réinitialiser
        </button>
      </div>
    </div>
  );
}

export default ProjectFilters;