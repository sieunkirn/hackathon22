import { useState } from "react"
import { checkHealth } from "../api/health"

export default function HealthCheck() {
    const [status, setStatus] = useState(null)
    const [error, setError] = useState(null)

    const handleCheck = async () => {
        try {
            const res = await checkHealth()
            // res.data가 { status: "ok" } 형태라고 가정
            setStatus(res.status || "unknown")
            setError(null)
        } catch (e) {
            setStatus(null)
            setError(e.message)
        }
    }

    return (
        <div style={{ padding: "16px" }}>
            <button onClick={handleCheck}>🔌 백엔드 헬스체크</button>
            {status && <p>✅ 서버 상태: {status}</p>}
            {error && <p style={{ color: "red" }}>❌ {error}</p>}
        </div>
    )
}
