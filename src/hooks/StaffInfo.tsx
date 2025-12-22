// // import  axios  from "axios"; 

// // const axiosClient = axios.create({
// //   baseURL: "https://admin-crm.onrender.com/api",
// //   headers: { "Content-Type": "application/json" },
// // });

// //  axiosClient.interceptors.request.use((config) => {
// //   const token = localStorage.getItem("token")
// //   if (token) config.headers.Authorization = `Bearer ${token}`;
// //   return config;
// //  });

// // export default axiosClient;



// import axios from "axios";
// import Cookies from "js-cookie";

// const axiosClient = axios.create({
//   baseURL: import.meta.env.VITE_BASE_URL || "https://admin-crm.onrender.com/api",
//   headers: { 
//     "Content-Type": "application/json" 
//   },
// });

// axiosClient.interceptors.request.use((config) => {
//   const token = Cookies.get("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Response interceptor qo'shish
// axiosClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       // Token muddati o'tgan yoki noto'g'ri
//       Cookies.remove("token");
//       window.location.href = "/login";
//     }
//     return Promise.reject(error);
//   }
// );

// export default axiosClient;