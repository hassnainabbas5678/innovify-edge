import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, FolderKanban, Mail, LogOut } from "lucide-react";
import { clearToken } from "../utils/auth";

export default function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    clearToken();
    navigate("/admin/login");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg transition ${
      isActive
        ? "bg-white/10 text-neon border border-neon/20"
        : "text-white/75 hover:text-white hover:bg-white/5 border border-transparent"
    }`;

  return (
    <div className="min-h-screen bg-base text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-6">
        <div className="grid lg:grid-cols-[260px_1fr] gap-6">
          <aside className="rounded-2xl border border-line bg-white/5 p-4 h-fit sticky top-6">
            <div className="font-bold text-lg">
              <span className="text-neon">Innovify</span> Edge
            </div>
            <div className="text-white/60 text-sm mt-1">Admin Panel</div>

            <div className="mt-6 flex flex-col gap-2">
              <NavLink to="/admin" end className={linkClass}>
                <LayoutDashboard size={18} /> Dashboard
              </NavLink>

              <NavLink to="/admin/projects" className={linkClass}>
                <FolderKanban size={18} /> Projects
              </NavLink>

              <NavLink to="/admin/inbox" className={linkClass}>
                <Mail size={18} /> Inbox
              </NavLink>
            </div>

            <button
              onClick={logout}
              className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl border border-line bg-black/40 px-4 py-2 text-white/80 hover:text-white hover:border-neon/40 transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </aside>

          <section className="rounded-2xl border border-line bg-white/5 p-4 md:p-6">
            <Outlet />
          </section>
        </div>
      </div>
    </div>
  );
}
