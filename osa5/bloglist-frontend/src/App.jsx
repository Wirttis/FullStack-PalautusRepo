import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import {
  Navigate,
  BrowserRouter as Router,
  Routes, Route, Link
} from 'react-router-dom'
import Notification from './components/Notification'
import BlogForm from './components/BlogForm'
import Togglable from './components/Toggable'
import Login from './components/Login'
import BlogList from './components/BlogList'
import styled from 'styled-components'

const Page = styled.div`
  padding: 1em;
  background: #ff91f4;
`
const KawaiiCard = styled.div`
  background: #ff91f4;
  border: 3px dashed #ffc8dd;
  border-radius: 24px;
  padding: 1.5rem;
  box-shadow: 0 8px 16px rgba(255, 192, 203, 0.15);

  &::before {
    content: "🩷";
    font-size: 1.2rem;
    display: block;
    margin-bottom: 0.5rem;
  }
`
const HeartLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 82px;
  height: 65px;
  margin: 0.5rem;
  background: #ffb6d9;
  color: #ff0000;
  text-decoration: none;
  font-weight: bold;
  font-size: 0.95rem;
  clip-path: path("M45 75 C15 55 0 35 0 18 C0 5 10 0 20 0 C30 0 40 8 45 18 C50 8 60 0 70 0 C80 0 90 5 90 18 C90 35 75 55 45 75 Z");
  transition: transform 0.2s ease, filter 0.2s ease;
  filter: drop-shadow(0 6px 10px rgba(255, 182, 193, 0.4));

  &:hover {
    transform: scale(1.08) rotate(-3deg);
    background: #ff8fbe;
  }

  &:active {
    transform: scale(0.95);
  }
`

const KawaiiCard2 = styled.div`
  background: linear-gradient(135deg, #fa3838 0%, #23005c 100%);
  border: 3px solid #89e9fa;
  border-radius: 28px;
  padding: 1.5rem;
  margin: 1rem 0;
  text-align: center;
  color: #7b4f67;
  box-shadow:
    0 8px 20px rgba(73, 243, 255, 0.8),
    inset 0 2px 4px rgba(73, 243, 255, 0.8);
  position: relative;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-4px) scale(1.01);
    box-shadow:
      0 12px 24px rgba(255, 182, 193, 0.35),
      inset 0 2px 4px rgba(255, 255, 255, 0.9);
  }

  &::before {
    content: "";
    position: absolute;
    top: -12px;
    left: 18px;
    background: #fff8fc;
    padding: 0 8px;
    font-size: 1rem;
  }
`
const SparkleSpan = styled.span`
  display: inline-block;
  padding: 0.4rem 1rem;
  background: #ffb6d9;
  color: #ff0000;
  border: 2px solid #ffd6e7;
  border-radius: 16px;
  font-weight: 700;
  position: relative;

  &::before {
    content: "✨";
    margin-right: 0.4rem;
  }

  &::after {
    content: "🌸";
    margin-left: 0.4rem;
  }
`

const Navigation = styled.div`
  background: #ffb3f7;
  padding: 1em;
`
const StyledText = styled.p`
  color: blue;
  font-size: 18px;
  font-weight: bold;
`
const StyledLink = styled(Link)`
  color: #ff2323;
  text-decoration: none;
  font-weight: bold;
  font-size: 16px;
  padding: 6px 14px;
  border-radius: 999px;
  background: #74e4ec;
  border: 2px solid #ffb6c9;
  transition: all 0.2s ease;

  &:hover {
    background: #6cffba;
    color: #ff2323;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(255, 150, 180, 0.3);
  }
`
const StyledButton = styled.button`
  color: #ff2323;
  text-decoration: none;
  font-weight: bold;
  font-size: 16px;
  padding: 6px 14px;
  border-radius: 999px;
  background: #74e4ec;
  border: 2px solid #ffb6c9;
  transition: all 0.2s ease;

  &:hover {
    background: #6cffba;
    color: #ff2323;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(255, 150, 180, 0.3);
  }
`

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState('')
  const [messageState, setMessageState] = useState(0)

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )
  }, [])
  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const showNotification = (text, isError = false) => {
    setMessage(text)
    setMessageState(isError ? 1 : 0)

    setTimeout(() => {
      setMessage(null)
    }, 5000)
  }
  const onLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
  }

  const addBlog = (blogObject) => {
    event.preventDefault()
    blogService.create(blogObject).then(returnedBlog => {
      setBlogs(prevBlogs => prevBlogs.concat(returnedBlog))
      showNotification(`${blogObject.title} by ${blogObject.author} added`)
    }).catch(error => {
      showNotification(`${error.response.data.error}`,true)
    })

  }
  const updateBlog = (blogObject) => {
    event.preventDefault()
    blogService.update(blogObject.id, blogObject).then(returnedBlog => {
      setBlogs(blogs.map(p => p.id !== blogObject.id ? p : returnedBlog))
      showNotification('Added likes')
    })
      .catch(error => {
        const status = error.response?.status
        if(status === 404) {
          showNotification('Something went wrong',true)
          setBlogs(blogs.filter(p => p.id !== blogObject.id))
        } else if (status === 400) {
          showNotification(`${error.response.data.error}`,true)
        }

      })
  }
  const deleteBlog = (blogObject) => {
    event.preventDefault()
    if(window.confirm(`Remove ${blogObject.title}?`)) {
      blogService.remove(blogObject.id).then(() => {
        setBlogs(blogs.filter(blogs => blogs.id !== blogObject.id))
        showNotification('Removed blog')
      })
        .catch(error => {
          const status = error.response?.status
          if(status === 404) {
            showNotification('Something went wrong',true)
          } else if (status === 400) {
            showNotification(`${error.response.data.error}`,true)
          }

        })
    }
  }

  const padding = {
    padding: 5
  }


  return (
    <KawaiiCard>
      <Router>
        <KawaiiCard2>
          <HeartLink style={padding} to="/">blogs</HeartLink>
          {user ? (
            <>
              <HeartLink style={padding} to="/create">new blog</HeartLink>
              <SparkleSpan>{user.name} logged in</SparkleSpan>
              {' '}
              <StyledButton onClick={onLogout}>Logout</StyledButton>
            </>
          ) : (
            <StyledLink to="/login">Login</StyledLink>
          )}
        </KawaiiCard2>
        <Routes>
          <Route path="/blogs/:id" element={
            <Blog
              blogs={blogs}
              onDelete={deleteBlog}
              user={user}
              blogObject={updateBlog}
            />
          } />
          <Route path="/create" element={<BlogForm blogObject={addBlog} />} />
          <Route path="/" element={
            <BlogList blogs={blogs} user={user} />
          } />
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/" />
              ) : (
                <Login
                  setUser={setUser}
                  showNotification={showNotification}
                  message={message}
                  messageState={messageState}
                />
              )
            }
          />
        </Routes>
      </Router>
    </KawaiiCard>
  )

}
export default App