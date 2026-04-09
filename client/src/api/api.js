import axios from 'axios';
    
const api = axios.create({
  baseURL: 'http://localhost:8000' // 서버의 API 엔드포인트 URL
});

export default api;