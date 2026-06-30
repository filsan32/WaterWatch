import crypto from 'crypto'

// Generate random token for password reset
export const generateResetToken = () => {
  return crypto.randomBytes(32).toString('hex')
}