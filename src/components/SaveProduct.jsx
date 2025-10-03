import axios from 'axios';
import React, { useRef } from 'react'

const SaveProduct = () => {
   let id= useRef();
   let title = useRef();
   let price = useRef();
   let description = useRef(); 
   let handleSubmit = (e) => {
       e.preventDefault();
       let product = {
           id: id.current.value,
           title: title.current.value,
           price: price.current.value,
           description: description.current.value
       };
       axios.post('https://fakestoreapi.com/products',product)
       .then((response) =>{
        console.log(response);
        
        if(response.status===200){
            alert("product saved successfully");
        }
       })
       .catch((error) => console.log(error));
   };
  return (
    <>
    <form>
        <input type="text" placeholder='enter id' ref={id} /><br /><br />
        <input type="text" placeholder='enter title' ref={title} /><br /><br />
        <input type="text" placeholder='enter price' ref={price} /><br /><br />
        <input type="text" placeholder='enter description' ref={description} /><br /><br />
        <button onClick={handleSubmit} className='btn btn-outline-success'>Save</button>
    </form>
    </>
  )
}

export default SaveProduct