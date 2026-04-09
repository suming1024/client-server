import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/api'

export default function AddProduct() {

    const [formData, setFormData] = useState({
        productName: '',
        price: ''
    });

    const { productName, price } = formData;
    const navigate = useNavigate(); 

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }     

    const handleSubmit = (e) => {
        e.preventDefault();
        api.post('/products', formData)
        .then(response => {
            console.log('상품이 성공적으로 등록되었습니다:', response.data
            );
            navigate('/products')
        })
        .catch(error => {
            console.error('상품 등록 중 오류 발생:', error);
        }); 
    }

  return (
    <div>
        <h1>상품 등록</h1>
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
                <input type="number" value={price} onChange={handleChange} name="price" required />
            </div>
            <button type="submit">등록</button>
        </form>
    </div>
  )
}   