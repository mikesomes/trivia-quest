import { handleCors } from '../_shared/cors.ts'
import { requireAuth, isAuthError } from '../_shared/auth.ts'
import { createServiceClient } from '../_shared/supabaseClient.ts'
import { errorResponse, jsonResponse } from '../_shared/errors.ts'

// Permanently deletes the caller's account (App Store guideline 5.1.1(v)).
//
// public.users has no foreign key to auth.users, so deleting the auth user
// alone would orphan the profile. Every gameplay table cascades from
// public.users, so the profile row goes first; the auth user goes last.
// That order makes a retry safe: if the auth delete fails, the client can
// call again with the same still-valid token and the profile delete is a
// no-op.
Deno.serve(async (req) => {
  const corsResult = handleCors(req)
  if (corsResult) return corsResult
  if (req.method !== 'POST') return errorResponse('Method not allowed', 405)

  const auth = await requireAuth(req)
  if (isAuthError(auth)) return auth

  const supabase = createServiceClient()

  const { error: profileError } = await supabase.from('users').delete().eq('id', auth.userId)
  if (profileError) {
    console.error('[delete-account] profile delete failed:', profileError)
    return errorResponse('Failed to delete account', 500)
  }

  const { error: authError } = await supabase.auth.admin.deleteUser(auth.userId)
  if (authError) {
    console.error('[delete-account] auth user delete failed:', authError)
    return errorResponse('Failed to delete account', 500)
  }

  return jsonResponse({ deleted: true })
})
