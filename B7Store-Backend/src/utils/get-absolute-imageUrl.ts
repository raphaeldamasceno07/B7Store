import { getBaseUrl } from './get-base-url.js'

export const getAbsoluteImageUrl = (path: string) => {
  return `${getBaseUrl()}/${path}`
}
