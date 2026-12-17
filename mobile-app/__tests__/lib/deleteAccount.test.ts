const mockDelete = jest.fn()
const mockSignOut = jest.fn()
const mockInvalidate = jest.fn()
const mockClearAuth = jest.fn()
const mockInitializeAuth = jest.fn()
const mockResetAnalytics = jest.fn()
const mockStorageClear = jest.fn()

jest.mock('../../src/api/account', () => ({ accountApi: { delete: () => mockDelete() } }))
jest.mock('../../src/lib/supabase', () => ({
  supabase: { auth: { signOut: (...args: unknown[]) => mockSignOut(...args) } },
  invalidateCachedSession: () => mockInvalidate(),
}))
jest.mock('../../src/store/authStore', () => ({
  useAuthStore: { getState: () => ({ clearAuth: mockClearAuth, initializeAuth: mockInitializeAuth }) },
}))
jest.mock('../../src/lib/analytics', () => ({ resetAnalyticsUser: () => mockResetAnalytics() }))
jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: { clear: () => mockStorageClear() },
}))

import { deleteAccountAndReset } from '../../src/lib/deleteAccount'

const queryClient = { clear: jest.fn() } as unknown as Parameters<typeof deleteAccountAndReset>[0]

beforeEach(() => {
  jest.clearAllMocks()
  mockSignOut.mockResolvedValue({ error: null })
  mockStorageClear.mockResolvedValue(undefined)
})

describe('deleteAccountAndReset', () => {
  it('deletes server-side, wipes local state, then signs in as a new player', async () => {
    const order: string[] = []
    mockDelete.mockImplementation(async () => { order.push('delete') })
    mockClearAuth.mockImplementation(async () => { order.push('clearAuth') })
    mockStorageClear.mockImplementation(async () => { order.push('storageClear') })
    mockInitializeAuth.mockImplementation(async () => { order.push('initializeAuth') })

    await deleteAccountAndReset(queryClient)

    expect(mockSignOut).toHaveBeenCalledWith({ scope: 'local' })
    expect(mockInvalidate).toHaveBeenCalled()
    expect(mockResetAnalytics).toHaveBeenCalled()
    expect(queryClient.clear).toHaveBeenCalled()
    expect(order).toEqual(['delete', 'clearAuth', 'storageClear', 'initializeAuth'])
  })

  it('leaves local state untouched when the server delete fails', async () => {
    mockDelete.mockRejectedValue(new Error('network'))

    await expect(deleteAccountAndReset(queryClient)).rejects.toThrow('network')

    expect(mockSignOut).not.toHaveBeenCalled()
    expect(mockClearAuth).not.toHaveBeenCalled()
    expect(mockStorageClear).not.toHaveBeenCalled()
    expect(queryClient.clear).not.toHaveBeenCalled()
    expect(mockInitializeAuth).not.toHaveBeenCalled()
  })

  it('still finishes local cleanup if the local sign-out fails', async () => {
    mockDelete.mockResolvedValue({ deleted: true })
    mockSignOut.mockRejectedValue(new Error('offline'))

    await deleteAccountAndReset(queryClient)

    expect(mockClearAuth).toHaveBeenCalled()
    expect(mockInitializeAuth).toHaveBeenCalled()
  })
})
