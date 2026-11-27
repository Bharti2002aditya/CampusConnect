import { useNavigate } from "react-router-dom";
import { useState } from "react";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Megaphone,
  Settings,
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Clock3,
  MoreHorizontal,
  Plus,
  CalendarCheck,
  CircleCheck,
  AlertCircle,
  LogOut,
  Building2,
  FileText,
  UserRound,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { name: "Students", icon: Users },
      { name: "Faculty", icon: GraduationCap },
      { name: "Departments", icon: Building2 },
      { name: "Courses", icon: BookOpen },
    ],
  },
  {
    title: "ACADEMICS",
    items: [
      { name: "Attendance", icon: ClipboardCheck },
      { name: "Timetable", icon: CalendarDays },
      { name: "Assignments", icon: FileText },
      { name: "Notices", icon: Megaphone },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      { name: "Settings", icon: Settings },
    ],
  },
];

const stats = [
  {
    title: "Total Students",
    value: "2,450",
    change: "+12.5%",
    positive: true,
    icon: Users,
    color: "blue",
    detail: "Compared to last month",
  },
  {
    title: "Total Faculty",
    value: "124",
    change: "+4.2%",
    positive: true,
    icon: GraduationCap,
    color: "purple",
    detail: "Compared to last month",
  },
  {
    title: "Active Courses",
    value: "48",
    change: "+8.1%",
    positive: true,
    icon: BookOpen,
    color: "orange",
    detail: "Compared to last month",
  },
  {
    title: "Attendance Rate",
    value: "87.5%",
    change: "-2.4%",
    positive: false,
    icon: ClipboardCheck,
    color: "green",
    detail: "Compared to last month",
  },
];

const attendanceData = [
  { day: "Mon", students: 82, faculty: 91 },
  { day: "Tue", students: 88, faculty: 94 },
  { day: "Wed", students: 76, faculty: 89 },
  { day: "Thu", students: 92, faculty: 96 },
  { day: "Fri", students: 86, faculty: 92 },
  { day: "Sat", students: 79, faculty: 87 },
  { day: "Sun", students: 68, faculty: 80 },
];

const departmentData = [
  { name: "Computer Science", value: 38, color: "#4F6EF7" },
  { name: "Mechanical", value: 25, color: "#8B5CF6" },
  { name: "Civil", value: 20, color: "#F59E0B" },
  { name: "Electronics", value: 17, color: "#14B8A6" },
];

const activities = [
  {
    title: "New student registered",
    description: "Rahul Sharma joined Computer Science",
    time: "10 minutes ago",
    icon: UserRound,
    color: "blue",
  },
  {
    title: "Attendance submitted",
    description: "DSA - Semester 5 attendance updated",
    time: "35 minutes ago",
    icon: CalendarCheck,
    color: "green",
  },
  {
    title: "New course added",
    description: "Cloud Computing added to curriculum",
    time: "1 hour ago",
    icon: BookOpen,
    color: "purple",
  },
  {
    title: "Notice published",
    description: "Mid-semester examination schedule",
    time: "2 hours ago",
    icon: Megaphone,
    color: "orange",
  },
];

const schedule = [
  {
    time: "09:00 AM",
    subject: "Data Structures",
    faculty: "Prof. Amit Verma",
    room: "Room 204",
    status: "Ongoing",
  },
  {
    time: "11:00 AM",
    subject: "Database Management",
    faculty: "Prof. Neha Singh",
    room: "Room 105",
    status: "Upcoming",
  },
  {
    time: "01:00 PM",
    subject: "Operating Systems",
    faculty: "Prof. Rahul Gupta",
    room: "Lab 02",
    status: "Upcoming",
  },
];

