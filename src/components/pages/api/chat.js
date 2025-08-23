import axios from 'axios'

export const sendChat = async (message) => {
    try {
        const res = await axios.post('/api/chat', { message }) // 프록시 덕분에 /api 로 호출
        console.log('Chat API 응답:', res.data)
        return res.data
    } catch (err) {
        console.error('Chat API 에러:', err)
        throw err
    }
}
