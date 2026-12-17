import AsyncStorage from '@react-native-async-storage/async-storage'
import type { QueryClient } from '@tanstack/react-query'
import { accountApi } from '../api/account'
import { supabase, invalidateCachedSession } from './supabase'
import { useAuthStore } from '../store/authStore'
import { resetAnalyticsUser } from './analytics'

/**
 * Delete the account server-side, then remove every local trace of it and
 * start over as a brand-new anonymous player.
 *
 * Throws if the server delete fails, in which case nothing local is touched
 * and the player can retry. Once the server has deleted the account, local
 * cleanup always runs to completion; the old session is unusable anyway.
 */
export async function deleteAccountAndReset(queryClient: QueryClient): Promise<void> {
  await accountApi.delete()

  // 'local' scope: the server-side user no longer exists, so a global
  // sign-out would only fail on the network round-trip.
  await supabase.auth.signOut({ scope: 'local' }).catch(() => {})
  invalidateCachedSession()
  await useAuthStore.getState().clearAuth()
  resetAnalyticsUser()
  queryClient.clear()
  // Drops the onboarding flag, cached preferences and the persisted auth
  // store, so the next launch of the flow behaves like a fresh install.
  await AsyncStorage.clear().catch(() => {})

  // Sign in as a new anonymous player so the app is usable straight away.
  await useAuthStore.getState().initializeAuth()
}
