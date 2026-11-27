
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  GraduationCap,
  UserCheck,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
  Download,
  Filter,
  Mail,
  Phone,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const initialStudents = [
  {
    id: "STU001",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    department: "Computer Science",
    semester: "5",
    enrollment: "CSE2023001",
    status: "Active",
  },
  {
    id: "STU002",
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "9876543211",
    department: "Information Technology",
    semester: "3",
    enrollment: "IT2023002",
    status: "Active",
  },
  {
    id: "STU003",
    name: "Aman Gupta",
    email: "aman@gmail.com",
    phone: "9876543212",
    department: "Mechanical",
    semester: "7",
    enrollment: "ME2023003",
    status: "Inactive",
  },
  {
    id: "STU004",
    name: "Neha Singh",
    email: "neha@gmail.com",
    phone: "9876543213",
    department: "Computer Science",
    semester: "5",
    enrollment: "CSE2023004",
    status: "Active",
  },
  {
    id: "STU005",
    name: "Vikas Patel",
    email: "vikas@gmail.com",
    phone: "9876543214",
    department: "Civil",
    semester: "1",
    enrollment: "CV2023005",
    status: "Active",
  },
  {
    id: "STU006",
    name: "Anjali Mishra",
    email: "anjali@gmail.com",
    phone: "9876543215",
    department: "Electronics",
    semester: "3",
    enrollment: "EC2023006",
    status: "Inactive",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  department: "Computer Science",
  semester: "1",
  enrollment: "",
  status: "Active",
};

function StudentManagement() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewStudent, setViewStudent] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query) ||
        student.enrollment.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        student.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [students, search, statusFilter]);

  const activeCount = students.filter(
    (student) => student.status === "Active"
  ).length;

  const inactiveCount = students.filter(
    (student) => student.status === "Inactive"
  ).length;

  const openAddModal = () => {
    setEditingStudent(null);
    setForm(emptyForm);
    setFormError("");
    setShowModal(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      department: student.department,
      semester: student.semester,
      enrollment: student.enrollment,
      status: student.status,
    });
    setFormError("");
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.enrollment.trim()
    ) {
      setFormError("Please fill all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setFormError("Phone number must contain 10 digits.");
      return;
    }

    const duplicateEmail = students.some(
      (student) =>
        student.email.toLowerCase() === form.email.toLowerCase() &&
        student.id !== editingStudent?.id
    );

    const duplicateEnrollment = students.some(
      (student) =>
        student.enrollment.toLowerCase() ===
          form.enrollment.toLowerCase() &&
        student.id !== editingStudent?.id
    );

    if (duplicateEmail || duplicateEnrollment) {
      setFormError("Email or enrollment number already exists.");
      return;
    }

    if (editingStudent) {
      setStudents((previous) =>
        previous.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...form }
            : student
        )
      );
    } else {
      const newStudent = {
        ...form,
        id: `STU${String(Date.now()).slice(-6)}`,
      };

      setStudents((previous) => [newStudent, ...previous]);
    }

    setShowModal(false);
    setEditingStudent(null);
    setForm(emptyForm);
  };

  const handleDelete = (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.name}?`
    );

    if (!confirmed) return;

    setStudents((previous) =>
      previous.filter((item) => item.id !== student.id)
    );
  };

  const exportCSV = () => {
    const headers = [
      "Student ID",
      "Name",
      "Email",
      "Phone",
      "Department",
      "Semester",
      "Enrollment",
      "Status",
    ];

    const rows = filteredStudents.map((student) => [
      student.id,
      student.name,
      student.email,
      student.phone,
      student.department,
      student.semester,
      student.enrollment,
      student.status,
    ]);

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "campusconnect-students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Student Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage, monitor and organize all student records.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Download size={17} />
            Export CSV
          </button>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-xl bg-[#5572F7] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-100 hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Student
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Students</p>
            <Users className="text-blue-600" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {students.length}
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Registered students
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Active Students</p>
            <UserCheck className="text-emerald-600" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {activeCount}
          </h2>
          <p className="mt-1 text-xs text-emerald-600">
            Currently enrolled
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Inactive Students</p>
            <GraduationCap className="text-orange-500" size={22} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {inactiveCount}
          </h2>
          <p className="mt-1 text-xs text-orange-600">
            Currently inactive
          </p>
        </div>

      </div>

      {/* Student Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="font-bold text-slate-900">
              All Students
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {filteredStudents.length} records found
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
              <Search size={17} className="text-slate-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students..."
                className="w-full bg-transparent text-sm outline-none sm:w-48"
              />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3">
              <Filter size={16} className="text-slate-400" />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent py-2.5 text-sm text-slate-600 outline-none"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">

            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Student ID</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Semester</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                        {student.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {student.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-slate-600">
                    {student.id}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {student.department}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    Semester {student.semester}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        student.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-orange-50 text-orange-700"
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">

                      <button
                        title="View Student"
                        onClick={() => setViewStudent(student)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Edit Student"
                        onClick={() => openEditModal(student)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-purple-50 hover:text-purple-600"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        title="Delete Student"
                        onClick={() => handleDelete(student)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    No students found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Showing {filteredStudents.length} students
          </p>

          <div className="flex gap-2">
            <button
              disabled
              className="rounded-lg border border-slate-200 p-2 text-slate-300"
            >
              <ChevronLeft size={17} />
            </button>

            <button className="rounded-lg bg-blue-600 px-3 py-1 text-sm text-white">
              1
            </button>

            <button
              disabled
              className="rounded-lg border border-slate-200 p-2 text-slate-300"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

      </section>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">

          <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editingStudent ? "Edit Student" : "Add New Student"}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Enter student information below.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name *
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address *
                  </label>

                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="student@email.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Phone Number *
                  </label>

                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10 digit number"
                    maxLength={10}
                    className={inputClass}
                  />
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Enrollment Number *
                </label>

                <input
                  name="enrollment"
                  value={form.enrollment}
                  onChange={handleChange}
                  placeholder="Enter enrollment number"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Department
                  </label>

                  <select
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option>Computer Science</option>
                    <option>Information Technology</option>
                    <option>Mechanical</option>
                    <option>Civil</option>
                    <option>Electronics</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Semester
                  </label>

                  <select
                    name="semester"
                    value={form.semester}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                      <option key={number} value={number}>
                        Semester {number}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Student Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              {formError && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {formError}
                </div>
              )}

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#5572F7] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {editingStudent ? "Update Student" : "Save Student"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* View Student Modal */}
      {viewStudent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Student Profile
              </h2>

              <button
                onClick={() => setViewStudent(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="my-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-xl font-bold text-blue-600">
                {viewStudent.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>

              <h3 className="mt-3 text-xl font-bold text-slate-900">
                {viewStudent.name}
              </h3>

              <p className="text-sm text-slate-500">
                {viewStudent.id}
              </p>
            </div>

            <div className="space-y-4 rounded-xl bg-slate-50 p-4 text-sm">

              <p className="flex items-center gap-3">
                <Mail size={17} className="text-blue-500" />
                {viewStudent.email}
              </p>

              <p className="flex items-center gap-3">
                <Phone size={17} className="text-blue-500" />
                {viewStudent.phone}
              </p>

              <p className="flex items-center gap-3">
                <BookOpen size={17} className="text-blue-500" />
                {viewStudent.department}
              </p>

              <p className="flex items-center gap-3">
                <GraduationCap size={17} className="text-blue-500" />
                Semester {viewStudent.semester}
              </p>

              <p className="text-slate-600">
                Enrollment: {viewStudent.enrollment}
              </p>

              <p>
                Status: <span className="font-semibold">{viewStudent.status}</span>
              </p>

            </div>

            <button
              onClick={() => setViewStudent(null)}
              className="mt-5 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default StudentManagement;
