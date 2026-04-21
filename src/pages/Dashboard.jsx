import React from "react";
import { useNavigate } from "react-router-dom";

const stats = [
  { label: "Jami o'quvchilar", value: "1,240", color: "bg-blue-50 text-blue-800" },
  { label: "Faol kurslar", value: "38", color: "bg-green-50 text-green-800" },
  { label: "Bugungi darslar", value: "12", color: "bg-orange-50 text-orange-700" },
  { label: "Yangi arizalar", value: "5", color: "bg-red-50 text-red-700" },
];

const students = [
  { name: "Jasur Toshmatov", course: "Dizayner", status: "Faol" },
  { name: "Dilnoza Yusupova", course: "Coder", status: "Faol" },
  { name: "Sherzod Nazarov", course: "Coder", status: "Kutmoqda" },
  { name: "Malika Rahimova", course: "Coder", status: "Faol" },
  { name: "Bobur Mirzayev", course: "Dizayner", status: "Nofaol" },
];

const navItems = [
  { icon: "⊞", label: "Dashboard", key: "dashboard" },
  { icon: "◎", label: "O'quvchilar", key: "students" },
  { icon: "▤", label: "Kurslar", key: "courses" },
  { icon: "◷", label: "Jadval", key: "schedule" },
  { icon: "◈", label: "Sozlamalar", key: "settings" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("mars_user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("mars_user");
    navigate("/");
  };

  const statusColor = (s) => {
    if (s === "Faol") return "bg-green-100 text-green-700";
    if (s === "Kutmoqda") return "bg-yellow-100 text-yellow-700";
    return "bg-gray-100 text-gray-500";
  };

  return (
    <div className="flex min-h-screen bg-gray-50">

      <aside className="w-56 bg-white border-r border-gray-100 flex flex-col py-6 px-3">
        <div className="flex items-start gap-0.5 px-3 mb-8">
          <span className="text-xl font-semibold text-gray-900 tracking-tight">MARS</span>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left ${
                item.key === "dashboard"
                  ? "bg-orange-100 text-orange-700 font-medium"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="border-t border-gray-100 pt-4 px-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 text-xs font-medium">
              {user.id?.slice(0, 2).toUpperCase() || "AD"}
            </div>
            <div>
              <p className="text-xs font-medium text-gray-800">{user.id || "Admin"}</p>
              <p className="text-xs text-gray-400 capitalize">{user.role || "student"}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-xs text-red-400 hover:text-red-600 hover:bg-red-50 py-2 px-3 rounded-lg transition-colors text-left"
          >
            Chiqish
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-xl font-medium text-gray-900"></h1>
            <p className="text-sm text-gray-400 mt-0.5"> </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Qidirish..."
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-300 w-48"
            />
            <div className="w-8 h-8 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 text-xs font-medium">
              {user.id?.slice(0, 2).toUpperCase() || "AD"}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className={`rounded-xl p-4 ${s.color}`}>
              <p className="text-xs font-medium opacity-70 mb-1">{s.label}</p>
              <p className="text-2xl font-medium">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="text-base font-medium text-gray-900">So'nggi o'quvchilar</h2>
            <button className="text-sm text-blue-500 hover:underline">Barchasini ko'rish</button>
          </div>
          <table className="w-full">
            <thead>
              <tr className="text-xs text-gray-400 border-b border-gray-100">
                <th className="text-left px-6 py-3 font-medium">Ism</th>
                <th className="text-left px-6 py-3 font-medium">Kurs</th>
                <th className="text-left px-6 py-3 font-medium">Holat</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-xs font-medium">
                        {s.name.slice(0, 1)}
                      </div>
                      <span className="text-sm text-gray-800">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-500">{s.course}</td>
                  <td className="px-6 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor(s.status)}`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;