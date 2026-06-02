export interface LoginRequest {
  username: string;
  password: string;
}

export interface UserInfo {
  email: string;
  username: string;
  nombres: string;
  apellidos: string;
  roles: string;
  activo: boolean;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: UserInfo;
}