import { useState } from 'react'
import styled from 'styled-components'
import type { Post } from '../services/api'

const Wrapper = styled.article`
  border: 1px solid #999999;
  border-radius: 16px;
  margin-bottom: 24px;
  overflow: hidden;
  background: #ffffff;
`

const Header = styled.div`
  background: #7695ec;
  color: #ffffff;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 600px) {
    padding: 12px 16px;
  }
`

const Title = styled.h2`
  font-size: 18px;
`

const Actions = styled.div`
  display: flex;
  gap: 12px;
`

const Body = styled.div`
  padding: 16px 24px 24px;

  @media (max-width: 600px) {
    padding: 12px 16px 16px;
  }
`

const MetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 14px;
  color: #777777;
  font-weight: 700;
`

const Content = styled.p`
  white-space: pre-wrap;
`

const IconButton = styled.button`
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 4px;
  transition: background 0.15s ease, transform 0.05s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.18);
    transform: translateY(-1px);
  }
`

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(119, 119, 119, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
`

const Modal = styled.div`
  width: 500px;
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`

const DangerButton = styled.button`
  border-radius: 8px;
  border: none;
  padding: 8px 18px;
  background: #ff5151;
  color: #ffffff;
  font-weight: 700;
`

const PrimaryButton = styled.button<{ disabled?: boolean }>`
  border-radius: 8px;
  border: none;
  padding: 8px 18px;
  background: ${({ disabled }) => (disabled ? '#b6e3c3' : '#47b960')};
  color: #ffffff;
  font-weight: 700;
`

const OutlineButton = styled.button`
  border-radius: 8px;
  border: 1px solid #999999;
  padding: 8px 18px;
  background: transparent;
  font-weight: 700;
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
`

type Props = {
  post: Post
  currentUsername: string
  onDelete: (id: number) => Promise<void> | void
  onEdit: (id: number, title: string, content: string) => Promise<void> | void
}

function formatRelative(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} minutes ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} hours ago`
  const days = Math.floor(hours / 24)
  return `${days} days ago`
}

export function PostCard({ post, currentUsername, onDelete, onEdit }: Props) {
  const isOwner = post.username === currentUsername
  const [showDelete, setShowDelete] = useState(false)
  const [showEdit, setShowEdit] = useState(false)
  const [title, setTitle] = useState(post.title)
  const [content, setContent] = useState(post.content)

  const canSave = title.trim() && content.trim()

  return (
    <>
      <Wrapper>
        <Header>
          <Title>{post.title}</Title>
          {isOwner && (
            <Actions>
              <IconButton onClick={() => setShowDelete(true)}>🗑</IconButton>
              <IconButton onClick={() => setShowEdit(true)}>✎</IconButton>
            </Actions>
          )}
        </Header>
        <Body>
          <MetaRow>
            <span>@{post.username}</span>
            <span>{formatRelative(post.created_datetime)}</span>
          </MetaRow>
          <Content>{post.content}</Content>
        </Body>
      </Wrapper>

      {showDelete && (
        <ModalBackdrop>
          <Modal>
            <h3>Are you sure you want to delete this item?</h3>
            <ModalActions>
              <OutlineButton onClick={() => setShowDelete(false)}>Cancel</OutlineButton>
              <DangerButton
                onClick={async () => {
                  await onDelete(post.id)
                  setShowDelete(false)
                }}
              >
                Delete
              </DangerButton>
            </ModalActions>
          </Modal>
        </ModalBackdrop>
      )}

      {showEdit && (
        <ModalBackdrop>
          <Modal>
            <h3>Edit item</h3>
            <div>
              <label>Title</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div>
              <label>Content</label>
              <TextArea value={content} onChange={(e) => setContent(e.target.value)} />
            </div>
            <ModalActions>
              <OutlineButton onClick={() => setShowEdit(false)}>Cancel</OutlineButton>
              <PrimaryButton
                disabled={!canSave}
                onClick={async () => {
                  if (!canSave) return
                  await onEdit(post.id, title.trim(), content.trim())
                  setShowEdit(false)
                }}
              >
                Save
              </PrimaryButton>
            </ModalActions>
          </Modal>
        </ModalBackdrop>
      )}
    </>
  )
}

