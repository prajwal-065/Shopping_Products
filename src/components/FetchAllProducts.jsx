import React, { useEffect, useState } from "react";
import '../styles/FetchAllProducts.css'
import axios, { Axios } from "axios";
import { Link } from "react-router-dom";


const FetchAllProducts = () => {
  let [products, setProducts] = useState([]);
//   let fetchProducts = () => {
//     fetch("https://fakestoreapi.com/products")
//       .then((response) => response.json())
//       .then((data) => setProducts(data))
//       .catch((error) => console.log(error));
//   };
let fetchProducts=()=>{
    axios.get("https://fakestoreapi.com/products")
    .then((response)=>setProducts(response.data))
    .catch((error) => console.log(error));
}
  useEffect(() => {
    fetchProducts();
  }, []);

  return ( 
  <>
  <div className="container">
  {products.map((product) => {
    return <div className="card">
        <img src={product.image} alt={product.title}/>
        <h3>{product.title.slice(0,20)}</h3>
        <p className="cost">${product.price}</p>
        <p className="category">{product.category}</p>
        <div>
          <Link to={`/updateProduct/${product.id}`} className="btn btn-outline-primary" >UPDATE</Link>
          <Link className="btn btn-outline-danger" >DELETE</Link>
        </div>
        </div>;
    })
  }
  </div>
  </>
  );
};

export default FetchAllProducts;
