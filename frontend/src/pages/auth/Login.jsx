
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Users,
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Demo authentication only.
    // Real authentication will be connected to Express and MongoDB.
    sessionStorage.setItem(
      "campusUser",
      JSON.stringify({ email, role })
    );

    if (role === "admin") navigate("/admin");
    else if (role === "faculty") navigate("/faculty");
    else navigate("/student");
  };

  const roles = [
    { id: "admin", name: "Admin", icon: ShieldCheck },
    { id: "faculty", name: "Faculty", icon: Users },
    { id: "student", name: "Student", icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6FC] lg:grid lg:grid-cols-2">

      {/* Left Section */}
      <section className="relative hidden overflow-hidden bg-[#111B35] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5572F7]">
            <GraduationCap size={27} />
          </div>

          <div>
            <h1 className="text-xl font-bold">CampusConnect</h1>
            <p className="text-[10px] tracking-[2px] text-slate-400">
              SMART CAMPUS
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-blue-200">
            <ShieldCheck size={15} />
            Smart College Management System
          </div>

          <h2 className="text-4xl font-bold leading-tight xl:text-5xl">
            Manage your campus.
            <span className="block text-[#8CA1FF]">
              Connect everyone.
            </span>
          </h2>

          <p className="mt-6 max-w-md leading-7 text-slate-400">
            A centralized platform for students, faculty and
            administrators to simplify academic management.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Users className="mb-3 text-blue-300" size={24} />
              <p className="font-semibold">Student Management</p>
              <p className="mt-1 text-xs text-slate-400">
                Everything in one place
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <BookOpen className="mb-3 text-purple-300" size={24} />
              <p className="font-semibold">Academic Management</p>
              <p className="mt-1 text-xs text-slate-400">
                Smarter academic workflows
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-slate-500">
          © 2026 CampusConnect. All rights reserved.
        </p>
      </section>

      {/* Right Section */}
      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">

        <div className="w-full max-w-md">

          <div className="mb-9 flex items-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5572F7] text-white">
              <GraduationCap size={25} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                CampusConnect
              </h1>
              <p className="text-[10px] tracking-widest text-slate-400">
                SMART CAMPUS
              </p>
            </div>
          </div>

          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold text-[#5572F7]">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#172033]">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Enter your credentials to access your campus portal.
            </p>
          </div>

          {/* Role Selection */}
          <div className="mb-7">
            <label className="mb-3 block text-sm font-semibold text-slate-700">
              Select your role
            </label>

            <div className="grid grid-cols-3 gap-2">
              {roles.map((item) => {
                const Icon = item.icon;
                const active = role === item.id;

                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setRole(item.id)}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-3 transition ${
                      active
                        ? "border-[#5572F7] bg-blue-50 text-[#5572F7]"
                        : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                    }`}
                  >
                    <Icon size={21} />
                    <span className="text-xs font-semibold">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 focus-within:border-[#5572F7] focus-within:ring-2 focus-within:ring-blue-100">
                <Mail size={18} className="text-slate-400" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>
                <span className="text-xs text-[#5572F7]">
                  Demo login
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 focus-within:border-[#5572F7] focus-within:ring-2 focus-within:ring-blue-100">
                <Lock size={18} className="text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5572F7] py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-[#435FE6]"
            >
              Sign In
              <ArrowRight size={18} />
            </button>

          </form>

          <div className="mt-7 rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-600">
              Development Mode
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Use any valid email and a password of at least 6 characters.
              Select a role to explore its dashboard.
            </p>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Secure Campus Portal · CampusConnect v1.0
          </p>

        </div>
      </section>
    </div>
  );
}
