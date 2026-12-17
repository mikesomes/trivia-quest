import { apiPost } from './client'

export const accountApi = {
  /** Permanently deletes the signed-in account and all of its gameplay data. */
  delete: () => apiPost<{ deleted: true }>('/delete-account'),
}
