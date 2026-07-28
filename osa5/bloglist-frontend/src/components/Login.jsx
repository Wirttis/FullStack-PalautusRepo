import { useState } from 'react'
import Notification from './Notification'
import loginService from '../services/login'
import blogService from '../services/blogs'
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


const Login = ({ setUser, showNotification , message, messageState }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async event => {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      setUser(user)
      setUsername('')
      setPassword('')
      blogService.setToken(user.token)
      window.localStorage.setItem(
        'loggedBlogappUser', JSON.stringify(user)
      )
    } catch {
      showNotification('wrong credentials', true)
    }
  }


  return (
    <div className="cool">
      <CuteHeading>Log in to application</CuteHeading>
      <Notification message={message} state={messageState} />
      <FormContainer>
        <CuteForm onSubmit={handleLogin}>
          <div>
            <CuteLabel>
            username
              <CuteInput
                type="text"
                value={username}
                onChange={({ target }) => setUsername(target.value)}
              />
            </CuteLabel>
          </div>

          <div>
            <CuteLabel>
            password
              <CuteInput
                type="password"
                value={password}
                onChange={({ target }) => setPassword(target.value)}
              />
            </CuteLabel>
          </div>

          <StyledButton type="submit">login</StyledButton>
        </CuteForm>
      </FormContainer>
    </div>
  )
}

export default Login