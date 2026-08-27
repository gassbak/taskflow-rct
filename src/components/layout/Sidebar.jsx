import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  KanbanSquare,
  Users,
  BarChart3,
  Settings,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar({ isOpen = false, onClose }) {
  const navigation = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Projets",
      path: "/projects",
      icon: FolderKanban,
    },
    {
      label: "Tâches",
      path: "/tasks",
      icon: CheckSquare,
    },
    {
      label: "Kanban",
      path: "/kanban",
      icon: KanbanSquare,
    },
    {
      label: "Membres",
      path: "/members",
      icon: Users,
    },
    {
      label: "Statistiques",
      path: "/statistics",
      icon: BarChart3,
    },
  ];

  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-50
        flex w-64 flex-col
        border-r border-slate-200
        bg-white
        transition-transform duration-300

        lg:static
        lg:translate-x-0

        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            TaskFlow
          </h1>

          <p className="text-xs text-slate-400">
            Pro
          </p>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `
                flex items-center gap-3 rounded-lg px-3 py-2.5
                text-sm font-medium
                transition
                ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }
                `
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="border-t border-slate-200 p-4">
        <NavLink
          to="/settings"
          onClick={onClose}
          className={({ isActive }) =>
            `
            flex items-center gap-3 rounded-lg px-3 py-2.5
            text-sm font-medium
            transition
            ${
              isActive
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }
            `
          }
        >
          <Settings size={19} />
          <span>Paramètres</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;