import React from 'react'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/api'
import { useNavigate } from 'react-router-dom'

export default function ProductInfo() {

    const {id} = useParams();
    const [product, setProduct] = useState(null);   
    const navigate = useNavigate();

    useEffect(() => {
        // API 호출하여 상품 정보 가져오기
        api.get(`/products/${id}`) 
        .then(response => {
            setProduct(response.data);
        })
        .catch(error => {
            console.error('상품 정보를 가져오는 중 오류 발생:', error);
        }); 
    }, [id]);

  return (
    <div>
        <h1>상품 정보</h1>
        {product ? (
            <div>
                <p><strong>상품명:</strong> {product.product_name}</p>   
                <p><strong>가격:</strong> {product.price}</p>        
                <p><strong>등록일:</strong> {product.created_at}</p>        
            </div>
        ) : (
            <p>상품 정보를 불러오는 중...</p>
        )}      
        <div>
            <button onClick={()=>{navigate('/products')}}>돌아가기</button>{` `}
            <button onClick={()=>{
                api.delete(`/products/${id}`)
                .then(response => {
                    //찐 삭제할건지 물어봄
                    const confirmDelete = window.confirm('정말로 이 상품을 삭제하시겠습니까?');
                    if (!confirmDelete) {
                        return;
                    }

                    console.log('상품이 성공적으로 삭제되었습니다:', response.data);
                    navigate('/products');
                    alert('상품이 삭제되었습니다.');
                })
                .catch(error => {
                    console.error('상품 삭제 중 오류 발생:', error);
                });
            }}>삭제</button>{` `}
            <button onClick={()=>{
                navigate(`/products/update/${id}`);
            }}>수정</button>
        </div>
    </div>
  )
}   