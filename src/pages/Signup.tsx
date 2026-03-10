import { useState } from 'react'
import styled from 'styled-components'

const Overlay = styled.div`
  width: 100vw;
  height: 100vh;
  background: #dddddd;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`

const Modal = styled.div`
  width: 500px;
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  @media (max-width: 600px) {
    width: 90vw;
    padding: 20px;
  }
`

const Title = styled.h1`
  font-size: 22px;

  @media (max-width: 600px) {
    font-size: 20px;
  }
`

const Label = styled.label`
  font-size: 16px;
`

const Input = styled.input`
  border-radius: 8px;
  border: 1px solid #777777;
  padding: 8px 12px;
  font-size: 16px;
  width: 100%;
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
  onSubmit: (username: string) => void
}

export function Signup({ onSubmit }: Props) {
  const [value, setValue] = useState('')

  const handleSubmit = () => {
    const trimmed = value.trim()
    if (!trimmed) return
    onSubmit(trimmed)
  }

  const disabled = !value.trim()

  return (
    <Overlay>
      <Modal>
        <Title>Welcome to CodeLeap network!</Title>
        <div>
          <Label htmlFor="username">Please enter your username</Label>
          <Input
            id="username"
            placeholder="John Doe"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
        <ButtonRow>
          <Button disabled={disabled} onClick={handleSubmit}>
            ENTER
          </Button>
        </ButtonRow>
      </Modal>
    </Overlay>
  )
}

