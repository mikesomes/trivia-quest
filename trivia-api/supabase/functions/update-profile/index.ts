import { handleCors } from '../_shared/cors.ts'
import { requireAuth, isAuthError } from '../_shared/auth.ts'
import { createServiceClient } from '../_shared/supabaseClient.ts'
import { errorResponse, jsonResponse } from '../_shared/errors.ts'
import { parseBody } from '../_shared/validation.ts'
import { validateDisplayName } from '../_shared/displayName.ts'

Deno.serve(async (req) => {
  const corsResult = handleCors(req)
  if (corsResult) return corsResult
  if (req.method !== 'POST') return errorResponse('Method not allowed', 405)

  const auth = await requireAuth(req)
  if (isAuthError(auth)) return auth

  const body = await parseBody<{ displayName?: unknown }>(req)
  if (body instanceof Response) return body

  const result = validateDisplayName(body.displayName)
  if (!result.ok) return errorResponse(result.error, 400)
  const name = result.name

  const supabase = createServiceClient()
  const { error } = await supabase
    .from('users')
    .update({ display_name: name })
    .eq('id', auth.userId)

  if (error) return errorResponse('Failed to update profile', 500)

  return jsonResponse({ displayName: name })
})
