// // import { useMutation } from "react-query";
// // import { useAxios } from "../useAxios";
// // import toast from "react-hot-toast";
// // import { useNavigate } from "react-router-dom";
// // import Cookies from "js-cookie";

// // interface LoginData {
// //   email: string;
// //   password: string;
// // }

// // export const useLoginMutation = () => {
// //   const axios = useAxios();
// //   const navigate = useNavigate();

// //   return useMutation({
// //     mutationKey: ["login"],
// //     mutationFn: (data: LoginData) =>
// //       axios({ url: "api/auth/sign-in", body: data, method: "POST" }),
// //     onSuccess: (response: any) => {
// //       // API response ni tekshirish: token qayerda keladi
// //       const token = response?.token || response?.data?.token;

// //       if (token) {
// //         // Tokenni cookies ga yozish
// //         Cookies.set("token", token, { expires: 7 }); // 7 kun saqlanadi
// //         toast.success("Dashboardga xush kelibsiz!");
// //         navigate("/"); // Dashboardga yo'naltirish
// //       } else {
// //         toast.error("Token topilmadi!");
// //       }
// //     },
// //     onError: (error: any) => {
// //       const message = error?.response?.data?.message || "Email yoki parol noto'g'ri!";
// //       toast.error(message);
// //       console.error(error);
// //     },
// //   });
// // };


// // import { useMutation } from "@tanstack/react-query";
// // import { useAxios } from "../useAxios";
// // import toast from "react-hot-toast";
// // import { useNavigate } from "react-router-dom";
// // import Cookies from "js-cookie";

// // interface LoginData {
// //   email: string;
// //   password: string;
// // }

// // export const useLoginMutation = () => {
// //   const axios = useAxios();
// //   const navigate = useNavigate();

// //   return useMutation({
// //     mutationKey: ["login"],
// //     mutationFn: (data: LoginData) =>
// //       axios({ url: "api/auth/sign-in", body: data, method: "POST" }),
// //     onSuccess: (response: any) => {
// //       // API response ni tekshirish: token qayerda keladi
// //       const token = response?.token || response?.data?.token;

// //       if (token) {
// //         Cookies.set("token", token, { expires: 7 }); // 7 kun saqlanadi
// //         toast.success("Dashboardga xush kelibsiz!");
// //         navigate("/"); // Dashboardga yo'naltirish
// //       } else {
// //         toast.error("Token topilmadi!");
// //       }
// //     },
// //     onError: (error: any) => {
// //       const message = error?.response?.data?.message || "Email yoki parol noto'g'ri!";
// //       toast.error(message);
// //       console.error(error);
// //     },
// //   });
// // };



// import { useMutation } from "@tanstack/react-query";
// import { useAxios } from "../useAxios";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import Cookies from "js-cookie";

// interface LoginData {
//   email: string;
//   password: string;
// }

// interface LoginResponse {
//   token?: string;
//   data?: {
//     token?: string;
//   };
//   message?: string;
// }

// export const useLoginMutation = () => {
//   const axios = useAxios();
//   const navigate = useNavigate();

//   return useMutation({
//     mutationKey: ["login"],
//     mutationFn: async (data: LoginData) => {
//       const response = await axios({ 
//         url: "api/auth/sign-in", 
//         body: data, 
//         method: "POST" 
//       });
//       return response.data;
//     },
//     onSuccess: (response: LoginResponse) => {
//       // Token qidirish: bir nechta mumkin bo'lgan joylarda
//       const token = response?.token || response?.data?.token;

//       if (token) {
//         // Token ni saqlash
//         Cookies.set("token", token, { 
//           expires: 7, // 7 kun
//           secure: true,
//           sameSite: 'strict'
//         });
        
//         toast.success("Dashboardga xush kelibsiz!");
//         navigate("/", { replace: true });
//       } else {
//         console.warn("Token topilmadi. Response:", response);
//         toast.error("Tizimga kirishda xatolik! Iltimos, qaytadan urinib ko'ring.");
//       }
//     },
//     onError: (error: any) => {
//       const message = error?.response?.data?.message 
//         || error?.message 
//         || "Tizimga kirishda xatolik!";
      
//       toast.error(message);
//       console.error("Login error:", error);
//     },
//   });
// };