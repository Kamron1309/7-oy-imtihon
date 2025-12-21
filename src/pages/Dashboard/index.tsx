// import React from "react";
// import Progress from "../../components/ui/progress";
// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// const salesData = [
//   { day: "Mon", sales: 120 },
//   { day: "Tue", sales: 200 },
//   { day: "Wed", sales: 150 },
//   { day: "Thu", sales: 300 },
//   { day: "Fri", sales: 250 },
//   { day: "Sat", sales: 220 }, 
//   { day: "Sun", sales: 180 },
// ];

// const Dashboard: React.FC = () => {
//   return (
//     <div className="min-h-screen p-8 bg-gradient-to-b from-gray-50 to-gray-100 space-y-8">
//       <h1 className="text-4xl font-bold text-gray-800">📊 Admin Dashboard</h1>

      
//       <div className="bg-white rounded-3xl shadow-xl p-6">
//         <h2 className="text-2xl font-semibold mb-6 text-gray-700">Haftalik Sotuvlar</h2>
//         <ResponsiveContainer width="100%" height={300}>
//           <LineChart data={salesData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
//             <XAxis dataKey="day" stroke="#9CA3AF" />
//             <YAxis stroke="#9CA3AF" />
//             <Tooltip contentStyle={{ backgroundColor: "#F9FAFB", borderRadius: 8 }} />
//             <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={3} dot={{ r: 5, fill: "#3B82F6" }} />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>

//       <div className="bg-white rounded-3xl shadow-xl p-6 space-y-4">
//         <h2 className="text-2xl font-semibold text-gray-700">Maqsadga erishish</h2>
//         <p className="text-gray-500">Hozirgi rejani 73% bajarildi</p>
//         <Progress value={73} />
//       </div>
      
//     </div>
//   );
// };

// export default Dashboard;


import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Progress from "../../components/ui/progress";

const salesData = [
  { day: "Du", sales: 120 },
  { day: "Se", sales: 200 },
  { day: "Ch", sales: 150 },
  { day: "Pa", sales: 300 },
  { day: "Ju", sales: 250 },
  { day: "Sh", sales: 220 },
  { day: "Ya", sales: 180 },
];

const stats = [
  { title: "Jami Studentlar", value: "1,248", icon: "🎓" },
  { title: "Faol Kurslar", value: "24", icon: "📚" },
  { title: "Oylik Daromad", value: "12.4 mln", icon: "💰" },
  { title: "Faol Guruhlar", value: "36", icon: "👥" },
];

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen p-6 space-y-8 bg-gray-50">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">📊 Dashboard</h1>
        <p className="text-gray-500">Admin boshqaruv paneli</p>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between"
          >
            <div>
              <p className="text-gray-500 text-sm">{item.title}</p>
              <h2 className="text-2xl font-bold text-gray-800">
                {item.value}
              </h2>
            </div>
            <div className="text-3xl">{item.icon}</div>
          </div>
        ))}
      </div>

      {/* CHART + PROGRESS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LINE CHART */}
        <div className="bg-white rounded-2xl shadow-md p-6 lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">
            📈 Haftalik Sotuvlar
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* PROGRESS */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-center">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            🎯 Oylik Reja
          </h2>
          <p className="text-gray-500 mb-4">
            Hozirda reja 73% bajarildi
          </p>
          <Progress value={73} />
        </div>
      </div>

      {/* ACTIVITY */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          🕒 So‘nggi faoliyatlar
        </h2>
        <ul className="space-y-3 text-gray-600">
          <li>✅ Yangi student qo‘shildi</li>
          <li>💰 To‘lov qabul qilindi</li>
          <li>👥 Yangi guruh ochildi</li>
          <li>📚 Yangi kurs yaratildi</li>
        </ul>
      </div>

    </div>
  );
};

export default Dashboard;
