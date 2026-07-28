import Notification from './Notification'
import Blog from './Blog'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const CuteHeading = styled.h2`
  color: #5de6f8;
  background: linear-gradient(90deg, #23005c, #fa3838);
  padding: 0.5rem 1.2rem;
  border-radius: 20px;
  text-align: center;
  font-family: 'Trebuchet MS', sans-serif;
  text-shadow: 1px 1px 0 black;
  box-shadow: 0 6px 12px rgba(123, 92, 184, 0.2);
`

const CuteListItem = styled(Link)`
  list-style: none;
  background: #31015e;
  border: 2px solid #16c9ff;
  border-radius: 16px;
  padding: 0.8rem 1rem;
  margin: 0.6rem 0;
  color: #f31111;
  box-shadow: 0 3px 8px rgba(255, 182, 193, 0.2);
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    background: #fa358b;
    color: #16c9ff;
    box-shadow: 0 6px 12px rgba(255, 182, 193, 0.3);
  }
`

const CuteList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`
const Container = styled.div`
  min-height: 30vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
`


const BlogList = ({ blogs }) => {
  return (
    <div className="cool">
      <CuteHeading>blogs</CuteHeading>
      <Container>
        <CuteList>
          {blogs
            .sort((a, b) => b.likes - a.likes)
            .map(blog =>
              <li key={blog.id}>
                <CuteListItem to={`/blogs/${blog.id}`}>{blog.title} by {blog.author}</CuteListItem>
              </li>
            )}
        </CuteList>
      </Container>
    </div>
  )
}

export default BlogList