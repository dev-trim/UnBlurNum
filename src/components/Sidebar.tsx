import {
  LayoutDashboard,
  ScanSearch,
  History,
  Settings,
  Sparkles,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="relative w-64 min-h-screen bg-black/30 backdrop-blur-md shadow-lg shadow-black/50 text-slate-400 p-6">
      
      {/* Logo Part */}
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-black p-2 rounded-xl text-white">
          <Sparkles size={22} />
        </div>

        <h1 className="text-xl font-bold text-white">
          NumVision
        </h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-4 text-lg font-semibold">

        <button className="flex items-center gap-3 w-full p-4 rounded-xl bg-black/40 text-white hover:bg-black/50 transition-all">
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button className="flex items-center gap-3 w-full p-4 rounded-xl hover:bg-black/40 hover:text-white transition-all">
          <ScanSearch size={20} />
          Image Analyzer
        </button>

        <button className="flex items-center gap-3 w-full p-4 rounded-xl hover:bg-black/40 hover:text-white transition-all">
          <History size={20} />
          History
        </button>

        <button className="flex items-center gap-3 w-full p-4 rounded-xl hover:bg-black/40 hover:text-white transition-all">
          <Settings size={20} />
          Settings
        </button>

      </nav>
    </aside>
  );
}

export default Sidebar;