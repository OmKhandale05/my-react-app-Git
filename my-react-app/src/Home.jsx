import { useState, useEffect } from "react";
import BlogList from "./BlogList";
import useFetch from "./useFetch";

const Home = () => {
    // let name = 'mario';
    // const[name, setName] = useState('mario');
    // const[age, setAge] = useState(25);
    // const handleClick = () => {
    //     // alert('hello.....')
    //     setName('mariaa');
    //     setAge(19);
        
    // const [name, setName]= useState('peter');

    // const handleDelete = (id) =>{
    //     const newBlogs = blogs.filter(blog => blog.id !== id);
    //     setBlogs(newBlogs);
    // }
    const {data: blogs, isPending, error} = useFetch('http://localhost:8000/blogs');
    

    return(
        <div className="home">
            {error && <div>{ error }</div>}
            {isPending && <div>Loading...</div>}
            {blogs && <BlogList blogs={blogs} title="All Blogs" />}
            {/* <button onClick={()=> setName('mario')} >change name</button>
            <p>{ name }</p> */}
            {/* <BlogList blogs={blogs.filter((blog)=> blog.author === 'peter')} title="Peter's Blogs" /> */}
            {/* <h2>Homepage</h2> */}
            {/* <p>{name} is {age} years old.</p>
            <button onClick={handleClick} >Click me</button> */}
        </div>
    );
}

export default Home;