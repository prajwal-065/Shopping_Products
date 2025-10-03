      import axios from "axios";
      import React, { useEffect, useRef, useState } from "react";
      import { useParams } from "react-router-dom";

      const UpdateProduct = () => {
        let { id } = useParams();

        let [product, setProduct] = useState({});

        let title = useRef();
        let price = useRef();
        let description = useRef();
        let category = useRef();
        let fetchProductById = () => {
          axios
            .get(`https://fakestoreapi.com/products/${id}`)
            .then((response) => {
              setProduct(response.data);
            })
            .catch((error) => console.log(error));
        };
        useEffect(() => {
          fetchProductById();
        }, []);


        let handleSubmit = (e) => {
          e.preventDefault();
          console.log(product, 'before update');

          let updatedProduct = {
            id: product.id,
            title: title.current.value,
            price: price.current.value,
            description: description.current.value,
            category: category.current.value,
          };

          console.log(updatedProduct, 'after update');
          axios
            .put(`https://fakestoreapi.com/products/${id}`+ product.id, updatedProduct)
            .then((response) => {
              console.log(response);
              if (response.status === 200) {
                alert("product updated successfully");
              }
            })
            .catch((error) => alert(error));
        }


        return (
          <>
            <form>
              <input
                type="text"
                placeholder="id"
                defaultValue={product.id}
                readOnly
              />
              <br />
              <br />
              <input
                type="text"
                placeholder="title"
                defaultValue={product.title}
                ref={title}
              />
              <br />
              <br />
              <input
                type="text"
                placeholder="description"
                defaultValue={product.description}
                ref={description}
              />
              <br />
              <br />
              <input
                type="text"
                placeholder="price"
                defaultValue={product.price}
                ref={price}
              />
              <br />
              <br />
              <input
                type="text"
                placeholder="category"
                defaultValue={product.category}
                ref={category}
              />
              <br />
              <br />
              <button onClick={handleSubmit}>Update</button>
            </form>
          </>
        );
      };

      export default UpdateProduct;