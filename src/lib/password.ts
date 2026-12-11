export interface PasswordRuleCheck {
  id: string
  label: string
  passed: boolean
}

export function checkPasswordRules(password: string): PasswordRuleCheck[] {
  return [
    {
      id: 'length',
      label: 'Mínimo de 10 caracteres',
      passed: password.length >= 10,
    },
    {
      id: 'lower',
      label: 'Pelo menos 1 letra minúscula',
      passed: /[a-z]/.test(password),
    },
    {
      id: 'upper',
      label: 'Pelo menos 1 letra maiúscula',
      passed: /[A-Z]/.test(password),
    },
    {
      id: 'number',
      label: 'Pelo menos 1 número',
      passed: /[0-9]/.test(password),
    },
    {
      id: 'special',
      label: 'Pelo menos 1 caractere especial (!@#$%...)',
      passed: /[^A-Za-z0-9]/.test(password),
    },
    {
      id: 'repeat',
      label: 'Não repetir o mesmo caractere mais de 2 vezes seguidas',
      passed: password.length > 0 && !/(.)\1\1/.test(password),
    },
  ]
}

export function validatePasswordPolicy(password: string): {
  valid: boolean
  error?: string
} {
  const checks = checkPasswordRules(password)
  const failed = checks.find((c) => !c.passed)
  if (failed) {
    return {
      valid: false,
      error: `Senha fora do padrão: ${failed.label.toLowerCase()}.`,
    }
  }
  return { valid: true }
}
