import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { WaterProvider } from "../context/WaterContext";
import { Outlet, NavLink } from "react-router-dom";
import { faCalendar } from "@fortawesome/free-regular-svg-icons";
import { faDroplet, faGear } from "@fortawesome/free-solid-svg-icons";

export default function Layout() {
  return (
    <WaterProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-slate-900 text-white">
        <main className="flex flex-1 p-6 justify-center">
          <Outlet />
        </main>

        {/* Bottom Navigation */}
        <nav className="h-20 flex justify-around items-center bg-white shadow-2xl dark:bg-slate-800 ">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col justify-center items-center gap-1 ${
                isActive ? "text-blue-400" : "text-slate-400"
              }`
            }
          >
            <FontAwesomeIcon icon={faDroplet} />
            <span className="text-sm">Home</span>
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              `flex flex-col justify-center items-center gap-1 ${
                isActive ? "text-blue-400" : "text-slate-400"
              }`
            }
          >
            <FontAwesomeIcon icon={faCalendar} />
            <span className="text-sm">History</span>
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex flex-col justify-center items-center gap-1 ${
                isActive ? "text-blue-400" : "text-slate-400"
              }`
            }
          >
            <FontAwesomeIcon icon={faGear} />
            <span className="text-sm">Settings</span>
          </NavLink>
        </nav>
      </div>
    </WaterProvider>
  );
}
