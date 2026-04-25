export function createSession(userId) {
  return {
    id: `session_${userId}_${Date.now()}`,
    userId,
    expiresAt: Date.now() + 1000 * 60 * 60
  }
}

export function validateSession(session) {
  return Boolean(session?.userId && session?.expiresAt > Date.now())
}
