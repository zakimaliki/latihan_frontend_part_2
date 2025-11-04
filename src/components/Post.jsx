import { useEffect, useState } from "react"

const Post = () => {
    let [post, setPost] = useState([])
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then(data => setPost(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div>
            {post.map(item => (
                <div key={item.id}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                </div>
            ))}
        </div>
    )
}

export default Post