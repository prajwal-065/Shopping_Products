import React from 'react'
import axios, { Axios } from "axios";
import { useEffect,useState } from 'react';

const  FetchAllUsers =()=> {
    let [users,setUsers] = useState([]);

    let fetchUsers=()=>{
    axios
    .get('https://dummyjson.com/users')
    .then(response => setUsers(response.data.users))
    .catch((error) => console.log(error));
    };
    useEffect(() => {
        fetchUsers();
      }, []);
    
  return (
    <>
    {users.map((user)=>{
        return <div>{user.username}</div>
    })}
    </>
  );
};

export default FetchAllUsers