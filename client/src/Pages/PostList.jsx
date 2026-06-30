import DeletePost from "./DeletePost";
import Post from "./Post"
import React, { useEffect, useState } from 'react';

const PostList = () => {
    const [forms, setForms] = useState([]);

        const getPosts = () => {
        fetch("http://localhost:5000/api/posts")
            .then((res) => res.json())
            .then((data) => {
                setForms(data);
            });
    };

    useEffect(() => {
        getPosts();

    }, []);

    return (
        <div  className="container mt-4">
            <div className="row">
                {
                    forms.map((form) => (
                        <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={form._id}>
                            <Post form={form} />
                            <button onClick={() => DeletePost(form._id).then(() =>{
                                getPosts(); 
                            })}>
                                Delete
                            </button>
                        </div>
                    ))
                }
            </div>
        </div>
    )   
}

export default PostList