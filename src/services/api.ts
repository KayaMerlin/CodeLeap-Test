import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://dev.codeleap.co.uk',
})

export type Post = {
  id: number
  username: string
  created_datetime: string
  title: string
  content: string
}

