// // import axios from "axios";
// // import Cookies from "js-cookie";

// // interface AxiosType {
// //   url: string;
// //   method?: "GET" | "POST" | "PUT" | "DELETE";
// //   params?: object;
// //   body?: object;
// //   headers?: object;
// // }

// // export const useAxios = () => {
// //   const request = async ({ 
// //     url, 
// //     method = "GET", 
// //     params, 
// //     body, 
// //     headers 
// //   }: AxiosType) => {
// //     try {
// //       const response = await axios({
// //         url: `${import.meta.env.VITE_BASE_URL}/${url}`,
// //         method,
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${Cookies.get("token")}`,
// //           ...headers,
// //         },
// //         data: body,
// //         params: {
// //           ...params,
// //         },
// //       });
      
// //       return response.data;
// //     } catch (error: any) {
// //       console.error("API Error:", error);
// //       throw error;
// //     }
// //   };

// //   return request;
// // };


// // import axios from "axios";
// // import Cookies from "js-cookie";

// // interface AxiosType {
// //   url: string;
// //   method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
// //   params?: object;
// //   body?: object;
// //   headers?: object;
// // }

// // export const useAxios = () => {
// //   const request = async ({ 
// //     url, 
// //     method = "GET", 
// //     params, 
// //     body, 
// //     headers 
// //   }: AxiosType) => {
// //     try {
// //       const response = await axios({
// //         url: `${import.meta.env.VITE_BASE_URL}/${url}`,
// //         method,
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${Cookies.get("token")}`,
// //           ...headers,
// //         },
// //         data: body,
// //         params: {
// //           ...params,
// //         },
// //       });
      
// //       return response.data;
// //     } catch (error: any) {
// //       console.error("API Error:", error);
// //       throw error;
// //     }
// //   };

// //   return request;
// // };



// // import axios from "axios";
// // import Cookies from "js-cookie";

// // interface AxiosType {
// //   url: string;
// //   method?: "GET" | "POST" | "PUT" | "DELETE";
// //   params?: object;
// //   body?: object;
// //   headers?: object;
// // }

// // export const useAxios = () => {
// //   const request = async ({ 
// //     url, 
// //     method = "GET", 
// //     params, 
// //     body, 
// //     headers 
// //   }: AxiosType) => {
// //     try {
// //       const response = await axios({
// //         url: `${import.meta.env.VITE_BASE_URL}/${url}`,
// //         method,
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${Cookies.get("token")}`,
// //           ...headers,
// //         },
// //         data: body,
// //         params: {
// //           ...params,
// //         },
// //       });
      
// //       return response.data;
// //     } catch (error: any) {
// //       console.error("API Error:", error);
// //       throw error;
// //     }
// //   };

// //   return request;
// // };
// // import { useAxios } from './your-axios-file';

// // const StaffInfo = () => {
// //   const axiosRequest = useAxios();

// //   const getStaffInfo = async () => {
// //     try {
// //       const response = await axiosRequest({
// //         url: 'api/staff/info/68061341840d7eaba2f5481f',
// //         method: 'GET'
// //       });
      
// //       console.log('Staff ma\'lumotlari:', response);
// //       return response;
// //     } catch (error) {
// //       console.error('Xatolik:', error);
// //     }
// //   };

// //   // Component yuklanganida chaqirish
// //   // useEffect(() => {
// //   //   getStaffInfo();
// //   // }, []);
// // };


// // // src/hooks/useAxios.ts
// // import axios from "axios";
// // import Cookies from "js-cookie";

// // interface AxiosType {
// //   url: string;
// //   method?: "GET" | "POST" | "PUT" | "DELETE";
// //   params?: object;
// //   body?: object;
// //   headers?: object;
// // }

// // export const useAxios = () => {
// //   const request = async ({ 
// //     url, 
// //     method = "GET", 
// //     params, 
// //     body, 
// //     headers 
// //   }: AxiosType) => {
// //     try {
// //       const response = await axios({
// //         url: `${import.meta.env.VITE_BASE_URL}/${url}`,
// //         method,
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${Cookies.get("token")}`,
// //           ...headers,
// //         },
// //         data: body,
// //         params: {
// //           ...params,
// //         },
// //       });
      
// //       return response.data;
// //     } catch (error: any) {
// //       console.error("API Error:", error);
// //       throw error;
// //     }
// //   };

// //   return request;
// // };



// import axios from "axios";
// import Cookies from "js-cookie";

// interface AxiosType {
//   url: string;
//   method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
//   params?: object;
//   body?: object;
//   headers?: object;
// }

// export const useAxios = () => {
//   const request = async ({ 
//     url, 
//     method = "GET", 
//     params, 
//     body, 
//     headers 
//   }: AxiosType) => {
//     try {
//       const token = Cookies.get("token");
      
//       const response = await axios({
//         url: `${import.meta.env.VITE_BASE_URL}/${url}`,
//         method,
//         headers: {
//           "Content-Type": "application/json",
//           ...(token && { Authorization: `Bearer ${token}` }),
//           ...headers,
//         },
//         data: body,
//         params,
//       });
      
//       return response;
//     } catch (error: any) {
//       console.error("API Error:", error);
//       throw error;
//     }
//   };

//   return request;
// };