function Sidebar({ activePage, setActivePage, open, setOpen }) {
      const navigate = useNavigate();
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#111B35] text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5572F7]">
              <GraduationCap size={23} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                CampusConnect
              </h1>
              <p className="text-[10px] tracking-[2px] text-slate-400">
                SMART CAMPUS
              </p>
            </div>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setOpen(false)}
          >
            <X size={21} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 dashboard-scrollbar">
          {navigation.map((group) => (
            <div key={group.title} className="mb-7">
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.8px] text-slate-500">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activePage === item.name;

                  return (
                    <button
                      key={item.name}
                      onClick={() => {
                        setActivePage(item.name);
                        setOpen(false);

                        if (item.name === "Students") {
                          navigate("/admin/students");
                        } else if (item.name === "Dashboard") {
                          navigate("/admin");
                        }
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                        active
                          ? "bg-[#5572F7] font-semibold text-white shadow-lg shadow-blue-900/30"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>

                      {item.name === "Notices" && (
                        <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-[10px] text-white">
                          3
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5572F7] font-bold">
              AB
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                Admin User
              </p>
              <p className="text-xs text-slate-400">
                Super Administrator
              </p>
            </div>

            <LogOut size={17} className="text-slate-400" />
          </div>
        </div>
      </aside>
    </>
  );
}

function StatCard({ item }) {
  const Icon = item.icon;

  const iconColors = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconColors[item.color]}`}
        >
          <Icon size={21} />
        </div>

        <button className="text-slate-400 hover:text-slate-700">
          <MoreHorizontal size={21} />
        </button>
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">
        {item.title}
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <h3 className="text-2xl font-bold tracking-tight text-[#172033]">
          {item.value}
        </h3>

        <span
          className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold ${
            item.positive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-red-50 text-red-500"
          }`}
        >
          {item.positive ? (
            <TrendingUp size={12} />
          ) : (
            <TrendingDown size={12} />
          )}
          {item.change}
        </span>
      </div>

      <p className="mt-2 text-xs text-slate-400">
        {item.detail}
      </p>
    </div>
  );
}

function Dashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [period, setPeriod] = useState("This Week");
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      <main className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-base font-bold text-[#172033] sm:text-lg">
                {activePage}
              </h2>
              <p className="hidden text-xs text-slate-400 sm:block">
                CampusConnect / {activePage}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
              <Search size={16} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search anything..."
                className="w-36 bg-transparent text-xs outline-none placeholder:text-slate-400"
              />
              <span className="rounded bg-white px-1.5 py-1 text-[10px] text-slate-400">
                /
              </span>
            </div>

            <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-red-500" />
            </button>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

            <button className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8EDFF] text-sm font-bold text-[#4966E9]">
                AB
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-semibold text-slate-800">
                  Aditya Bharti
                </p>
                <p className="text-[10px] text-slate-400">Administrator</p>
              </div>
              <ChevronDown
                size={15}
                className="hidden text-slate-400 sm:block"
              />
            </button>
          </div>
        </header>

        <div className="dashboard-scrollbar mx-auto max-w-[1600px] p-4 sm:p-7">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-slate-500">
                Thursday, November 26, 2026
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#172033] sm:text-3xl">
                Welcome back, Aditya!
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Here's what's happening across your campus today.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50">
                <CalendarDays size={16} />
                Today
              </button>

              <button className="flex items-center gap-2 rounded-xl bg-[#5572F7] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 hover:bg-[#435fe6]">
                <Plus size={17} />
                Add New
              </button>
            </div>
          </div>

          {activePage !== "Dashboard" && (
            <div className="mb-6 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div>
                <p className="font-semibold text-blue-900">
                  {activePage} module selected
                </p>
                <p className="mt-1 text-sm text-blue-700">
                  This module's detailed page will be developed in the next milestones.
                </p>
              </div>
              <button
                onClick={() => setActivePage("Dashboard")}
                className="text-sm font-semibold text-blue-700"
              >
                Back to Dashboard
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.title} item={item} />
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm xl:col-span-2">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-[#172033]">
                    Attendance Overview
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Weekly attendance statistics
                  </p>
                </div>

                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 outline-none"
                >
                  <option>This Week</option>
                  <option>Last Week</option>
                  <option>This Month</option>
                </select>
              </div>

              <div className="mb-5 flex flex-wrap gap-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#5572F7]" />
                  <span className="text-xs text-slate-500">Students</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#A78BFA]" />
                  <span className="text-xs text-slate-500">Faculty</span>
                </div>
              </div>

              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={attendanceData}>
                    <defs>
                      <linearGradient id="studentGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#5572F7" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#5572F7" stopOpacity={0} />
                      </linearGradient>

                      <linearGradient id="facultyGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#A78BFA" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#EEF0F5"
                    />

                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94A3B8", fontSize: 12 }}
                      dy={10}
                    />

                    <YAxis
                      domain={[0, 100]}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#94A3B8", fontSize: 12 }}
                      tickFormatter={(value) => `${value}%`}
                    />

                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E2E8F0",
                        fontSize: "12px",
                      }}
                      formatter={(value) => [`${value}%`]}
                    />

                    <Area
                      type="monotone"
                      dataKey="students"
                      stroke="#5572F7"
                      strokeWidth={3}
                      fill="url(#studentGradient)"
                    />

                    <Area
                      type="monotone"
                      dataKey="faculty"
                      stroke="#A78BFA"
                      strokeWidth={2.5}
                      fill="url(#facultyGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#172033]">
                    Department Distribution
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Students by department
                  </p>
                </div>

                <button className="text-slate-400">
                  <MoreHorizontal size={21} />
                </button>
              </div>

              <div className="relative mx-auto mt-4 h-[190px] max-w-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={62}
                      outerRadius={88}
                      paddingAngle={4}
                      stroke="none"
                    >
                      {departmentData.map((item) => (
                        <Cell key={item.name} fill={item.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`]} />
                  </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-[#172033]">
                    2,450
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Total Students
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {departmentData.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-xs text-slate-500">
                        {item.name}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-slate-700">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#172033]">
                    Recent Activities
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Latest campus updates
                  </p>
                </div>

                <button className="text-xs font-semibold text-[#5572F7] hover:underline">
                  View all
                </button>
              </div>

              <div className="space-y-5">
                {activities.map((activity) => {
                  const Icon = activity.icon;

                  const colors = {
                    blue: "bg-blue-50 text-blue-600",
                    green: "bg-emerald-50 text-emerald-600",
                    purple: "bg-purple-50 text-purple-600",
                    orange: "bg-orange-50 text-orange-600",
                  };

                  return (
                    <div
                      key={activity.title}
                      className="flex items-start gap-3"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colors[activity.color]}`}
                      >
                        <Icon size={18} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-800">
                          {activity.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {activity.description}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {activity.time}
                        </p>
                      </div>

                      <MoreHorizontal
                        size={18}
                        className="shrink-0 text-slate-300"
                      />
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-[#172033]">
                    Today's Schedule
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Upcoming academic sessions
                  </p>
                </div>

                <button className="text-xs font-semibold text-[#5572F7] hover:underline">
                  Full timetable
                </button>
              </div>

              <div className="space-y-3">
                {schedule.map((item, index) => (
                  <div
                    key={item.subject}
                    className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 sm:w-24 sm:flex-col sm:items-start sm:gap-1">
                      <Clock3 size={15} />
                      {item.time}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-800">
                        {item.subject}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.faculty} · {item.room}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-md px-2 py-1 text-[10px] font-semibold ${
                        item.status === "Ongoing"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-lg bg-amber-50 p-3">
                <AlertCircle size={17} className="text-amber-600" />
                <p className="text-xs text-amber-700">
                  3 classes are scheduled for today.
                </p>
              </div>
            </section>
          </div>

          <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200 py-5 text-xs text-slate-400 sm:flex-row">
            <p>© 2026 CampusConnect. All rights reserved.</p>
            <p>Smart College Management System · Version 1.0</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return <Dashboard />;
}

