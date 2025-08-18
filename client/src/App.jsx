import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

// Components
import Form from './components/Form'
import Posts from './components/Posts'

function App() {
  const [posts, setPosts] = useState([])
  const [currentPost, setCurrentPost] = useState(null)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get('/posts')
        setPosts(data)
      } catch(error) {
        console.error("Error fetching posts:", error)
      }
    }

    fetchPosts()
  }, [])

  return (
    <div>
      <h1>MERN Stack App</h1>
      <Form 
        currentPost={currentPost}
        setPosts={setPosts}
        setCurrentPost={setCurrentPost}
      />
      <Posts 
        posts={posts}
        setPosts={setPosts}
        setCurrentPost={setCurrentPost}
      />
    </div>
  )
}

export default App
