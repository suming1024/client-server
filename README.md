## 웹 서버 만들기
### server
- 비동기처리: cors
    npm i cors
    app.use(cors(
    origin: 'http://localhost:5173' // 클라이언트의 URL로 변경
))

### client
- 비동기처리: axios
    npm i axios
- const api = axios.create({
    baseURL: 'http://localhost:8000/api'
})
- 시간 포맷 변경: dayjs
    npm i dayjs