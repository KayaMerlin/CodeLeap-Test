import { FormEvent, useEffect, useState } from 'react'
import styled from 'styled-components'
import { api } from '../services/api'
import type { Post } from '../services/api'
import { PostCard } from '../components/PostCard'

const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  background: #ffffff;
  min-height: calc(100vh - 80px);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);

  @media (max-width: 900px) {
    margin: 24px 16px;
    min-height: auto;
  }
`

const Header = styled.header`
  background: #7695ec;
  color: #ffffff;
  padding: 24px;
  font-size: 22px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 600px) {
    padding: 16px;
    font-size: 18px;
  }
`

const HeaderTitle = styled.span`
  white-space: nowrap;
`

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
`

const LogoutButton = styled.button`
  border-radius: 8px;
  border: 1px solid #ffffff;
  background: transparent;
  color: #ffffff;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: #ffffff;
    color: #7695ec;
  }
`

const Content = styled.main`
  padding: 24px;

  @media (max-width: 600px) {
    padding: 16px;
  }
`

const Card = styled.section`
  border: 1px solid #999999;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 600px) {
    padding: 16px;
  }
`

const Label = styled.label`
  font-size: 16px;
  font-weight: 500;
`

const Input = styled.input`
  width: 100%;
  border-radius: 8px;
  border: 1px solid #777777;
  padding: 8px 12px;
`

const TextArea = styled.textarea`
  width: 100%;
  border-radius: 8px;
  border: 1px solid #777777;
  padding: 8px 12px;
  min-height: 80px;
  resize: vertical;
`

const ButtonRow = styled.div`
  display: flex;
  justify-content: flex-end;
`

const Button = styled.button<{ disabled?: boolean }>`
  border-radius: 8px;
  border: none;
  padding: 8px 18px;
  background: ${({ disabled }) => (disabled ? '#cccccc' : '#7695ec')};
  color: #ffffff;
  font-weight: 700;
  transition: background 0.15s ease, transform 0.05s ease, box-shadow 0.15s ease;

  &:hover {
    background: ${({ disabled }) => (disabled ? '#cccccc' : '#5b7bd6')};
    box-shadow: ${({ disabled }) =>
      disabled ? 'none' : '0 2px 6px rgba(0, 0, 0, 0.18)'};
    transform: ${({ disabled }) => (disabled ? 'none' : 'translateY(-1px)')};
  }
`

type Props = {
  username: string
  onLogout: () => void
}

export function Main({ username, onLogout }: Props) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [loadingPosts, setLoadingPosts] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const canCreate = title.trim().length > 0 && content.trim().length > 0

  async function fetchPosts() {
    try {
      setLoadingPosts(true)
      const { data } = await api.get<{ results: Post[] }>('/careers/')
      const sorted = [...data.results].sort(
        (a, b) =>
          new Date(b.created_datetime).getTime() -
          new Date(a.created_datetime).getTime(),
      )
      setPosts(sorted)
      setErrorMessage(null)
    } catch (error) {
      setErrorMessage('Não foi possível carregar os posts. Tente novamente.')
    } finally {
      setLoadingPosts(false)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  async function handleCreate(e: FormEvent) {
    e.preventDefault()
    if (!canCreate) return
    try {
      setLoading(true)
      await api.post('/careers/', {
        username,
        title: title.trim(),
        content: content.trim(),
      })
      setTitle('')
      setContent('')
      await fetchPosts()
      setErrorMessage(null)
    } catch (error) {
      setErrorMessage('Erro ao criar o post. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: number) {
    try {
      await api.delete(`/careers/${id}/`)
      await fetchPosts()
      setErrorMessage(null)
    } catch (error) {
      setErrorMessage('Erro ao deletar o post. Tente novamente.')
    }
  }

  async function handleEdit(id: number, newTitle: string, newContent: string) {
    try {
      await api.patch(`/careers/${id}/`, {
        title: newTitle,
        content: newContent,
      })
      await fetchPosts()
      setErrorMessage(null)
    } catch (error) {
      setErrorMessage('Erro ao editar o post. Tente novamente.')
    }
  }

  return (
    <Container>
      <Header>
        <HeaderTitle>CodeLeap Network</HeaderTitle>
        <HeaderRight>
          <span>@{username}</span>
          <LogoutButton type="button" onClick={onLogout}>
            Logout
          </LogoutButton>
        </HeaderRight>
      </Header>
      <Content>
        <Card as="form" onSubmit={handleCreate}>
          <h2>What&apos;s on your mind?</h2>

          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Hello world"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="content">Content</Label>
            <TextArea
              id="content"
              placeholder="Content here"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <ButtonRow>
            <Button type="submit" disabled={!canCreate || loading}>
              {loading ? 'Enviando...' : 'Create'}
            </Button>
          </ButtonRow>
        </Card>

        {errorMessage && (
          <p style={{ color: '#ff5151', marginBottom: 16 }}>{errorMessage}</p>
        )}

        {loadingPosts && posts.length === 0 && <p>Carregando posts...</p>}

        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUsername={username}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </Content>
    </Container>
  )
}

