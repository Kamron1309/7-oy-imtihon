// // import React, { useState } from "react";
// // import { Layout } from "antd";
// // import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// // import Sidebar from "./components/layout/Sidebar";
// // import AppHeader from "./components/layout/Header";
// // import StaffInfo  from "./hooks/StaffInfo";
// // import Dashboard from "./pages/AdminCRM";
// // import Login from "./components/login";
// // import Admins from "./pages/adminlar";
// // import Groups from "./pages/guruhlar";
// // import Courses from "./pages/kurslar";
// // import Managers from "./pages/menagerlar";
// // import Teachers from "./pages/ustozlar";
// // import Students from "./pages/studentlar";
// // import Payments from "./pages/payment";
// // import Profile from "./pages/profile";

// // const { Content } = Layout;

// // // Cookie utility - localStorage asosida
// // const Cookies = {
// //   get: (name: string): string | undefined => {
// //     if (typeof window === 'undefined') return undefined;
// //     return localStorage.getItem(name) || undefined;
// //   },
// //   set: (name: string, value: string): void => {
// //     if (typeof window === 'undefined') return;
// //     localStorage.setItem(name, value);
// //   },
// //   remove: (name: string): void => {
// //     if (typeof window === 'undefined') return;
// //     localStorage.removeItem(name);
// //   }
// // };

// // // Protected Route component
// // const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
// //   const token = Cookies.get('token');
// //   return token ? <>{children}</> : <Navigate to="" replace />;
// // };

// // const App: React.FC = () => {
// //   const [collapsed, setCollapsed] = useState(false);
// //   const [isLoggedIn, setIsLoggedIn] = useState(!!Cookies.get('token'));

// //   if (!isLoggedIn) {
// //     return (
// //       <Router>
// //         <Routes>
// //           <Route 
// //             path="/login" 
// //             element={<Login onLoginSuccess={() => setIsLoggedIn(true)} />} 
// //           />
// //           <Route path="*" element={<Navigate to="/login" replace />} />
// //         </Routes>
// //       </Router>
// //     );
// //   }

// //   return (
// //     <Router>
// //       <Layout className="min-h-screen">
// //         <Sidebar collapsed={collapsed} />
// //         <Layout className={`${collapsed ? "ml-20" : "ml-64"} transition-all duration-300`}>
// //           <AppHeader collapsed={collapsed} setCollapsed={setCollapsed} />
// //           <Content className="m-4 p-6 bg-white rounded-lg shadow-sm min-h-[80vh]">
// //             <Routes>
// //               <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
// //               <Route path="/admins" element={<ProtectedRoute><Admins /></ProtectedRoute>} />
// //               <Route path="/managers" element={<ProtectedRoute><Managers /></ProtectedRoute>} />
// //               <Route path="/teachers" element={<ProtectedRoute><Teachers /></ProtectedRoute>} />
// //               <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
// //               <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
// //               <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
// //               <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
// //               <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
// //               <Route path="*" element={<Navigate to="/" replace />} />
// //             </Routes>
// //           </Content>
// //         </Layout>
// //       </Layout>
// //     </Router>
// //   );
// // };

// // export default App;



// import React, { useState } from "react";
// import { Layout } from "antd";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import Sidebar from "./components/layout/Sidebar";
// import AppHeader from "./components/layout/Header";
// import StaffInfo from "./hooks/StaffInfo";
// import Dashboard from "./pages/adminlar";
// import Login from "./components/login";
// import Admins from "./pages/adminlar";
// import Groups from "./pages/guruhlar";
// import Courses from "./pages/kurslar";
// import Managers from "./pages/menagerlar";
// import Teachers from "./pages/ustozlar";
// import Students from "./pages/studentlar";
// import Payments from "./pages/payment";
// import Profile from "./pages/profile";

// const { Content } = Layout;

// // Cookie utility (localStorage asosida)
// const Cookies = {
//   get: (name: string): string | undefined => {
//     if (typeof window === "undefined") return undefined;
//     return localStorage.getItem(name) || undefined;
//   },
//   set: (name: string, value: string): void => {
//     if (typeof window === "undefined") return;
//     localStorage.setItem(name, value);
//   },
//   remove: (name: string): void => {
//     if (typeof window === "undefined") return;
//     localStorage.removeItem(name);
//   },
// };

// // Protected Route component
// const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const token = Cookies.get("token");
//   return token ? <>{children}</> : <Navigate to="" replace />;
// };

// const App: React.FC = () => {
//   const [collapsed, setCollapsed] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(!!Cookies.get("token"));

//   if (!isLoggedIn) {
//     return (
//       <Router>
//         <Routes>
//           <Route path="/login" element={<Login onLoginSuccess={() => setIsLoggedIn(true)} />} />
//           <Route path="*" element={<Navigate to="/login" replace />} />
//         </Routes>
//       </Router>
//     );
//   }

//   return (
//     <Router>
//       <Layout className="min-h-screen">
//         <Sidebar collapsed={collapsed} />
//         <Layout className={`${collapsed ? "ml-20" : "ml-64"} transition-all duration-300`}>
//           <AppHeader collapsed={collapsed} setCollapsed={setCollapsed} />
//           <Content className="m-4 p-6 bg-white rounded-lg shadow-sm min-h-[80vh]">
//             <Routes>
//               <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
//               <Route path="/admins" element={<ProtectedRoute><Admins /></ProtectedRoute>} />
//               <Route path="/managers" element={<ProtectedRoute><Managers /></ProtectedRoute>} />
//               <Route path="/teachers" element={<ProtectedRoute><Teachers /></ProtectedRoute>} />
//               <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
//               <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
//               <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
//               <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
//               <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
//               {/* Qo‘shimcha sahifa */}
//               <Route path="/staff-info" element={<ProtectedRoute><StaffInfo /></ProtectedRoute>} />
//               <Route path="*" element={<Navigate to="/" replace />} />
//             </Routes>
//           </Content>
//         </Layout>
//       </Layout>
//     </Router>
//   );
// };

// export default App;



import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard";
import Managers from "./pages/Managers";
import Admins from "./pages/Admins";
import Teachers from "./pages/Teachers";
import Students from "./pages/Students";
import Groups from "./pages/Groups";
import Courses from "./pages/Courses";
import Payment from "./pages/Payment";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import Exit from "./pages/Exit";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/" element={<ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>} />
      <Route path="/managers" element={<ProtectedRoute><Layout><Managers /></Layout></ProtectedRoute>} />
      <Route path="/admins" element={<ProtectedRoute><Layout><Admins /></Layout></ProtectedRoute>} />
      <Route path="/teachers" element={<ProtectedRoute><Layout><Teachers /></Layout></ProtectedRoute>} />
      <Route path="/students" element={<ProtectedRoute><Layout><Students /></Layout></ProtectedRoute>} />
      <Route path="/groups" element={<ProtectedRoute><Layout><Groups /></Layout></ProtectedRoute>} />
      <Route path="/courses" element={<ProtectedRoute><Layout><Courses /></Layout></ProtectedRoute>} />
      <Route path="/payment" element={<ProtectedRoute><Layout><Payment /></Layout></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Layout><Settings /></Layout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Layout><Profile /></Layout></ProtectedRoute>} />
      <Route path="/Exit" element={<ProtectedRoute><Layout><Exit /></Layout></ProtectedRoute>} />
    </Routes>
  );
}
export default App;