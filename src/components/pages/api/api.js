// import { useEffect, useState } from "react"
// import axios from "axios"
//
// export default function Example() {
//     const [data, setData] = useState(null)
//
//     useEffect(() => {
//         axios.get("https://localhost:5173")
//             .then(res => setData(res.data))
//             .catch(err => console.error(err))
//     }, [])
//
//     return (
//         <div>
//             {data ? JSON.stringify(data) : "로딩중..."}
//         </div>
//     )
// }

// import axios from "axios";
//
// const api = axios.create({
//     baseURL:
//         import.meta.env.MODE === "development"
//             ? "/" // 개발 모드에서는 Vite proxy
//             : "https://silvercare-backend.onrender.com", // 배포 시 실제 서버
//     withCredentials: false,
// });
//
// api.interceptors.request.use((config) => {
//     const token = localStorage.getItem("token");
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
// });
//
// const handleError = (err, label = "API 요청") => {
//     const msg = err.response?.data?.message || "서버 요청 실패";
//     console.error(`${label} 실패:`, msg);
//     throw new Error(msg);
// };
//
// export const checkHealth = async () => {
//     try {
//         const res = await api.get("/health");
//         return res.data;
//     } catch (err) {
//         handleError(err, "헬스체크");
//     }
// };
//
// export const sendChatMessage = async (message) => {
//     try {
//         const res = await api.post("/api/chat", { message });
//         return res.data;
//     } catch (err) {
//         handleError(err, "채팅 API");
//     }
// };

// import axios from "axios";
//
// // 개발/배포 환경에 따라 baseURL 자동 분기
// const api = axios.create({
//     baseURL:
//         import.meta.env.MODE === "development"
//             ? "/" // Vite 프록시 사용
//             : "https://silvercare-backend.onrender.com",
//     withCredentials: false, // 필요시 true
// });
//
// // 헬스체크
// export const checkHealth = async () => {
//     try {
//         const res = await api.get("/health");
//         return res.data;
//     } catch (err) {
//         console.error("헬스체크 실패:", err);
//         throw err;
//     }
// };
//
// // 채팅 API
// export const sendChatMessage = async (message) => {
//     try {
//         const res = await api.post("/api/chat", { message });
//         return res.data;
//     } catch (err) {
//         console.error("채팅 API 실패:", err);
//         throw err;
//     }
// };

import axios from "axios";

// ✅ 환경별 baseURL 자동 분기
const baseURL =
    import.meta.env.MODE === "development"
        ? "/" // 개발 시 Vite proxy 사용
        : "https://silvercare-backend.onrender.com"; // 배포 시 실제 서버

const api = axios.create({
    baseURL,
    withCredentials: false, // 쿠키 인증 필요 시 true
});

// ✅ 요청 인터셉터 (토큰 필요 시)
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// ✅ 공통 에러 처리
const handleError = (err, label = "API 요청") => {
    const msg = err.response?.data?.message || err.message || "서버 요청 실패";
    console.error(`${label} 실패:`, msg);
    throw new Error(msg);
};

// ---------------------------
// API 함수
// ---------------------------

// 헬스체크
export const checkHealth = async () => {
    try {
        const res = await api.get("/health");
        return res.data;
    } catch (err) {
        handleError(err, "헬스체크");
    }
};

// 채팅 API
export const sendChatMessage = async (message) => {
    try {
        const res = await api.post("/api/chat", { message });
        return res.data;
    } catch (err) {
        handleError(err, "채팅 API");
    }
};

// 복지 매칭 API
export const getMatch = async (userData) => {
    try {
        const res = await api.post("/api/match", userData);
        return res.data;
    } catch (err) {
        handleError(err, "매칭 API");
    }
};

// FAQ API
export const getFAQ = async () => {
    try {
        const res = await api.get("/api/faq");
        return res.data;
    } catch (err) {
        handleError(err, "FAQ API");
    }
};

// 가이드 API
export const getGuide = async () => {
    try {
        const res = await api.get("/api/guide");
        return res.data;
    } catch (err) {
        handleError(err, "가이드 API");
    }
};

// 기타 API도 동일하게 추가 가능
