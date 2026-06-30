// // src/api/api.js
// import axios from "axios"

// const api = axios.create({
//   baseURL: "http://localhost:5000/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// })

// // Add token to requests - USING THE CORRECT KEY 'token'
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token") // Changed from "gwms_token" to "token"
  
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`
//   }
  
//   return config
// })

// // Handle token expiration
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem("token")
//       localStorage.removeItem("gwms_user")
//       localStorage.removeItem("gwms_admin")
//       localStorage.removeItem("name")
//       localStorage.removeItem("role")
//       window.location.href = "/login"
//     }
//     return Promise.reject(error)
//   },
// )

// export default api