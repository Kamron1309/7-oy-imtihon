// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App.tsx';
// import './index.css';
// import '@ant-design/v5-patch-for-react-19';
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// // import ProviderConf from "./routes/provider";

// // React Query clientini yaratish
// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       refetchOnWindowFocus: false, // oyna fokuslanganda qayta so'rov yubormaslik
//       retry: 1, // muvaffaqiyatsiz so'rovlarni qayta urinish soni
//       staleTime: 5 * 60 * 1000, // 5 minut
//     },
//   },
// });

// ReactDOM.createRoot(document.getElementById('root')!).render(
//   <React.StrictMode>
//     <QueryClientProvider client={queryClient}>
//       <App />
//     </QueryClientProvider>
//   </React.StrictMode>,
// );


import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ThemeProviderWrapper } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ThemeProviderWrapper>
          <App />
        </ThemeProviderWrapper>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);