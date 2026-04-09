import { useEffect, useState } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';

export default function ProductList() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get('/products')
        .then(response => {
            setProducts(response.data);
        })
        .catch(error => {
            console.error('상품 목록을 가져오는 중 오류 발생:', error);
        }); 
    },[]);

  return (
    <div>
      <h1>상품 목록</h1>
      <table>
        <thead>
          <tr>
            <th>번호</th>
            <th>상품명</th>
            <th>가격</th>
            <th>등록일</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>
                  {product.id}
              </td>
              <td>
                <Link to={`/products/${product.id}`}>{product.product_name}</Link>
              </td>
              <td>{product.price}</td>
              <td>{dayjs(product.created_at).format('YYYY-MM-DD HH:mm:ss')}</td> 
            </tr>
          ))}    
        </tbody>
      </table>
    </div>
  )
}   