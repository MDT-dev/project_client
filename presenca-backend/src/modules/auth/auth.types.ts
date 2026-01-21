export interface LoginDto { email: string; senha: string }
export interface ResetRequestDto { email: string }
export interface ResetPasswordDto { token: string; novaSenha: string }
