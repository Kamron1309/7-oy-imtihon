// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


// import React from 'react';
// import AdminCRM from './AdminCRM';
// import './index.css';

// function App() {
//   return (
//     <div className="App">
//       <AdminCRM />
//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import { Layout } from "antd";
// import Sidebar from "./components/layout/Sidebar";
// import AppHeader from "./components/layout/Header";
// import Dashboard from "./pages/AdminCRM";
// import Messages from "./pages/Messages";
// import Login from "./components/login/index";
// import Dashboard from "./pages/adminlar";
// import Dashboard from "./pages/guruhlar";
// import Dashboard from "./pages/kurslar";
// import Dashboard from "./pages/menagerlar";
// import Dashboard from "./pages/ustozlar";
// import Dashboard from "./pages/studentlar";
// import Dashboard from "./pages/Payments";
// import Profile from "./pages/Profile";


// // import Dashboard from './pages/Dashboard';

// const { Content } = Layout;

// type Page = "dashboard" | "messages";

// const App: React.FC = () => {
//   const [collapsed, setCollapsed] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [currentPage, setCurrentPage] = useState<Page>("dashboard");

//   if (!isLoggedIn) {
//     return <Login onLogin={() => setIsLoggedIn(true)} />;
//   }

//   const renderPage = () => {
//     switch (currentPage) {
//       case "dashboard": return <Dashboard />;
//       case "messages": return <Messages />;
//       default: return <Dashboard />;
//     }
//   };

//   return (
//     <Layout className="min-h-screen">
//       <Sidebar collapsed={collapsed} setCurrentPage={setCurrentPage} />
//       <Layout className={`${collapsed ? "ml-20" : "ml-64"} transition-all duration-300`}>
//         <AppHeader collapsed={collapsed} setCollapsed={setCollapsed} />
//         <Content className="m-4 p-6 bg-white rounded-lg shadow-sm min-h-[80vh]">
//           {renderPage()}
//         </Content>
//       </Layout>
//     </Layout>
//   );
// };

// export default App;



// import React, { useState } from "react";
// import { Layout } from "antd";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import Sidebar from "./components/layout/Sidebar";
// import AppHeader from "./components/layout/Header";
// import Dashboard from "./pages/AdminCRM";
// import Messages from "./pages/Messages";
// import Login from "./components/login";
// import Admins from "./pages/Adminlar";
// import Groups from "./pages/Groups";
// import Courses from "./pages/Courses";
// import Managers from "./pages/Menagerlar";
// import Teachers from "./pages/Teachers";
// import Students from "./pages/Students";
// import Payments from "./pages/Payment";
// import Profile from "./pages/Profile";
// import Settings from "./pages/Settings";
// import Cookies from 'js-cookie';

// const { Content } = Layout;

// // Protected Route component
// const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const token = Cookies.get('token');
//   return token ? <>{children}</> : <Navigate to="/login" replace />;
// };

// const App: React.FC = () => {
//   const [collapsed, setCollapsed] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(!!Cookies.get('token'));

//   if (!isLoggedIn) {
//     return (
//       <Router>
//         <Routes>
//           <Route 
//             path="/login" 
//             element={<Login onLoginSuccess={() => setIsLoggedIn(true)} />} 
//           />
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
//               <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
//               <Route path="/admins" element={<ProtectedRoute><Admins /></ProtectedRoute>} />
//               <Route path="/managers" element={<ProtectedRoute><Managers /></ProtectedRoute>} />
//               <Route path="/teachers" element={<ProtectedRoute><Teachers /></ProtectedRoute>} />
//               <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
//               <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
//               <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
//               <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
//               <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
//               <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
//               <Route path="*" element={<Navigate to="/" replace />} />
//             </Routes>
//           </Content>
//         </Layout>
//       </Layout>
//     </Router>
//   );
// };

// export default App;



import React, { useState } from "react";
import { Layout } from "antd";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import AppHeader from "./components/layout/Header";
import Dashboard from "./pages/AdminCRM";
// import Messages from "./pages/Messages";
import Login from "./components/login";
import Admins from "./pages/adminlar";
import Groups from "./pages/guruhlar";
import Courses from "./pages/kurslar";
import Managers from "./pages/menagerlar";
import Teachers from "./pages/ustozlar";
import Students from "./pages/studentlar";
import Payments from "./pages/payment";
import Profile from "./pages/profile";

const { Content } = Layout;

// Cookie utility - localStorage asosida
const Cookies = {
  get: (name: string): string | undefined => {
    if (typeof window === 'undefined') return undefined;
    return localStorage.getItem(name) || undefined;
  },
  set: (name: string, value: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(name, value);
  },
  remove: (name: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(name);
  }
};

// Protected Route component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = Cookies.get('token');
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!Cookies.get('token'));

  if (!isLoggedIn) {
    return (
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={<Login onLoginSuccess={() => setIsLoggedIn(true)} />} 
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Layout className="min-h-screen">
        <Sidebar collapsed={collapsed} />
        <Layout className={`${collapsed ? "ml-20" : "ml-64"} transition-all duration-300`}>
          <AppHeader collapsed={collapsed} setCollapsed={setCollapsed} />
          <Content className="m-4 p-6 bg-white rounded-lg shadow-sm min-h-[80vh]">
            <Routes>
              <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/admins" element={<ProtectedRoute><Admins /></ProtectedRoute>} />
              <Route path="/managers" element={<ProtectedRoute><Managers /></ProtectedRoute>} />
              <Route path="/teachers" element={<ProtectedRoute><Teachers /></ProtectedRoute>} />
              <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
              <Route path="/groups" element={<ProtectedRoute><Groups /></ProtectedRoute>} />
              <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
              <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
};

export default App;