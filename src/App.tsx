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

import React, { useState } from "react";
import { Layout } from "antd";
import Sidebar from "./components/layout/Sidebar";
import AppHeader from "./components/layout/Header";
import Dashboard from "./pages/Dashboard";
import Messages from "./pages/Messages";
import Login from "./components/login/index";

const { Content } = Layout;

type Page = "dashboard" | "messages";

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard": return <Dashboard />;
      case "messages": return <Messages />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout className="min-h-screen">
      <Sidebar collapsed={collapsed} setCurrentPage={setCurrentPage} />
      <Layout className={`${collapsed ? "ml-20" : "ml-64"} transition-all duration-300`}>
        <AppHeader collapsed={collapsed} setCollapsed={setCollapsed} />
        <Content className="m-4 p-6 bg-white rounded-lg shadow-sm min-h-[80vh]">
          {renderPage()}
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;
