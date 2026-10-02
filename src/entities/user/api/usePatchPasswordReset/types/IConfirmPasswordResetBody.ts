interface IConfirmPasswordResetBody {
  email: string
  code: string
  newPassword: string
}

export type { IConfirmPasswordResetBody }
