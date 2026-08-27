import {
  Menu,
  Search,
  Bell,
} from "lucide-react";

import Avatar from "../ui/Avatar";

function Header({ onMenuClick }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        {/* Search */}
        <div className="relative hidden sm:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Rechercher..."
            className="
              h-10 w-64 rounded-lg
              border border-slate-200
              bg-slate-50
              pl-10 pr-4
              text-sm
              outline-none
              transition
              focus:border-blue-500
              focus:bg-white
              focus:ring-2
              focus:ring-blue-100
            "
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Bell size={20} />

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="hidden h-8 w-px bg-slate-200 sm:block" />

        <div className="flex items-center gap-3">
          <Avatar name="Mouhamed Ba" />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Mouhamed Ba
            </p>

            <p className="text-xs text-slate-400">
              Administrateur
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;