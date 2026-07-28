import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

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

const CuteForm = styled.form`
  background: linear-gradient(135deg, #ffa0d0, #f8f0ff);
  border: 3px solid #ffd6e7;
  border-radius: 28px;
  padding: 2rem;
  width: 350px;
  box-shadow:
    0 8px 20px rgba(255, 182, 193, 0.25),
    inset 0 2px 8px rgba(255, 255, 255, 0.8);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;

  &::before {
    content: "🌸✨";
    position: absolute;
    top: -18px;
    left: 20px;
    background: #fff5fa;
    padding: 0 8px;
    border-radius: 20px;
    font-size: 1.2rem;
  }
`
const CuteLabel = styled.label`
  color: #c75d8f;
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
  display: block;
  text-align: center;
  font-family: 'Nunito', sans-serif;
`

const CuteInput = styled.input`
  width: 100%;
  padding: 0.8rem 0rem;
  font-size: 1rem;
  color: #6b4c57;
  background: #fff8fc;
  border: 2px solid #ffc8dd;
  border-radius: 18px;
  text-align: center;
  outline: none;
  box-shadow: 0 4px 10px rgba(255, 182, 193, 0.2);
  transition: all 0.2s ease;

  &::placeholder {
    color: #d9a6bb;
    text-align: center;
  }

  &:focus {
    border-color: #ff8fbe;
    background: #fff0f6;
    box-shadow: 0 0 0 4px rgba(255, 182, 217, 0.25);
    transform: scale(1.02);
  }
`
const FormContainer = styled.div`
  min-height: 30vh;
  display: flex;
  justify-content: center;
  align-items: center;
`


const BlogForm = ({ blogObject }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const navigate = useNavigate()

  const addBlog = (event) => {
    event.preventDefault()
    blogObject({
      title: title,
      author: author,
      url: url
    })

    setAuthor('')
    setTitle('')
    setUrl('')
    navigate('/')
  }

  return (
    <div>
      <CuteHeading>create new</CuteHeading>
      <FormContainer>
        <CuteForm onSubmit={addBlog}>
          <div>
            <CuteLabel>
                title:
              <CuteInput
                type="text"
                value={title}
                onChange={event => setTitle(event.target.value)}
                placeholder='write title here'
              />
            </CuteLabel>
          </div>
          <div>
            <CuteLabel>
                author:
              <CuteInput
                type="text"
                value={author}
                onChange={event => setAuthor(event.target.value)}
                placeholder='write author here'
              />
            </CuteLabel>
          </div>
          <div>
            <CuteLabel>
                url:
              <CuteInput
                type="text"
                value={url}
                onChange={event => setUrl(event.target.value)}
                placeholder='write url here'
              />
            </CuteLabel>
          </div>
          <StyledButton type="submit">create</StyledButton>
        </CuteForm>
      </FormContainer>
    </div>
  )
}

export default BlogForm
