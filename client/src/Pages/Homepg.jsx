import Navbar from "../components/Navbar"
import Post from "./Post"
import PostList from "./PostList"
const Home = () =>{
    return (
        <center>
            <Navbar />
            <h1>Home</h1>
            <p>Welcome to the Home page!</p>
            <PostList />

        </center>
    )
}

export default Home