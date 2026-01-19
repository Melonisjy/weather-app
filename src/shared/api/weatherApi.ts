import axios from 'axios'

export const weatherApi = axios.create({
  baseURL: '', // TODO: API base URL 설정
})
