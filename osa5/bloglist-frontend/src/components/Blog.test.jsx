import { render, screen } from '@testing-library/react'
import Blog from './Blog'


test('shows likes but no buttons when not logged in', () => {
  const blogs = [{
    title: 'The Strongest',
    author: 'Cirno',
    url: 'https://fumofumo.com',
    likes: 9,
    user: {
      id: '9',
      name: 'Cirno',
      username: 'baka'
    }
  }]

  render(
    <Blog
      blogs={blogs}
      user={null}
      blogObject={vi.fn()}
      onDelete={vi.fn()}
    />
  )

  expect(screen.getByText('9 likes')).toBeDefined()

  expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
  expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
})
test('logged user sees like button', () => {
  const blogs = [{
    title: 'The Strongest',
    author: 'Cirno',
    url: 'https://fumofumo.com',
    likes: 9,
    user: {
      id: '9',
      name: 'Cirno',
      username: 'baka'
    }
  }]

  const user = {
    id: '420',
    name: 'Marisa Kirisame',
    username: 'ShroomEater'
  }

  render(
    <Blog
      blogs={blogs}
      user={user}
      blogObject={vi.fn()}
      onDelete={vi.fn()}
    />
  )

  expect(
    screen.getByRole('button', { name: 'like' })
  ).toBeDefined()
  expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
})
test('right user sees remove button', () => {
  const blogs = [{
    title: 'The Strongest',
    author: 'Cirno',
    url: 'https://fumofumo.com',
    likes: 9,
    user: {
      id: '9',
      name: 'Cirno',
      username: 'baka'
    }
  }]

  const user = {
    id: '9',
    name: 'Cirno',
    username: 'baka'
  }

  render(
    <Blog
      blogs={blogs}
      user={user}
      blogObject={vi.fn()}
      onDelete={vi.fn()}
    />
  )

  expect(
    screen.getByRole('button', { name: 'remove' })
  ).toBeDefined()
})