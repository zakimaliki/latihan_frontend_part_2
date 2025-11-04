import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Detail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState({})
    useEffect(() => {
        axios
        .get(process.env.REACT_APP_API_BACKEND + "products/"+id)
        .then((res) => {
            console.log(res.data.data[0]);
            setProduct(res.data.data[0])
        })
        .catch((err) => {
            console.log(err);
        })
    }, [id])
    return (
        <div>
            <ul>
                <li>Name : {product.name}</li>
                <li>Stock : {product.stock}</li>
                <li>Price : {product.price}</li>
                <li>Photo : {product.photo}</li>
                <li>Description : {product.description}</li>
            </ul>
        </div>
    )
}

export default Detail