import { useState } from "react";

const stats = [
  { label: "Jami foydalanuvchilar", value: "12,847", change: "+8.2%", up: true, color: "bg-violet-100 text-violet-700" },
  { label: "Oylik daromad", value: "$48,320", change: "+14.5%", up: true, color: "bg-emerald-100 text-emerald-700" },
  { label: "Faol buyurtmalar", value: "1,293", change: "-3.1%", up: false, color: "bg-amber-100 text-amber-700" },
  { label: "Yangi xabarlar", value: "284", change: "+22%", up: true, color: "bg-sky-100 text-sky-700" },
];

const orders = [
  { id: "#8821", user: "Alisher Nazarov", product: "MacBook Pro", amount: "$2,499", status: "Yetkazildi" },
  { id: "#8820", user: "Malika Tosheva", product: "iPhone 15", amount: "$999", status: "Jarayonda" },
  { id: "#8819", user: "Bobur Karimov", product: "AirPods Pro", amount: "$249", status: "Kutilmoqda" },
  { id: "#8818", user: "Nilufar Rahimova", product: "iPad Air", amount: "$749", status: "Yetkazildi" },
  { id: "#8817", user: "Jasur Mirzayev", product: "Apple Watch", amount: "$399", status: "Bekor qilindi" },
];

const statusStyle = {
  "Yetkazildi":    "bg-emerald-100 text-emerald-700",
  "Jarayonda":     "bg-sky-100 text-sky-700",
  "Kutilmoqda":    "bg-amber-100 text-amber-700",
  "Bekor qilindi": "bg-red-100 text-red-600",
};

const navItems = [
  { icon: "⊞", label: "Dashboard", id: "dashboard" },
  { icon: "◈", label: "Buyurtmalar", id: "orders" },
  { icon: "◉", label: "Mahsulotlar", id: "products" },
  { icon: "◎", label: "Foydalanuvchilar", id: "users" },
  { icon: "◬", label: "Statistika", id: "stats" },
  { icon: "◇", label: "Sozlamalar", id: "settings" },
];

const barData = [40, 65, 50, 80, 60, 90, 75];
const barLabels = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];

export default function AdminDashboard() {
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-56" : "w-16"
        } bg-gray-900 text-white flex flex-col transition-all duration-300 shrink-0`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-700">
          <div className="w-8 h-8 rounded-lg bg-violet-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
            A
          </div>
          {sidebarOpen && (
            <span className="font-semibold text-sm tracking-wide truncate">AdminPanel</span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                active === item.id
                  ? "bg-violet-600 text-white"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <span className="text-base shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="truncate">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="m-4 py-2 px-3 rounded-lg bg-gray-800 text-gray-400 hover:text-white text-xs transition"
        >
          {sidebarOpen ? "← Yopish" : "→"}
        </button>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-6 py-3.5 flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-base font-semibold text-gray-800">Bosh sahifa</h1>
            <p className="text-xs text-gray-400">Xush kelibsiz, Admin!</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Qidirish..."
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 w-44 focus:outline-none focus:ring-2 focus:ring-violet-300"
            />
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-semibold text-sm">
                A
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white" />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white border border-gray-100 rounded-xl p-4 space-y-2"
              >
                <p className="text-xs text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-800">{s.value}</p>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${s.color}`}
                >
                  {s.up ? "↑" : "↓"} {s.change}
                </span>
              </div>
            ))}
          </div>

          {/* Chart + Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

            {/* Bar chart */}
            <div className="lg:col-span-2 bg-white border border-gray-100 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-gray-700">Haftalik daromad</p>
                <span className="text-xs text-gray-400">Bu hafta</span>
              </div>
              <div className="flex items-end gap-3 h-36">
                {barData.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-md bg-violet-500 transition-all duration-500"
                      style={{ height: `${val}%` }}
                    />
                    <span className="text-[10px] text-gray-400">{barLabels[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent activity */}
            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <p className="text-sm font-semibold text-gray-700 mb-4">Oxirgi faollik</p>
              <div className="space-y-3">
                {[
                  { msg: "Yangi foydalanuvchi ro'yxatdan o'tdi", time: "2 daqiqa oldin", dot: "bg-emerald-400" },
                  { msg: "Buyurtma #8821 yetkazildi", time: "15 daqiqa oldin", dot: "bg-violet-400" },
                  { msg: "Yangi mahsulot qo'shildi", time: "1 soat oldin", dot: "bg-sky-400" },
                  { msg: "Buyurtma #8817 bekor qilindi", time: "3 soat oldin", dot: "bg-red-400" },
                ].map((a, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${a.dot}`} />
                    <div>
                      <p className="text-xs text-gray-700">{a.msg}</p>
                      <p className="text-[10px] text-gray-400">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Orders table */}
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <p className="text-sm font-semibold text-gray-700">So'nggi buyurtmalar</p>
              <button className="text-xs text-violet-600 hover:underline">Barchasini ko'rish</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wide">
                    <th className="px-5 py-3 text-left font-medium">ID</th>
                    <th className="px-5 py-3 text-left font-medium">Mijoz</th>
                    <th className="px-5 py-3 text-left font-medium">Mahsulot</th>
                    <th className="px-5 py-3 text-left font-medium">Summa</th>
                    <th className="px-5 py-3 text-left font-medium">Holat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 text-gray-400 font-mono text-xs">{o.id}</td>
                      <td className="px-5 py-3 font-medium text-gray-700">{o.user}</td>
                      <td className="px-5 py-3 text-gray-500">{o.product}</td>
                      <td className="px-5 py-3 font-semibold text-gray-800">{o.amount}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle[o.status]}`}
                        >
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
