import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import ModalCreate from "../components/ModalCreate";
import ModalDelete from "../components/ModalDelete";
import { Link } from 'react-router-dom';

const Dashboard = () => {
      const [products, setProducts] = useState([])
  useEffect(() => {
    axios
      .get(process.env.REACT_APP_API_BACKEND + "products")
      .then((res) => {
        console.log(res.data.data);
        setProducts(res.data.data)
      })
      .catch((err) => {
        console.log(err);
      })
  }, [])
  return (
    <div className="container pt-4">
      <ModalCreate />
      <table className="table">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Stock</th>
            <th scope="col">Price</th>
            <th scope="col">Photo</th>
            <th scope="col">Description</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item, index) => (
            <tr>
              <th scope="row">{index + 1}</th>
              <td>{item.name}</td>
              <td>{item.stock}</td>
              <td>{item.price}</td>
              <td>{item.photo}</td>
              <td>{item.description}</td>
              <td>
                <ModalDelete id={item.id} name={item.name} />
                <Link to={`/dashboard/${item.id}`}>Detail</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>  )
}

export default Dashboard