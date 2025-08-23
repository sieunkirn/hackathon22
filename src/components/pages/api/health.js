// // Vercel Serverless Function (Next.js API Route)
// export default async function handler(req, res) {
//     try {
//         const response = await fetch("https://silvercare-backend.onrender.com/health");
//         const data = await response.json();
//
//         res.status(200).json(data);
//     } catch (error) {
//         console.error("백엔드 프록시 에러:", error);
//         res.status(500).json({ error: "백엔드 호출 실패" });
//     }
// }

// import { useState } from 'react'
// import { checkHealth } from '../api/health'
//
// export default function HealthCheck() {
//     const [status, setStatus] = useState(null)
//     const [error, setError] = useState(null)
//
//     const handleCheck = async () => {
//         try {
//             const res = await checkHealth()
//             setStatus(res.status)   // 예: "ok"
//             setError(null)
//         } catch (e) {
//             setStatus(null)
//             setError(e.message)
//         }
//     }
//
//     return (
//         <div>
//             <button onClick={handleCheck}>🔌 백엔드 헬스체크</button>
//             {status && <p>✅ 서버 상태: {status}</p>}
//             {error && <p style={{ color: 'red' }}>❌ {error}</p>}
//         </div>
//     )
// }
//
//

import axios from "axios"

// 백엔드 주소 (ngrok나 render 주소)
const BASE_URL = "https://d32cc7c8eb4b.ngrok-free.app"
// const BASE_URL = "https://silvercare-backend.onrender.com"

// 헬스 체크 API
export async function checkHealth() {
    try {
        const res = await axios.get(`${BASE_URL}/health`, {
            withCredentials: false, // 쿠키 필요 없으면 false
        })
        return res.data  // 백엔드에서 { status: "ok" } 이런식으로 내려줄 거라고 가정
    } catch (err) {
        throw new Error(err.response?.data?.message || err.message)
    }
}
