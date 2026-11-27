
import { useNavigate } from "react-router-dom";
import { GraduationCap, LogOut } from "lucide-react";

function RoleDashboard({ role }) {
  const navigate = useNavigate();

  const user = JSON.parse(
    sessionStorage.getItem("campusUser") || "{}"
  );

  const handleLogout = () => {
    sessionStorage.removeItem("campusUser");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-10">
      <div className="mx-auto max-w-5xl">

        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-blue-600 p-3 text-white">
              <GraduationCap size={25} />
            </div>

            <div>
              <h1 className="font-bold text-slate-900">
                CampusConnect
              </h1>

              <p className="text-xs text-slate-500">
                {role} Portal
              </p>
            </div>

          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            <LogOut size={16} />
            Logout
          </button>
        </header>

        <section className="mt-12 rounded-2xl border bg-white p-8 shadow-sm">

          <p className="text-sm font-medium text-blue-600">
            CAMPUS PORTAL
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Welcome, {role}!
          </h2>

          <p className="mt-3 text-slate-500">
            You are logged in as {user.email || "User"}.
          </p>

          <div className="mt-8 rounded-xl bg-blue-50 p-5">

            <h3 className="font-semibold text-blue-900">
              {role} Dashboard
            </h3>

            <p className="mt-2 text-sm text-blue-700">
              Your CampusConnect {role} dashboard is working.
              More features will be added soon.
            </p>

          </div>

        </section>
      </div>
    </div>
  );
}

export default RoleDashboard;
