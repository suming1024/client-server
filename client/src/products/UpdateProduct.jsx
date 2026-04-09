import React, { use } from 'react'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/api'
import { useNavigate } from 'react-router-dom'  

export default function UpdateProduct() {

    const {id} = useParams();
    const [formData, setFormData] = useState({
        productName: '',
        price: ''
    });
    const { productName, price } = formData;
    const navigate = useNavigate(); 

    useEffect(() => {
        api.get(`/products/${id}`) 
        .then(response => { 
            const product = response.data;// API에서 가져온 상품 정보를 폼 데이터로 설정
            setFormData({
                productName: product.product_name,
                price: product.price
            });
        })
        .catch(error => {
            console.error('상품 정보를 가져오는 중 오류 발생:', error);
        });     
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    const handleSubmit = (e) => {
        e.preventDefault();     
        api.put(`/products/${id}`, formData)
        .then(response => {
            alert('상품이 수정되었습니다.');
            console.log('상품이 성공적으로 수정되었습니다:', response.data);
            navigate(`/products/${id}`);
        })
        .catch(error => {
            console.error('상품 수정 중 오류 발생:', error);
            alert('상품 수정 중 오류가 발생했습니다. 다시 시도해주세요.');
        });     
    }

    // const handleDelete = () => {    
    //     const confirmDelete = window.confirm('정말로 이 상품 수정을 취소하시겠습니까?');
    //     if (!confirmDelete) {
    //         return;
    //     }   
    //     navigate(`/products/${id}`);
    // }


  return (
    <div>
      <h1>상품 수정</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="productName">상품명:</label>
          <input
            type="text"
            name="productName"
            value={productName} 
            onChange={handleChange}
            required
            />
        </div>
        <div>
          <label htmlFor="price">가격:</label>
          <input
            type="number"
            name="price"
            value={price} 
            onChange={handleChange}
            required
            />
        </div>
        <button onClick={handleSubmit}>수정</button>{` `}
        {/* <button onClick={handleDelete}>취소</button> */}
      </form>
    </div>
  )
}   