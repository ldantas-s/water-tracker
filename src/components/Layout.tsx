import { WaterProvider } from "../context/WaterContext";
import { Outlet, NavLink } from "react-router-dom";

export default function Layout() {
  return (
    <WaterProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-slate-900 text-white">
        <main className="flex flex-1 p-6 justify-center">
          <Outlet />
        </main>

        {/* Bottom Navigation */}
        <nav className="h-14 flex justify-around items-center bg-slate-800 border-t border-slate-700">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-blue-400" : "text-slate-400"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              isActive ? "text-blue-400" : "text-slate-400"
            }
          >
            Histórico
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? "text-blue-400" : "text-slate-400"
            }
          >
            Configurações
          </NavLink>
        </nav>
      </div>
    </WaterProvider>
  );
}
