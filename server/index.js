import express from 'express'
import mysql from 'mysql2'
import cors from 'cors' 

const app = express()
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176'] // 여러 포트 허용
}))


// mysql 연결
const db = mysql.createConnection({
    host: 'localhost',
    user: 'jsuser',
    password: 'js1234',
    database: 'jsdb'
})

// mysql 연결 확인
db.connect((err)=>{
    if(err){
        console.log("db 연결실패",err);
        return;
        
    }console.log("db 연결됨");
})

app.get('/', (req,res)=>{
    res.send("<h1>Hello~</h1>")
})

//상품목록 조회
app.get('/products',(req,res)=>{
    const sql = "select * from product";
    db.query(sql,(err, results)=>{
        if(err){
            res.send("상품조회중 오류")
            return;
        }
        
        res.json(results); //결과데이타가 제이슨 형식으로 반환
    });
})

//json 요청 본문(body)을 파싱하기 위한 미들웨어-요거 ㄹㅇ 중요
//미들웨어: 요청과 응답 사이에서 처리하는 함수 = express.json()
app.use(express.json())

//상품등록처리 이거 문법달라서 같은 이름도 다르게 쓰임
app.post('/products',(req,res)=>{
    const {productName, price} = req.body;
    // ? - 동적바인딩 기호
    const sql = "insert into product(product_name, price) values(?, ?)"
    db.query(sql, [productName, price], (err, results)=>{
        if(err){
            res.send("상품조회중 오류")
            return;
        }
        res.send("상품등록됨")
    })
})

//상품정보 상세보기
app.get('/products/:id', (req,res) => {
    const productId = req.params.id;
    const sql = " select * from product where id = ? "
    db.query(sql, [productId], (err, results) => {

        res.json(results[0]); //첫번째 결과만 반환
    })
})

//상품 수정
app.put('/products/:id', (req, res) => {
    const productId = req.params.id; //수정할 아이디 가져옴
    const { productName, price } = req.body;
    const sql = "update product set product_name = ?, price=? where id=? "
    db.query(sql, [productName, price, productId], (err, results) => {
        if(err){
            res.send("상품 수정 중 오류")
            return;
        }
        res.send("상품 수정됨")
    })
})

//상품 삭제
app.delete('/products/:id', (req, res)=>{
    const productId = req.params.id; //수정할 아이디 가져옴
    const sql = "delete from product where id = ? "
    db.query(sql, [productId], (err, results) => {
        if(err){
            res.send("상품 삭제 중 오류")
            return;
        }
        res.send("상품 삭제됨")
    })
})


const PORT = 8000
app.listen(PORT, ()=>{
    console.log(`서버실행중...${PORT}`);
    
})
