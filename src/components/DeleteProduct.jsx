import axios from 'axios';
import React, { useRef } from 'react'

const DeleteProduct = () => {
    let id=useRef();
    let deleteProductByID = (e) => {
        e.preventDefault();
      let productId = id.current.value;
        if (productId === "") {
            alert("enter product id");  
          
        }
        else {
            axios.delete(`https://fakestoreapi.com/products/${productId}`)
            .then((response) =>{ console.log(response.data);
                alert("product deleted successfully");
            })
            .catch((error) => console.log(error));
        }
    }
  return (
    <>
    <form >
        <input type="text" placeholder='enter id to delete' ref={id} />
        <button onClick={deleteProductByID}>Delete</button>
    </form>
    </>
  )
}

export default DeleteProduct