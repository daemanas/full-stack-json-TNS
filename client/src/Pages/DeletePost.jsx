import PostList from "./PostList";
import React, { useEffect, useState } from 'react';
const DeletePost = async (id) =>{
    try {
        const  responce = await 
        fetch(`http://localhost:5000/api/posts/${id}`,{ 
            method:"DELETE",
        })
        const data = await responce.json();
        if (data.success) {
            alert("post delete successfull")
            getPosts();
        }
    } catch (error) {
        console.log("error deleting", error)
    }
}

export default DeletePost