import { useParams, useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const LikeButton = styled.button`
  background: linear-gradient(135deg, #44dba1, #fc9ce7);
  color: #ff0000;
  border: 2px solid #82f8fc;
  border-radius: 999px;
  padding: 0.5rem 1.2rem;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(255, 150, 190, 0.35);
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(135deg, #ff0000, #fc9ce7);
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 7px 15px rgba(255, 120, 170, 0.45);
  }

  &:active {
    transform: scale(0.95);
  }
`

const RemoveButton = styled.button`
  background: linear-gradient(135deg, #3b3045, #1f1b29);
  color: #ff8fa3;
  border: 2px solid #ff5c77;
  border-radius: 999px;
  padding: 0.5rem 1.2rem;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(255, 60, 90, 0.25);
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(135deg, #5a2635, #2b202d);
    color: #ffccd5;
    transform: translateY(-3px) rotate(-2deg);
    box-shadow: 0 8px 18px rgba(255, 60, 90, 0.4);
  }

  &:active {
    transform: scale(0.95);
  }
`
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
const StyledText = styled.span`
  font-size: 1.5rem;
  font-weight: 900;
  color: #fff;
  background: linear-gradient(90deg, #493405, #c91111);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  text-shadow: 0 0 15px rgba(255, 110, 199, 0.5);
`
const CoolBadge = styled.span`
  display: inline-block;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font-size: 1.5rem;
  background: #35105f;
  color: #ff77b9;
  border: 2px solid #ffb6d9;
  font-weight: bold;
  box-shadow: 0 0 15px rgba(255, 182, 217, 0.4);
`
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
`
const ButtonRow = styled.div`
  display: flex;
  flex-direction: row;
  padding: 0.8rem 1rem;
  gap: 1rem;
  justify-content: center;
`

const Blog = ({ blogs , blogObject, user, onDelete }) => {
  const id = useParams().id
  const blog = blogs.find(n => n.id === id)
  const navigate = useNavigate()


  const updateBlog = (event) => {
    event.preventDefault()
    blogObject({
      title: blog.title,
      author: blog.author,
      likes: blog.likes + 1,
      url: blog.url,
      user: blog.user.id,
      id: blog.id
    })

  }

  const deleteBlog = (event) => {
    event.preventDefault()
    onDelete({
      title: blog.title,
      author: blog.author,
      likes: blog.likes,
      url: blog.url,
      user: blog.user.id,
      id: blog.id
    })
    navigate('/')
  }

  return (
    <div className="blog">
      <div className='cool'>
        <CuteHeading>{blog.title} <br /> by {blog.author}</CuteHeading>
      </div>
      <Container>
        <StyledText>{blog.url}</StyledText>
        <StyledText>added by {blog.user?.name}</StyledText>
        <CoolBadge>{blog.likes} likes</CoolBadge>
      </Container>
      <ButtonRow>
        {user && (
          <LikeButton onClick={updateBlog}>
          like
          </LikeButton>
        )}
        {user && user.id === blog.user.id && (
          <RemoveButton onClick={deleteBlog}>remove</RemoveButton>
        )}
      </ButtonRow>
    </div>
  )
}

export default Blog