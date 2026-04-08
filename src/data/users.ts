export interface UserCredentials {
  username: string;
  password: string;
}

export const users = {
  standardUser: { username: 'standard_user', password: 'secret_sauce' },
  lockedOutUser: { username: 'locked_out_user', password: 'secret_sauce' },
  problemUser: { username: 'problem_user', password: 'secret_sauce' },
  performanceUser: { username: 'performance_glitch_user', password: 'secret_sauce' },
  invalidUser: { username: 'invalid_user', password: 'secret_sauce' },
  invalidPassword: { username: 'standard_user', password: 'wrong_password' },
} as const satisfies Record<string, UserCredentials>;
